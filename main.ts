import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// One Emoji for the Market Today — 6 Dec 2026.
//
// The market today (Fri 5 Dec UTC / Sat 6 Dec WIB): Bitcoin flash-crashed
// from ~$47,500 to below $41,000 in about half an hour — its lowest since
// January 2024 — on the NSA post-quantum warning, a tech-stock rout and
// $3.5–3.9B of forced liquidations. Fear & Greed collapsed to 2–9, extreme
// fear, on the way to a ninth straight weekly loss. It steadied near
// $44,600, but the day itself was a freefall.
//
// 🪂 — the market jumped out of the plane with no parachute. One glyph,
// legible at a glance: a vertical drop, no safety net, no soft landing.
// Blood (🩸) and melting face (🫠) are the field's saturated defaults
// (65 "bloodbath" and 58 "melting" title mentions across 799 entries);
// the parachute says the same crash with a sharper, today-only joke.

const EMOJI = "🪂";

const chars = [...EMOJI].length;
if (chars !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${chars} chars`);
}
const bytes = Buffer.byteLength(EMOJI, "utf8");
if (bytes !== 4) {
  throw new Error(`entry must be exactly 4 bytes, got ${bytes}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== EMOJI) {
  throw new Error("read-back mismatch");
}
if (Buffer.byteLength(back, "utf8") !== bytes) {
  throw new Error("read-back byte length mismatch");
}
