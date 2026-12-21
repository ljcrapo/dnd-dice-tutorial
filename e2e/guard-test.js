const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  for (const [name, id] of [["broken", "_DyfTpzcYL7w2"], ["fixed", "_Fa2dMTfFVJ3w"]]) {
    const p = await b.newPage({ viewport: { width: 700, height: 700 } });
    await p.goto(`https://arcade.makecode.com/---run?id=${id}`, { timeout: 60000 });
    await p.waitForTimeout(12000);
    await p.mouse.click(350, 250); // focus the sim
    await p.waitForTimeout(500);
    if (name === "layout") {}
    for (let i = 0; i < 6; i++) { await p.keyboard.down("Space"); await p.waitForTimeout(40); await p.keyboard.up("Space"); await p.waitForTimeout(60); }
    await p.waitForTimeout(4000);
    await p.screenshot({ path: `guard-${name}.png` });
    await p.close();
  }
  await b.close();
  console.log("done");
})();
