const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
  await p.goto("https://arcade.makecode.com/#tutorial:https://makecode.com/_irE1DxV0kh5p", { timeout: 60000 });
  await p.waitForSelector(".tutorial-step-content", { timeout: 90000 });
  await p.waitForTimeout(8000);
  await p.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
  await p.waitForTimeout(2000);
  // line 5 holds diceFaces with assets.image`d4` — click on the literal text
  const target = await p.evaluate(() => {
    const spans = Array.from(document.querySelectorAll(".monaco-editor .view-line span"));
    const el = spans.find((s) => s.textContent.includes("d4"));
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + 10, y: r.y + r.height / 2 };
  });
  console.log("literal at:", JSON.stringify(target));
  if (target) {
    await p.mouse.click(target.x, target.y);
    await p.waitForTimeout(2500);
    // field editors show a glyph/margin icon or open on click — look for it
    const state = await p.evaluate(() => ({
      glyphs: document.querySelectorAll(".monaco-editor .glyph-margin-widgets [class*=field], .monaco-editor [class*=fieldeditor], .monaco-editor .cgmr").length,
      overlay: !!document.querySelector(".image-editor, [class*=image-editor], .sprite-editor"),
      bodyHasMyAssets: document.body.innerText.includes("My Assets"),
    }));
    console.log(JSON.stringify(state));
    await p.screenshot({ path: "field-editor-1.png" });
    // try clicking a glyph margin icon on that line (left gutter)
    await p.mouse.click(625, target.y);
    await p.waitForTimeout(3000);
    const state2 = await p.evaluate(() => ({
      overlay: !!document.querySelector(".image-editor, [class*=image-editor], .sprite-editor"),
      myAssets: document.body.innerText.includes("My Assets"),
    }));
    console.log("after gutter click:", JSON.stringify(state2));
    await p.screenshot({ path: "field-editor-2.png" });
  }
  await b.close();
})();
