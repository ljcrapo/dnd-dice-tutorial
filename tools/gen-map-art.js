// Renders map-art/levelN.png node preview images for the skillmap by
// drawing the game's dice pixel art onto a canvas in headless Chromium.
// Run: node tools/gen-map-art.js   (needs e2e/node_modules' playwright)
"use strict";
const fs = require("fs");
const path = require("path");
const { chromium } = require(path.join(__dirname, "..", "e2e", "node_modules", "playwright"));

const root = path.join(__dirname, "..");
const art = fs.readFileSync(path.join(root, "game", "art.ts"), "utf8");

// arcade palette
const PAL = {
  1: "#ffffff", 2: "#ff2121", 3: "#ff93c4", 4: "#ff8135", 5: "#fff609",
  6: "#249ca3", 7: "#78dc52", 8: "#003fad", 9: "#87f2ff", a: "#8e2ec4",
  b: "#a4839f", c: "#5c406c", d: "#e5cdc4", e: "#91463d", f: "#000000",
};

// pull a named img`` literal's pixel rows out of art.ts
function grab(name) {
  const m = art.match(new RegExp(`export const ${name} = img\`([^\`]+)\``));
  if (!m) throw new Error("not found: " + name);
  return m[1].trim().split("\n").map((r) => r.trim());
}
// nth frame of a spin array
function grabSpin(name, idx) {
  const m = art.match(new RegExp(`export const ${name}Spin = \\[([\\s\\S]*?)\\n    \\]`));
  const frames = m[1].split("img`").slice(1).map((f) => f.split("`")[0]);
  return frames[idx].trim().split("\n").map((r) => r.trim());
}

// per level: which dice to draw (rows arrays) and a caption
const LEVELS = {
  1: { dice: [grab("d6")], label: "LEVEL 1" },
  2: { dice: [grab("d4"), grab("d8"), grab("d20")], label: "LEVEL 2" },
  3: { dice: [grab("d10"), grab("d12"), grab("d6")], label: "LEVEL 3" },
  4: { dice: [grabSpin("d20", 1), grabSpin("d20", 3)], label: "LEVEL 4" },
  5: { dice: [grab("d10tens"), grab("d10")], label: "LEVEL 5" },
  // technical side quests: big syntax glyphs instead of dice
  "sidequest-strings": { glyph: '" \' `', label: "SIDE QUEST" },
  "sidequest-functions": { glyph: "( ) =>", label: "SIDE QUEST" },
  "sidequest-types": { glyph: "let x:", label: "SIDE QUEST" },
  "sidequest-booleans": { glyph: "&& ||", label: "SIDE QUEST" },
  "sidequest-dot": { glyph: "a.b.c", label: "SIDE QUEST" },
  "sidequest-loops": { glyph: "i++", label: "SIDE QUEST" },
  "sidequest-scope": { glyph: "{ }", label: "SIDE QUEST" },
  "sidequest-modulo": { glyph: "%", label: "SIDE QUEST" },
  "sidequest-dry": { glyph: "f(x)", label: "SIDE QUEST" },
};

(async () => {
  fs.mkdirSync(path.join(root, "map-art"), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 480, height: 320 } });
  for (const [n, spec] of Object.entries(LEVELS)) {
    await page.setContent(`<body style="margin:0"><canvas id="c" width="480" height="320"></canvas></body>`);
    await page.evaluate(({ spec, PAL }) => {
      const ctx = document.getElementById("c").getContext("2d");
      ctx.fillStyle = "#1b1b2f";
      ctx.fillRect(0, 0, 480, 320);
      if (spec.glyph) {
        ctx.fillStyle = "#87f2ff";
        ctx.font = "bold 96px monospace";
        ctx.textAlign = "center";
        ctx.fillText(spec.glyph, 240, 165);
      }
      const scale = 7, count = (spec.dice || []).length;
      (spec.dice || []).forEach((rows, d) => {
        const w = rows[0].length * scale;
        const x0 = 240 - (count * w + (count - 1) * 16) / 2 + d * (w + 16);
        const y0 = 130 - (rows.length * scale) / 2;
        rows.forEach((row, y) => {
          for (let x = 0; x < row.length; x++) {
            const ch = row[x];
            if (ch === ".") continue;
            ctx.fillStyle = PAL[ch] || "#000";
            ctx.fillRect(x0 + x * scale, y0 + y * scale, scale, scale);
          }
        });
      });
      ctx.fillStyle = "#fff609";
      ctx.font = "bold 36px monospace";
      ctx.textAlign = "center";
      ctx.fillText(spec.label, 240, 290);
    }, { spec, PAL });
    const dest = path.join(root, "map-art", /^\d+$/.test(n) ? `level${n}.png` : `${n}.png`);
    await page.locator("#c").screenshot({ path: dest });
    console.log("wrote", dest);
  }
  await browser.close();
})();
