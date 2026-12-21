const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
  await p.goto("https://arcade.makecode.com/#tutorial:https://makecode.com/_irE1DxV0kh5p", { timeout: 60000 });
  await p.waitForSelector(".tutorial-step-content", { timeout: 90000 });
  await p.waitForTimeout(8000);
  await p.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
  await p.waitForTimeout(2000);
  const glyph = await p.evaluate(() => {
    const g = document.querySelector(".monaco-editor .margin-view-overlays [class*=glyph], .monaco-editor .cgmr, .monaco-editor .codicon, .monaco-editor .margin [class*=editor-glyph], .monaco-editor .margin img");
    if (!g) return null;
    const r = g.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, cls: g.className.toString().slice(0, 60) };
  });
  console.log("glyph:", JSON.stringify(glyph));
  if (glyph) {
    await p.mouse.click(glyph.x, glyph.y);
    await p.waitForTimeout(3500);
    const state = await p.evaluate(() => ({
      myAssets: document.body.innerText.includes("My Assets"),
      editorOpen: !!document.querySelector("[class*=image-editor], [class*=sprite-editor], .image-editor-topbar"),
    }));
    console.log(JSON.stringify(state));
    await p.screenshot({ path: "sprite-editor-open.png" });
  }
  await b.close();
})();
