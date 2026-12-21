const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  // narrow viewport to force overflow like a phone
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto("https://arcade.makecode.com/#tutorial:https://makecode.com/_RaM51xD7J9vP", { timeout: 60000 });
  await p.waitForSelector(".tutorial-step-content", { timeout: 90000 });
  await p.waitForTimeout(6000);
  await p.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
  await p.waitForTimeout(1000);
  for (let i = 2; i < 8; i++) {
    await p.locator('[aria-label="Go to the next step of the tutorial."]').click({ timeout: 10000 });
    await p.waitForTimeout(800);
  }
  const info = await p.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll(".tutorial-step-content pre, .tutorial-step-content .codewidget")) {
      const s = getComputedStyle(el);
      out.push({
        tag: el.tagName, cls: String(el.className).slice(0, 50),
        inWidget: !!el.closest(".codewidget"),
        overflowX: s.overflowX, whiteSpace: s.whiteSpace,
        clientW: el.clientWidth, scrollW: el.scrollWidth,
        clipped: el.scrollWidth > el.clientWidth,
        text: el.innerText.replace(/\s+/g, " ").slice(0, 60),
      });
    }
    return out;
  });
  info.forEach((x) => console.log(JSON.stringify(x)));
  await p.screenshot({ path: "step8.png", clip: { x: 0, y: 60, width: 360, height: 740 } });
  await b.close();
})();
