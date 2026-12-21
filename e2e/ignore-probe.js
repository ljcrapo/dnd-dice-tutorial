const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto("https://arcade.makecode.com/#tutorial:https://makecode.com/_dsvCKW5sfJu9", { timeout: 60000 });
  await p.waitForSelector(".tutorial-step-content", { timeout: 90000 });
  await p.waitForTimeout(6000);
  await p.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
  await p.waitForTimeout(1000);
  for (let step = 2; step <= 15; step++) {
    const info = await p.evaluate(() => {
      const out = [];
      for (const c of document.querySelectorAll(".tutorial-step-content code, .tutorial-step-content pre")) {
        const cls = c.className || "(none)";
        const inWidget = !!c.closest(".codewidget");
        const style = getComputedStyle(c);
        out.push({ tag: c.tagName, cls: String(cls).slice(0, 40), inWidget, overflowX: style.overflowX, whiteSpace: style.whiteSpace, text: c.innerText.replace(/\s+/g, " ").slice(0, 50) });
      }
      return out;
    });
    const bad = info.filter((x) => String(x.cls).includes("ignore"));
    if (bad.length) {
      console.log(`STEP ${step}:`);
      for (const x of info) console.log(" ", JSON.stringify(x));
      break;
    }
    await p.locator('[aria-label="Go to the next step of the tutorial."]').click({ timeout: 10000 }).catch(() => {});
    await p.waitForTimeout(900);
  }
  await b.close();
})();
