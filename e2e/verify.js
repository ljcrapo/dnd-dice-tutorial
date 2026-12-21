// End-to-end verification of the five published tutorial levels.
// For each level: loads the tutorial, checks the welcome dialog, step count,
// inline code in the step pane, the text editor + template, absence of
// compile-error squiggles, then walks to the final step and checks the
// "Start Level N+1" link (or the finale text on level 5).
// Run: node verify.js [level]   (default: all)
"use strict";
const { chromium } = require("playwright");
const urls = require("../tools/share-urls.json");

// template markers must be near the top of the file: Monaco only renders
// the visible lines, so deep-in-file text is absent from the DOM
const EXPECT = {
  1: { steps: 14, dialog: "Welcome, adventurer!", code: "game.splash(", template: "Your code goes here" },
  2: { steps: 18, dialog: "The quest", code: "const diceSides = [4, 6, 8, 10, 12, 20]", template: "Your code from Level 1" },
  3: { steps: 18, dialog: "Art time", code: "assets.image", template: "Your code from Level 2" },
  4: { steps: 19, dialog: "Lights, camera", code: "diceSpins", template: "Your code from Level 3" },
  5: { steps: 17, dialog: "The legendary d%", code: "100", template: "Your code from Level 4" },
};

let failures = 0;
const check = (level, name, ok, detail) => {
  console.log(`  ${ok ? "PASS" : "FAIL"}  L${level} ${name}${ok ? "" : " — " + detail}`);
  if (!ok) failures++;
};

async function verifyLevel(browser, n) {
  const exp = EXPECT[n];
  const url = urls[`level${n}`];
  console.log(`\nLevel ${n}: ${url}`);
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForSelector(".tutorial-step-content", { timeout: 90000 });
    await page.waitForTimeout(8000);

    const body = await page.evaluate(() => document.body.innerText);

    // welcome dialog (step 1 is @showdialog, auto-advances underneath)
    const modalText = await page.evaluate(
      () => Array.from(document.querySelectorAll(".ui.modal")).map((e) => e.innerText).join("\n")
    );
    check(n, "welcome dialog", modalText.includes(exp.dialog), `modal text: ${modalText.slice(0, 80)}`);

    const counter = body.match(/Step (\d+) of (\d+)/);
    check(n, `step count ${exp.steps}`, counter && Number(counter[2]) === exp.steps, `saw: ${counter && counter[0]}`);

    // dismiss the dialog
    await page.getByRole("button", { name: "Ok" }).first().click().catch(() => {});
    await page.waitForTimeout(1500);

    // inline code in the step pane (the @explicitHints behavior)
    const inlineCode = await page.evaluate(
      () => Array.from(document.querySelectorAll(".tutorial-step-content code")).map((e) => e.innerText).join("\n")
    );
    check(n, "code inline in step", inlineCode.includes(exp.code), `step code: ${inlineCode.slice(0, 120)}`);

    // text editor with the level's template loaded
    const hasMonaco = await page.evaluate(() => !!document.querySelector(".monaco-editor"));
    check(n, "text editor active", hasMonaco, "no .monaco-editor found");
    // Monaco renders spaces as NBSP — normalize before matching
    const editorText = await page.evaluate(
      () => ((document.querySelector(".monaco-editor .view-lines") || {}).innerText || "").replace(/ /g, " ")
    );
    check(n, "template loaded", editorText.includes(exp.template), `editor shows: ${editorText.slice(0, 100)}`);

    // compile errors (red squiggles) — would catch a broken customts/template
    await page.waitForTimeout(8000);
    const squiggles = await page.evaluate(() => document.querySelectorAll(".squiggly-error").length);
    check(n, "no error squiggles", squiggles === 0, `${squiggles} squiggles`);

    // walk to the final step
    for (let i = 2; i < exp.steps; i++) {
      await page.locator('[aria-label="Go to the next step of the tutorial."]').click({ timeout: 10000 });
      await page.waitForTimeout(1200);
    }
    const finale = await page.evaluate(() => {
      const modal = Array.from(document.querySelectorAll(".ui.modal")).map((e) => e.innerText).join("\n");
      const link = document.querySelector('.ui.modal a[href*="#tutorial"]');
      return { modal, href: link && link.getAttribute("href") };
    });
    if (n < 5) {
      check(n, "next-level link", finale.href === urls[`level${n + 1}`],
        `href: ${finale.href} expected: ${urls[`level${n + 1}`]}`);
    } else {
      check(n, "finale dialog", finale.modal.includes("Your roller is complete"), `modal: ${finale.modal.slice(0, 80)}`);
    }
    await page.screenshot({ path: `level${n}-final.png` });
  } catch (e) {
    check(n, "level run", false, e.message.slice(0, 200));
    await page.screenshot({ path: `level${n}-error.png` }).catch(() => {});
  } finally {
    await page.close();
  }
}

(async () => {
  const levels = process.argv[2] ? [Number(process.argv[2])] : [1, 2, 3, 4, 5];
  const browser = await chromium.launch();
  // levels run in parallel (one page each); output is labeled L<n> per check
  await Promise.all(levels.map((n) => verifyLevel(browser, n)));
  await browser.close();
  console.log(failures ? `\n${failures} FAILURE(S)` : "\nALL CHECKS PASSED");
  process.exit(failures ? 1 : 0);
})();
