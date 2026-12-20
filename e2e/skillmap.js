// Verifies the published skillmap renders with all six nodes.
// Run: node skillmap.js
"use strict";
const { chromium } = require("playwright");

const MAP_URL = "https://arcade.makecode.com/--skillmap#github:ljcrapo/dnd-dice-tutorial/skillmap";
const NODES = ["Roll a d6", "Pick your die", "Dice sprites", "Roll animations", "The percentile die", "Dice Master!",
  "Secrets of Strings", "Functions, Five Ways", "let, const & Types", "Truth and Lies", "Three Meanings of the Dot", "Loops, Three Ways", "Where Variables Live", "The Modulo Trick", "Don't Repeat Yourself"];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto(MAP_URL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(20000);
  let failures = 0;
  const body = await page.evaluate(() => document.body.innerText);
  for (const want of ["D&D Dice Roller", "0/14 COMPLETE", "0/1 REWARD"]) {
    const ok = body.includes(want);
    console.log(`${ok ? "PASS" : "FAIL"}  map shows "${want}"`);
    if (!ok) failures++;
  }
  // node names appear in the side panel when a node is selected; clicking
  // each graph node in order walks the whole path
  const nodeEls = await page.$$("svg .graph-activity, svg [class*=graph] circle, svg rect[class*=activity]");
  const clickables = nodeEls.length ? nodeEls : await page.$$("svg g[tabindex], svg image");
  console.log(`found ${clickables.length} candidate node elements`);
  const seen = new Set();
  for (const el of clickables.slice(0, 12)) {
    await el.click({ force: true }).catch(() => {});
    await page.waitForTimeout(800);
    const panel = await page.evaluate(() => document.body.innerText);
    for (const n of NODES) if (panel.includes(n)) seen.add(n);
  }
  for (const n of NODES) {
    const ok = seen.has(n);
    console.log(`${ok ? "PASS" : "FAIL"}  node "${n}" selectable`);
    if (!ok) failures++;
  }
  await page.screenshot({ path: "skillmap.png" });
  console.log("screenshot: skillmap.png");
  await browser.close();
  process.exit(failures ? 1 : 0);
})();
