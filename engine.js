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
      engine = await Rapfi({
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
