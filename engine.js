// One synchronous Rapfi instance per dedicated worker. No clock-based search simulation.
let gate, counts, engine, job, seq, pending, raw, row, best, banned, failure;
function emit(type, fields = {}) {
  counts[type] = (counts[type] || 0) + 1;
  pending.push({ id: job.id, seq: ++seq, type, ...fields });
  if (pending.length >= 24 || type === "pv") flush(false);
}
function flush(end) {
  postMessage({
    id: job.id,
    events: pending,
    raw,
    end,
    best,
    banned,
    error: failure,
  });
  pending = [];
  raw = [];
}
const point = (s) => {
  const [x, y] = s.split(",").map(Number);
  return x + 15 * y;
};
function output(line) {
  if (gate && Atomics.load(gate, 0)) {
    postMessage({ id: job.id, suspended: true });
    Atomics.wait(gate, 0, 1);
    postMessage({ id: job.id, suspended: false });
  }
  raw.push(line);
  if (/^ERROR/.test(line)) failure = line;
  if (/^FORBID/.test(line))
    banned = (line.match(/\d{4}/g) || []).map(
      (s) => +s.slice(0, 2) + 15 * +s.slice(2),
    );
  if (/^\d+,\d+$/.test(line)) best = point(line);
  if (line.startsWith("YM ")) {
    const [, type, d, p, n, x, y, a, b, v] = line.split(" ");
    emit(type, {
      d: +d,
      ply: +p,
      node: +n,
      pos: +x + 15 * y,
      alpha: +a,
      beta: +b,
      value: ["BEST", "EXIT", "CUT"].includes(type) ? +v : null,
    });
  }
  const match = line.match(/^INFO (\w+) (.+)/);
  if (!match) return;
  const [, k, v] = match;
  if (k === "PV" && v === "DONE") {
    if (row.BESTLINE)
      emit("pv", {
        index: +row.PV,
        d: +row.DEPTH,
        sel: +row.SELDEPTH,
        n: +row.TOTALNODES,
        local: +row.NODES,
        speed: +row.SPEED,
        ms: +row.TOTALTIME,
        ev: row.EVAL,
        win: parseFloat(row.WINRATE),
        path: (row.BESTLINE.match(/\d+,\d+/g) || []).map(point),
      });
    row = {};
  } else row[k] = v;
}
// On Pages, resume interrupted downloads and verify bytes before initializing Emscripten.
async function downloadModel(id) {
  const size = 40382641, step = 1048576;
  const digest = "a4a044c7ca63f9d4b419303c508104a15b3c4cac59e5a5d65e8666ef2189d0ee";
  const url = new URL("rapfi-single-simd128.data", location.href);
  const cache = await caches.open("yimai-" + digest).catch(() => null);
  const bytes = new Uint8Array(size);
  let cursor = 0, done = 0;
  async function load() {
    while (cursor < size) {
      const start = cursor, end = Math.min(size, cursor += step);
      const key = url.href + "?part=" + start;
      for (let attempt = 0; ; attempt++) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 60000);
        try {
          const saved = await cache?.match(key).catch(() => null);
          const response = saved || await fetch(key, {
            cache: "no-store",
            headers: {Range: "bytes=" + start + "-" + (end - 1)},
            signal: controller.signal,
          });
          if (!saved && response.status !== 206) throw Error("HTTP " + response.status);
          const part = new Uint8Array(await response.arrayBuffer());
          if (part.length !== end - start) throw Error("Incomplete model");
          bytes.set(part, start);
          done += part.length;
          postMessage({id, events: [], raw: [], progress: Math.floor(100 * done / size)});
          if (!saved) await cache?.put(key, new Response(part)).catch(() => {});
          break;
        } catch (e) {
          if (attempt >= 7) throw Error("Model download interrupted. " + e);
          postMessage({id, events: [], raw: [], progress: Math.floor(100 * done / size)});
        } finally {
          clearTimeout(timer);
        }
      }
    }
  }
  await Promise.all(Array.from({length: 8}, load));
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  if (Array.from(hash, n => n.toString(16).padStart(2,"0")).join("") !== digest) {
    await caches.delete("yimai-" + digest);
    throw Error("模型校验失败，请重试");
  }
  return bytes.buffer;
}
onmessage = async ({ data: j }) => {
  counts = {};
  gate = j.gate;
  delete j.gate;
  job = j;
  seq = 0;
  raw = [];
  pending = [];
  row = {};
  banned = [];
  best = undefined;
  failure = "";
  try {
    if (!engine) {
      importScripts("rapfi-single-simd128.js");
      const model = location.hostname.endsWith(".github.io") && self.caches
        ? await downloadModel(j.id) : undefined;
      engine = await Rapfi({
        getPreloadedPackage: () => model,
        onReceiveStdout: output,
        onReceiveStderr: output,
        onAbort: (r) => {
          throw Error(String(r));
        },
      });
    }
    const send = (s) => {
      raw.push("> " + s);
      engine.sendCommand(s);
    };
    emit("start", { job });
    send("START 15");
    send("INFO RULE " + j.rule);
    send("INFO SHOW_DETAIL 2");
    if (!j.check) send("YXHASHCLEAR");
    send("INFO MAX_DEPTH " + j.depth);
    send("INFO YIMAI " + j.rate + " " + j.limit);
    send(
      [
        "YXBOARD",
        ...j.moves.map((m, i) =>
          [
            m % 15,
            Math.floor(m / 15),
            i % 2 === j.moves.length % 2 ? 1 : 2,
          ].join(","),
        ),
        "DONE",
      ].join("\n"),
    );
    if (j.rule === 4) send("YXSHOWFORBID");
    flush(false);
    if (!j.check) send("YXNBEST " + j.pv);
    emit("end", { best, counts });
    flush(true);
  } catch (e) {
    failure = String(e);
    flush(true);
  }
};
