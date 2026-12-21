const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
  await p.goto("https://arcade.makecode.com/#tutorial:https://makecode.com/_6rbLfXYAg2gR", { timeout: 60000 });
  await p.waitForSelector(".tutorial-step-content", { timeout: 90000 });
  await p.waitForTimeout(8000);
  await p.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
  await p.waitForTimeout(3000);
  await p.screenshot({ path: "assets-sim.png", clip: { x: 900, y: 300, width: 500, height: 450 } });
  // open the Assets tab
  await p.getByText("Assets", { exact: true }).first().click({ force: true }).catch((e) => console.log("tab click:", e.message.slice(0, 60)));
  await p.waitForTimeout(3000);
  const names = await p.evaluate(() => document.body.innerText.match(/d\d+( tens)?( spin)?/g));
  console.log("asset names seen:", JSON.stringify([...new Set(names || [])]));
  await p.screenshot({ path: "assets-tab.png" });
  await b.close();
})();
