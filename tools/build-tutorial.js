// Builds the publishable per-level tutorials in tutorials/built/ from
// tutorials/src/levelN.md by splicing in:
//   //TEMPLATE_GOES_HERE  -> tutorials/templates/levelN.ts (starter code)
//   //ART_GOES_HERE       -> art.ts (the diceArt namespace)
//   %NEXT_LEVEL_URL%      -> next level's tutorial URL from tools/share-urls.json
// Run: node tools/build-tutorial.js [level]   (default: all levels)
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

const art = read("art.ts").trimEnd();
const urlsFile = path.join(__dirname, "share-urls.json");
const urls = fs.existsSync(urlsFile) ? JSON.parse(fs.readFileSync(urlsFile, "utf8")) : {};

const levels = process.argv[2] ? [Number(process.argv[2])] : [1, 2, 3, 4, 5];

for (const n of levels) {
  let md = read(`tutorials/src/level${n}.md`);

  if (md.includes("//TEMPLATE_GOES_HERE")) {
    const template = read(`tutorials/templates/level${n}.ts`).trimEnd();
    md = md.replace("//TEMPLATE_GOES_HERE", template);
  }
  if (md.includes("//ART_GOES_HERE")) {
    md = md.replace("//ART_GOES_HERE", art);
  }
  if (md.includes("%NEXT_LEVEL_URL%")) {
    const next = urls[`level${n + 1}`];
    if (next) {
      md = md.replace("%NEXT_LEVEL_URL%", next);
    } else {
      console.warn(`level${n}: no URL for level${n + 1} yet — placeholder left in`);
    }
  }

  const dest = path.join(root, "tutorials", "built", `level${n}.md`);
  fs.writeFileSync(dest, md);
  const over = md.length > 128 * 1024 ? " — WARNING: over the 128 KB limit!" : "";
  console.log(`wrote tutorials/built/level${n}.md ${md.length} bytes${over}`);
}
