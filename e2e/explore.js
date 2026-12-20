// Exploratory driver: open a tutorial URL, dump what the tutorial UI shows.
// Usage: node explore.js <url> [screenshot-name]
"use strict";
const { chromium } = require("playwright");

(async () => {
  const url = process.argv[2];
  const shot = process.argv[3] || "page";
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on("console", (m) => {
    if (m.type() === "error") console.log("[console.error]", m.text().slice(0, 200));
  });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });

  // let the editor boot and the tutorial load
  await page.waitForTimeout(25000);

  const info = await page.evaluate(() => {
    const q = (sel) => Array.from(document.querySelectorAll(sel));
    const text = (el) => (el ? el.innerText.replace(/\s+/g, " ").trim().slice(0, 300) : null);
    return {
      title: document.title,
      modals: q(".ui.modal, [role=dialog]").map((e) => text(e)).filter(Boolean),
      stepContent: q(".tutorial-step-content").map(text),
      stepCounter: text(document.querySelector(".tutorial-step-counter")) ||
        q("[class*=step-counter], [class*=StepCounter]").map(text).join(" | "),
      codeWidgets: q(".codewidget code, .tutorial-step-content code").map((e) =>
        e.innerText.replace(/\s+/g, " ").slice(0, 120)
      ),
      hintButtons: q("[class*=hint i], [aria-label*=hint i]").map((e) => e.className.toString().slice(0, 80)),
      buttons: q("button, .ui.button")
        .map((e) => (e.getAttribute("aria-label") || e.innerText || "").replace(/\s+/g, " ").trim())
        .filter((t) => t && t.length < 60)
        .slice(0, 40),
      links: q(".tutorial-step-content a, .ui.modal a").map((e) => ({
        text: text(e),
        href: e.getAttribute("href"),
      })),
      headerText: text(document.querySelector("#mainmenu, .menubar, header")),
    };
  });
  console.log(JSON.stringify(info, null, 2));
  await page.screenshot({ path: `${shot}.png`, fullPage: false });
  console.log("screenshot:", `${shot}.png`);
  await browser.close();
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
