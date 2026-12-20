const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
  await p.goto("https://arcade.makecode.com/#tutorial:https://makecode.com/_UFs9AuXvLMb3", { timeout: 60000 });
  await p.waitForSelector(".tutorial-step-content", { timeout: 90000 });
  await p.waitForTimeout(6000);
  await p.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
  await p.waitForTimeout(1500);
  await p.locator('div[data-ns="game"]').click({ force: true });
  await p.waitForTimeout(1500);
  const item = p.locator(".monacoFlyout .monacoDraggableBlock").first();
  const ib = await item.boundingBox();
  const ed = await p.locator(".monaco-editor").first().boundingBox();
  // drag from flyout item into the editor, slow enough for dnd handlers
  await p.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2);
  await p.mouse.down();
  for (let s = 1; s <= 10; s++) {
    await p.mouse.move(
      ib.x + ib.width / 2 + ((ed.x + 200 - ib.x) * s) / 10,
      ib.y + ib.height / 2 + ((ed.y + 120 - ib.y) * s) / 10,
      { steps: 3 }
    );
    await p.waitForTimeout(80);
  }
  await p.mouse.up();
  await p.waitForTimeout(1500);
  const text = await p.evaluate(() =>
    ((document.querySelector(".monaco-editor .view-lines") || {}).innerText || "").replace(/ /g, " ")
  );
  console.log("EDITOR NOW:\n" + text);
  await b.close();
})();
