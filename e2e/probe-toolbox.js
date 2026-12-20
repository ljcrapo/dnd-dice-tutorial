// Probes what each Monaco toolbox flyout item inserts, by dragging it
// into the editor. Usage: node probe-toolbox.js <tutorial-url> <ns1,ns2,...>
"use strict";
const { chromium } = require("playwright");

(async () => {
  const url = process.argv[2];
  const namespaces = (process.argv[3] || "").split(",").filter(Boolean);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await page.goto(url, { timeout: 60000 });
  await page.waitForSelector(".tutorial-step-content", { timeout: 90000 });
  await page.waitForTimeout(6000);
  await page.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
  await page.waitForTimeout(1500);

  const editorText = () =>
    page.evaluate(() =>
      ((document.querySelector(".monaco-editor .view-lines") || {}).innerText || "").replace(/ /g, " ")
    );

  for (const ns of namespaces) {
    console.log(`\n=== category: ${ns}`);
    const row = page.locator(`div[data-ns="${ns}"]`);
    if (!(await row.count())) {
      console.log("  (category not in toolbox)");
      continue;
    }
    for (let i = 0; ; i++) {
      await row.click({ force: true });
      await page.waitForTimeout(1200);
      const items = await page.evaluate(() =>
        Array.from(document.querySelectorAll(".monacoFlyout .monacoDraggableBlock")).map(
          (e) => e.innerText.replace(/\s+/g, " ").trim()
        )
      );
      if (i === 0) console.log(`  ${items.length} items`);
      if (i >= items.length) break;
      const before = await editorText();
      const item = page.locator(".monacoFlyout .monacoDraggableBlock").nth(i);
      const ib = await item.boundingBox();
      const ed = await page.locator(".monaco-editor").first().boundingBox();
      if (!ib || !ed) { console.log(`  [${i}] no bbox`); continue; }
      await page.mouse.move(ib.x + ib.width / 2, ib.y + ib.height / 2);
      await page.mouse.down();
      for (let s = 1; s <= 8; s++) {
        await page.mouse.move(
          ib.x + ib.width / 2 + ((ed.x + 250 - ib.x) * s) / 8,
          ib.y + ib.height / 2 + ((ed.y + 150 - ib.y) * s) / 8,
          { steps: 3 }
        );
        await page.waitForTimeout(60);
      }
      await page.mouse.up();
      await page.waitForTimeout(1200);
      const after = await editorText();
      const beforeArr = before.split("\n");
      const added = after.split("\n").filter((l) => {
        const idx = beforeArr.indexOf(l);
        if (idx >= 0) { beforeArr.splice(idx, 1); return false; }
        return true;
      });
      console.log(`  [${i}] "${items[i]}" => ${JSON.stringify(added.join("\n"))}`);
    }
  }
  await browser.close();
})().catch((e) => { console.error("FAILED:", e.message); process.exit(1); });
