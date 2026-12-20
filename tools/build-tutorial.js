// Builds README.md (the published tutorial) from tutorial-src.md by
// splicing the generated dice art into the ```customts block.
// Run: node tools/build-tutorial.js
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "tutorial-src.md"), "utf8");
const art = fs.readFileSync(path.join(root, "art.ts"), "utf8").trimEnd();

if (!src.includes("//ART_GOES_HERE")) {
  throw new Error("tutorial-src.md is missing the //ART_GOES_HERE marker");
}
const out = src.replace("//ART_GOES_HERE", art);
fs.writeFileSync(path.join(root, "README.md"), out);
console.log("wrote README.md", out.length, "bytes",
  out.length > 128 * 1024 ? "— WARNING: over the 128 KB tutorial limit!" : "(under the 128 KB limit)");
