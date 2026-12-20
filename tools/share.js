// Publishes one built level tutorial as an anonymous MakeCode share and
// records its tutorial URL in tools/share-urls.json (used by
// build-tutorial.js to chain "Start Level N+1" links).
// Each run creates a NEW immutable share.
// Run: node tools/share.js <level 1-5>
"use strict";
const fs = require("fs");
const path = require("path");
const https = require("https");

const n = Number(process.argv[2]);
if (!(n >= 1 && n <= 5)) {
  console.error("usage: node tools/share.js <level 1-5>");
  process.exit(1);
}

const root = path.join(__dirname, "..");
const readme = fs.readFileSync(path.join(root, "tutorials", "built", `level${n}.md`), "utf8");

const pxtJson = JSON.stringify(
  {
    name: `dnd-dice-level-${n}`,
    description: `D&D Dice Roller tutorial, level ${n} of 5`,
    dependencies: { device: "*" },
    files: ["main.ts", "README.md"],
    preferredEditor: "tsprj",
  },
  null,
  4
);

// code files in a shared-project tutorial are ignored by the tutorial runner
const payload = JSON.stringify({
  name: `dnd-dice-level-${n}`,
  target: "arcade",
  description: `D&D Dice Roller tutorial, level ${n} of 5`,
  editor: "tsprj",
  text: {
    "pxt.json": pxtJson,
    "main.ts": "// This project is a tutorial; open it via the tutorial URL.\n",
    "README.md": readme,
  },
  meta: {},
});

const req = https.request(
  {
    hostname: "www.makecode.com",
    path: "/api/scripts",
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf8",
      "Content-Length": Buffer.byteLength(payload),
    },
  },
  (res) => {
    let body = "";
    res.on("data", (c) => (body += c));
    res.on("end", () => {
      const info = JSON.parse(body);
      const id = info.shortid || info.id;
      if (res.statusCode !== 200 || !id) {
        console.error("publish failed:", res.statusCode, body.slice(0, 500));
        process.exit(1);
      }
      const url = `https://arcade.makecode.com/#tutorial:https://makecode.com/${id}`;
      const urlsFile = path.join(__dirname, "share-urls.json");
      const urls = fs.existsSync(urlsFile) ? JSON.parse(fs.readFileSync(urlsFile, "utf8")) : {};
      urls[`level${n}`] = url;
      fs.writeFileSync(urlsFile, JSON.stringify(urls, null, 2) + "\n");
      console.log(`level${n}: ${url}`);
    });
  }
);
req.on("error", (e) => {
  console.error("request failed:", e.message);
  process.exit(1);
});
req.write(payload);
req.end();
