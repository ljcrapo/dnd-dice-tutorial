// Generates real MakeCode project assets from game/art.ts:
//   game/images.g.jres  - asset store (what the Asset Editor reads)
//   game/images.g.ts    - factory code (what the compiler/mkc needs)
//   tools/assets.json   - the ```assetjson payload spliced into tutorials
// Formats verified against pxt source (pxtlib/emitter/image.ts f4EncodeImg,
// pxtlib/spriteutils.ts encodeAnimationString, pxtlib/tilemap.ts).
// Run: node tools/gen-assets.js   (after gen-art.js)
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const art = fs.readFileSync(path.join(root, "game", "art.ts"), "utf8");
const HEXC = "0123456789abcdef";

// ---- parse img`` literals back into pixel grids -------------------------
function parseRows(body) {
  return body.trim().split("\n").map((r) => r.trim());
}
function grab(name) {
  const m = art.match(new RegExp(`export const ${name} = img\`([^\`]+)\``));
  if (!m) throw new Error("not found: " + name);
  return parseRows(m[1]);
}
function grabSpin(name) {
  const m = art.match(new RegExp(`export const ${name}Spin = \\[([\\s\\S]*?)\\n    \\]`));
  return m[1].split("img`").slice(1).map((f) => parseRows(f.split("`")[0]));
}
const px = (rows, x, y) => {
  const ch = rows[y][x];
  return ch === "." ? 0 : HEXC.indexOf(ch);
};

// ---- encoders (byte-exact to pxt) ---------------------------------------
// standalone image: f4 format — 8-byte header, column-major, low nibble
// first, columns padded so the running counter (starting at 4) stays /4
function f4Encode(rows) {
  const w = rows[0].length, h = rows.length;
  const bytes = [0x87, 4, w & 0xff, w >> 8, h & 0xff, h >> 8, 0, 0];
  let ptr = 4, curr = 0, shift = 0;
  const push = (n) => {
    curr |= n << shift;
    if (shift === 4) { bytes.push(curr); ptr++; curr = 0; shift = 0; }
    else shift = 4;
  };
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) push(px(rows, x, y));
    while (shift !== 0) push(0);
    while (ptr & 3) push(0);
  }
  return Buffer.from(bytes);
}
// animation frame: Bitmap internal buffer — ROW-major, even index = low nibble
function frameBytes(rows) {
  const w = rows[0].length, h = rows.length;
  const buf = Buffer.alloc(Math.ceil((w * h) / 2));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = x + y * w, cell = i >> 1, v = px(rows, x, y) & 0xf;
      buf[cell] = i % 2 === 0 ? (buf[cell] & 0xf0) | v : (buf[cell] & 0x0f) | (v << 4);
    }
  }
  return buf;
}
// animation data: base64 of the lowercase HEX STRING of
// [interval, w, h, frameCount as LE u16] + concatenated row-major frames
function encodeAnimation(frames, interval) {
  const w = frames[0][0].length, h = frames[0].length;
  const head = Buffer.alloc(8);
  head.writeUInt16LE(interval, 0);
  head.writeUInt16LE(w, 2);
  head.writeUInt16LE(h, 4);
  head.writeUInt16LE(frames.length, 6);
  const all = Buffer.concat([head, ...frames.map(frameBytes)]);
  return Buffer.from(all.toString("hex")).toString("base64");
}

// ---- the dice ------------------------------------------------------------
const DICE = [
  ["d4", "d4"], ["d6", "d6"], ["d8", "d8"], ["d10", "d10"],
  ["d12", "d12"], ["d20", "d20"], ["d10tens", "d10 tens"],
];
const SPIN_INTERVAL = 60;

const jres = {
  "*": { mimeType: "image/x-mkcd-f4", dataEncoding: "base64", namespace: "myImages" },
};
const imgFactory = [], animFactory = [];
DICE.forEach(([key, displayName], i) => {
  const face = grab(key);
  jres[`image${i + 1}`] = {
    data: f4Encode(face).toString("base64"),
    mimeType: "image/x-mkcd-f4",
    displayName,
  };
  const lit = "img`\n" + face.map((r) => "            " + r).join("\n") + "\n            `";
  imgFactory.push({ keys: [`image${i + 1}`, displayName], expr: lit });

  const frames = grabSpin(key);
  jres[`anim${i + 1}`] = {
    namespace: "myAnimations",
    id: `anim${i + 1}`,
    mimeType: "application/mkcd-animation",
    data: encodeAnimation(frames, SPIN_INTERVAL),
    displayName: `${displayName} spin`,
  };
  const frameLits = frames.map((f) => "img`\n" + f.map((r) => "            " + r).join("\n") + "\n            `");
  animFactory.push({ keys: [`${displayName} spin`, `anim${i + 1}`], expr: `[${frameLits.join(", ")}]` });
});

const emitFactory = (kind, entries) =>
  `    helpers._registerFactory("${kind}", function(name: string) {\n` +
  `        switch(helpers.stringTrim(name)) {\n` +
  entries.map((e) => e.keys.map((k) => `            case "${k}":`).join("\n") + `return ${e.expr};`).join("\n") + "\n" +
  `        }\n        return null;\n    })\n`;

const gts = `// Auto-generated code. Do not edit.\nnamespace myImages {\n\n` +
  emitFactory("image", imgFactory) + "\n" + emitFactory("animation", animFactory) + "}\n";

const jresStr = JSON.stringify(jres, null, 4);
fs.writeFileSync(path.join(root, "game", "images.g.jres"), jresStr);
fs.writeFileSync(path.join(root, "game", "images.g.ts"), gts);
// the assetjson tutorial block: a filename -> content map; the tutorial
// loader keeps only the generated asset files and rebuilds g.ts from jres
const assetBlock = JSON.stringify({ "images.g.jres": jresStr }, null, 4);
fs.writeFileSync(path.join(__dirname, "assets.json"), assetBlock);
console.log(`images.g.jres ${jresStr.length} bytes, images.g.ts ${gts.length} bytes, assets.json ${assetBlock.length} bytes`);
