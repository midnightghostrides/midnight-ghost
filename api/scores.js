// MIDNIGHT GHOST RIDE · global leaderboard
// GET  /api/scores            -> { top: [{ name, score }] }   (best score per player, top 10)
// GET  /api/scores?board=daily -> today's Daily Ride board (one file per UTC day)
// POST /api/scores {name, score, ms}  -> { top, rank }
// Data: one JSON file in a private Vercel Blob store; writes use ETag checks (ifMatch) and retry.
const { get, put } = require("@vercel/blob");

const FILE = "mgr/leaderboard.json";
const dayKey = () => new Date().toISOString().slice(0, 10);
const fileFor = board => board === "daily" ? `mgr/daily-${dayKey()}.json` : FILE;
const KEEP = 100;            // players kept on file
const SHOW = 10;             // players returned
const MAX_SPEED = 560;       // px/s, same as the game: score can't grow faster than this allows

const ORIGINS = ["https://midnightghost.shop", "https://www.midnightghost.shop", "https://midnight-ghost.vercel.app", "https://midnightghostrides.github.io"];
const MAX_RUN_MS = 3 * 60 * 60 * 1000;   // a run longer than 3 hours is not a real run

function cors(req, res) {
  const o = req.headers.origin;
  if (ORIGINS.includes(o)) res.setHeader("Access-Control-Allow-Origin", o);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");
}
function cleanName(n) {
  if (typeof n !== "string") return null;
  n = n.normalize("NFC").replace(/[^\p{L}\p{N} _.\-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 12);
  return n.length >= 2 ? n : null;
}
async function load(file) {
  const r = await get(file, { access: "private", useCache: false }).catch(e => { if (e && e.name === "BlobNotFoundError") return null; throw e; });
  if (!r || r.statusCode !== 200) return { data: { players: {} }, etag: null };
  const text = await new Response(r.stream).text();
  let data; try { data = JSON.parse(text); } catch (e) { data = { players: {} }; }
  return { data, etag: r.blob.etag };
}
const top = data => Object.values(data.players).sort((a, b) => b.score - a.score || a.at - b.at).slice(0, SHOW).map(p => ({ name: p.name, score: p.score }));

module.exports = async (req, res) => {
  cors(req, res);
  if (req.method === "OPTIONS") return res.status(204).end();
  try {
    if (req.method === "GET") { const board = req.query && req.query.board === "daily" ? "daily" : "all"; const { data } = await load(fileFor(board)); return res.status(200).json({ top: top(data), board, day: dayKey() }); }
    if (req.method !== "POST") return res.status(405).json({ error: "method" });

    const o = req.headers.origin;
    if (o && !ORIGINS.includes(o)) return res.status(403).json({ error: "origin" });
    if (Number(req.headers["content-length"] || 0) > 1024) return res.status(413).json({ error: "size" });
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const name = cleanName(body.name), score = Math.floor(Number(body.score)), ms = Number(body.ms);
    if (!name) return res.status(400).json({ error: "name" });
    if (!Number.isFinite(score) || score < 1 || score > 500000) return res.status(400).json({ error: "score" });
    // plausibility: distance/10 at top speed for the run time, plus room for moon/combo/stunt bonuses
    if (!Number.isFinite(ms) || ms < 1000 || ms > MAX_RUN_MS || score > (ms / 1000) * (MAX_SPEED / 10) * 2.2 + 300) return res.status(400).json({ error: "implausible" });

    const key = name.toLocaleLowerCase(), file = fileFor(body.board === "daily" ? "daily" : "all");
    for (let attempt = 0; attempt < 5; attempt++) {
      const { data, etag } = await load(file);
      const cur = data.players[key];
      if (cur && cur.score >= score) { const t = top(data); return res.status(200).json({ top: t, rank: t.findIndex(p => p.name.toLocaleLowerCase() === key) + 1 || null, improved: false }); }
      data.players[key] = { name, score, at: Date.now() };
      const ranked = Object.entries(data.players).sort((a, b) => b[1].score - a[1].score).slice(0, KEEP);
      data.players = Object.fromEntries(ranked);
      try {
        await put(file, JSON.stringify(data), { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true, ...(etag ? { ifMatch: etag } : {}) });
        const t = top(data);
        return res.status(200).json({ top: t, rank: t.findIndex(p => p.name.toLocaleLowerCase() === key) + 1 || null, improved: true });
      } catch (e) {
        if (e && e.name === "BlobPreconditionFailedError") continue;   // someone else wrote first: reload and retry
        throw e;
      }
    }
    return res.status(409).json({ error: "busy" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "server" });
  }
};
