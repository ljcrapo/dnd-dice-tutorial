const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
  await p.goto("https://arcade.makecode.com/#tutorial:https://makecode.com/_6rbLfXYAg2gR", { timeout: 60000 });
  await p.waitForSelector(".tutorial-step-content", { timeout: 90000 });
  await p.waitForTimeout(8000);
  await p.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
  await p.waitForTimeout(2000);
  await p.mouse.click(1225, 647); // play button
  await p.waitForTimeout(6000);
  await p.screenshot({ path: "sim-running.png", clip: { x: 1060, y: 540, width: 340, height: 300 } });
  await b.close();
})();
