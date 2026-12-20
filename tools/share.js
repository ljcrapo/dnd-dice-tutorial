// Publishes the current project (including README.md, the tutorial) as an
// anonymous MakeCode shared script and prints the tutorial URL.
// Each run creates a NEW immutable share. Run: node tools/share.js
"use strict";
const fs = require("fs");
const path = require("path");
const https = require("https");

const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

const text = {
  "pxt.json": read("pxt.json"),
  "main.ts": read("main.ts"),
  "art.ts": read("art.ts"),
  "README.md": read("README.md"),
};

const payload = JSON.stringify({
  name: "dnd-dice-tutorial",
  target: "arcade",
  description: "D&D Dice Roller tutorial (TypeScript)",
  editor: "tsprj",
  text,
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
      console.log("status:", res.statusCode);
      try {
        const info = JSON.parse(body);
        console.log(JSON.stringify(info, null, 2));
        const id = info.shortid || info.id;
        if (id) {
          console.log("\nshare url:  https://makecode.com/" + id);
          console.log(
            "tutorial:   https://arcade.makecode.com/#tutorial:https://makecode.com/" + id
          );
        }
      } catch (e) {
        console.log(body.slice(0, 2000));
      }
    });
  }
);
req.on("error", (e) => {
  console.error("request failed:", e.message);
  process.exit(1);
});
req.write(payload);
req.end();
