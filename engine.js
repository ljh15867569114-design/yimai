self.modelParts={"size": 40382641, "parts": [[-1, 0, 5921, "a4377a79fd3c6d690a35cfa0d1d29d12f64a65bd61a0ed1750338217a003f2dc"], [-1, 5921, 5921, "5eb4c6c8f70d47d1d95f6a55494dff7877d2c819877daf24d28c12eaec3bf93f"], [-1, 11842, 6456, "388e2a2859b0ea4b660dbd1cf3379354bb78030f209ca3eb18a015b5384ceaca"], [-1, 18298, 6713, "9aee63268cc6be2d8c951304725b7a14a708aa24f0f95eeb5372676e813c3685"], [0, 25011, 1048576, "5807f5964e386acefc9d4510c133e68512711d36951065c83e78603b33c38c18"], [0, 1073587, 1048576, "d70e6860999de5825afd4f2312cc999b5ba7c07a0ef86a0289f68059a9461591"], [0, 2122163, 1048576, "fc633751cc1e1643bcb5ac8a4ea79f3e1b04269a093464bb609f13c3a493aad3"], [0, 3170739, 1048576, "f4ede2cc2eb8dccf0ea00bd24b5d0cf49d64f6229b45b5a6d75b55d73d949b1e"], [0, 4219315, 1048576, "ec3fa0ecd5dcd8cce3298d9e5e52c4c36a18038a4f8febd739e01865f4be208a"], [0, 5267891, 1048576, "2030bacb2aafcde9e0c538bfe1c6c9c9190df5cb6174b7eac90b544124e56ed7"], [0, 6316467, 1048576, "ed73b2040430f211a6b38bb8ec3131d7ea154d62b6e142315eaa0389fecdc2ef"], [0, 7365043, 1048576, "d770340fb184aab9fd1a2a388670d8335fe3d27a3952392a824519547abc51d6"], [0, 8413619, 1048576, "8ddedb07be40a38681e8f3a3f0aac9bdfbbb6dc0f25aa327b76aace58ff67d57"], [0, 9462195, 593214, "682467806d53607e1b718f7bbf714599b8e89565c179f376c038d3cd01f381e3"], [4, 10055409, 1048576, "f76862be51560ef5cea467ad2e5ea233d204b64000235bdb9330b6efdfa5707e"], [4, 11103985, 1048576, "6bb47f8b54044e3b3b7b190cf043a0e57bd6d6192636837644eb392103c70e2f"], [4, 12152561, 1048576, "a85d254f5fe34e35601023fc3bf3e5d8d8323775c4bbb68396c9457022b1b708"], [4, 13201137, 1048576, "c11bab9306b6513cda258a87214ff70ffb2c332ff88c518e683ef1cd6f47ff2c"], [4, 14249713, 1048576, "09b75bd01f97d5b3d29678071a2f0b52fe99353c43e01a6bdbb38c30a55fddac"], [4, 15298289, 1048576, "9d921730827c9d64447704a8dff060738cb7ad7ffbf50d598a97b770d98c9524"], [4, 16346865, 1048576, "ddaa8c07d4db60a19b2effdeaaab59a42301c25c47714e23ca7992aa93d5219c"], [4, 17395441, 1048576, "2aa4a83b8bf5a27ed890afd3030cdf6b3e83e8f39498097644fb7a2870448f2b"], [4, 18444017, 1048576, "26f4fc7bb07a5198223627c21c3017f8532e4847b6aae8bd751b8eeea02df6e0"], [4, 19492593, 546988, "0bd8add1fb54d970b3c6d0026e0065c8c877df00751ec8086f54b8494dc4ffb7"], [4, 20039581, 1048576, "b871e1617ab8e1a4352b3441c0b66d5d6746ccf8a5278c3446d9415d29068537"], [4, 21088157, 1048576, "832ece50dc53fd50c9d768f9c591db051bd0b1405a2ee9d57ba71c5f9bfe6ed6"], [4, 22136733, 1048576, "e734e092b08073224ac641b15a998f8646cd02ecb97b524def0852aa8d182328"], [4, 23185309, 1048576, "cf3c24a5b30afe6c75bf326de3de0c7c960d3351fc67c3857c70502ccbae5e06"], [4, 24233885, 1048576, "a6ad758614a0e55e9c71aed7963c661cda5b6e7fd6304bf64492c708c95d9423"], [4, 25282461, 1048576, "d98a70d18f71c6c353da62beaf95b9f92dd1bbd56af41189dccf597d5170e79b"], [4, 26331037, 1048576, "8c6cada0f4502d8e9f11abefe5a1b50cbc32d6908967432ff2c2940c247b91ee"], [4, 27379613, 1048576, "d1cf5e4e104557d44e95af7ef9d7f78b2ac1bd9e9d37c9408c6424b4bd78ff12"], [4, 28428189, 1048576, "b2e2e30e193bb5e50f26187fdb5bcd8a7f46959047a0f87471ee959a9f2e1e93"], [4, 29476765, 407760, "a806734f056199a7375df5a5ba91662b4627d7d98a4790b338dde850b80798c3"], [-1, 40230300, 25896, "b3425ab5dbb73b25aad6f1c816e4700438c1fca265bf7a9c42aa3c2c006444af"], [-1, 40256196, 68821, "63e09d76174d510674480e92349487e5ee72e989caa918733083a60e8090a013"], [-1, 40325017, 57624, "8d4f518c58f9c7abe017de383a87d2d7506c62936ea5188004b7eb1780b99393"]]};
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
// Keep the original Emscripten offsets. A fresh worker owns each rule.
let preparing, progress = 0;
function reportProgress() {
  if (job) postMessage({id:job.id,events:[],raw:[],progress});
}
async function downloadModel(rule) {
  if (!self.modelParts) return;
  if (rule !== 0 && rule !== 4) throw Error("不支持的规则");
  const {size,parts} = self.modelParts;
  const queue = parts.filter(([r]) => r === -1 || r === rule);
  const total = queue.reduce((n,p)=>n+p[2],0);
  const data = new Uint8Array(size);
  let done = 0;
  let cache;
  try { cache = await caches.open("yimai-weights-v1"); } catch {}
  async function load() {
    while (queue.length) {
      const [,start,length,sha] = queue.shift();
      const url = new URL("weights/"+sha+".bin",location.href).href;
      for(let attempt=0;;attempt++){
        const controller = new AbortController();
        const timer = setTimeout(()=>controller.abort(), 20000+attempt*5000);
        try {
          const saved = await cache?.match(url).catch(()=>null);
          const response = saved || await fetch(url,{signal:controller.signal,cache:attempt?"reload":"default"});
          if (!response.ok) throw Error("HTTP "+response.status);
          const part = new Uint8Array(await response.arrayBuffer());
          const hash = await crypto.subtle.digest("SHA-256",part);
          if(part.length!==length || Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,"0")).join("")!==sha){
            await cache?.delete(url).catch(()=>{});
            throw Error("模型校验失败");
          }
          data.set(part,start);
          if(!saved) await cache?.put(url,new Response(part)).catch(()=>{});
          done+=length;
          progress=Math.floor(100*done/total);
          reportProgress();
          break;
        }catch(e){
          reportProgress();
          if(attempt>=5) throw Error("模型下载中断，已缓存的分段可在重试时复用。"+e);
          await new Promise(resolve=>setTimeout(resolve,300*(attempt+1)));
        }finally{ clearTimeout(timer); }
      }
    }
  }
  await Promise.all(Array.from({length:6},load));
  return data.buffer;
}
function prepare(rule) {
  return preparing ??= downloadModel(rule);
}

onmessage = async ({ data: j }) => {
  if(j.warm){
    prepare(j.rule).catch(()=>self.postMessage({warmFailed:true}));
    return;
  }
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
      if(self.modelParts) reportProgress();
      const model = await prepare(j.rule);
      engine = await Rapfi({
        getPreloadedPackage: () => model,
        onReceiveStdout: output,
        onReceiveStderr: output,
        onAbort: (r) => {
          throw Error(String(r));
        },
      });
      preparing = undefined;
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
