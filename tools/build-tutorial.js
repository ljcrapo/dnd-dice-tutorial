// Builds the publishable per-level tutorials in tutorials/built/ from
// tutorials/src/levelN.md by splicing in:
//   //TEMPLATE_GOES_HERE  -> tutorials/templates/levelN.ts (starter code)

//   %NEXT_LEVEL_URL%      -> next level's tutorial URL from tools/share-urls.json
// Run: node tools/build-tutorial.js [level]   (default: all levels)
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

const urlsFile = path.join(__dirname, "share-urls.json");
const urls = fs.existsSync(urlsFile) ? JSON.parse(fs.readFileSync(urlsFile, "utf8")) : {};

const REPO = "ljcrapo/dnd-dice-tutorial"; // GitHub slug for skillmap URLs

const levels = process.argv[2] ? [Number(process.argv[2])] : [1, 2, 3, 4, 5];

// skillmap.md: just the %REPO% substitution
if (!process.argv[2]) {
  const map = read("tutorials/src/skillmap.md").split("%REPO%").join(REPO);
  fs.writeFileSync(path.join(root, "skillmap.md"), map);
  console.log(`wrote skillmap.md ${map.length} bytes`);
}

// side quests: template splice only (no art, no next-level link)
const SIDE = [
  { id: "sidequest-strings", template: "tutorials/templates/level2.ts" },
  { id: "sidequest-functions", template: "tutorials/templates/level3.ts" },
  { id: "sidequest-types", template: "tutorials/templates/level3.ts" },
  { id: "sidequest-booleans", template: "tutorials/templates/level3.ts" },
  { id: "sidequest-dot", template: "tutorials/templates/level4.ts" },
  { id: "sidequest-loops", template: "tutorials/templates/level4.ts" },
  { id: "sidequest-scope", template: "tutorials/templates/level5.ts" },
  { id: "sidequest-modulo", template: "game/main.ts" },
  { id: "sidequest-dry", template: "game/main.ts" },
];
if (!process.argv[2]) {
  for (const sq of SIDE) {
    const src = path.join(root, "tutorials", "src", `${sq.id}.md`);
    if (!fs.existsSync(src)) continue;
    let md = fs.readFileSync(src, "utf8");
    md = md.replace("//TEMPLATE_GOES_HERE", read(sq.template).trimEnd());
    if (md.includes("//ASSETS_GOES_HERE")) {
      md = md.replace("//ASSETS_GOES_HERE", read("tools/assets.json").trimEnd());
    }
    fs.writeFileSync(path.join(root, `${sq.id}.md`), md);
    console.log(`wrote ${sq.id}.md ${md.length} bytes`);
  }
}

for (const n of levels) {
  let md = read(`tutorials/src/level${n}.md`);

  if (md.includes("//TEMPLATE_GOES_HERE")) {
    const template = read(`tutorials/templates/level${n}.ts`).trimEnd();
    md = md.replace("//TEMPLATE_GOES_HERE", template);
  }
  if (md.includes("//ASSETS_GOES_HERE")) {
    md = md.replace("//ASSETS_GOES_HERE", read("tools/assets.json").trimEnd());
  }
  if (md.includes("%NEXT_LEVEL_URL%")) {
    const next = urls[`level${n + 1}`];
    if (next) {
      md = md.replace("%NEXT_LEVEL_URL%", next);
    } else {
      console.warn(`level${n}: no URL for level${n + 1} yet — placeholder left in`);
    }
  }

  const dest = path.join(root, `level${n}.md`);
  fs.writeFileSync(dest, md);
  const over = md.length > 128 * 1024 ? " — WARNING: over the 128 KB limit!" : "";
  console.log(`wrote level${n}.md ${md.length} bytes${over}`);
}
