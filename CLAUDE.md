# dnd-dice-tutorial

A MakeCode Arcade tutorial. The finished project the tutorial builds up to is a
D&D dice rolling simulation.

## Decided

- Audience: a 10-year-old who is experienced with block coding and wants to
  learn TypeScript. So this is a **text tutorial**: every hint snippet uses
  ```` ```typescript ```` fences (never ` ```blocks `), and concepts should be
  taught by bridging from blocks ("this is the typed version of the `on button
  A pressed` block").
- The final program has two modes: a **dice selection mode** (pick which die
  to roll) and a **roll mode** (roll the selected die).
- The dice set includes a **percentile (d%) roll implemented as two d10s
  rolled together, like real dice**: a tens die (00–90) plus a ones die (0–9),
  displayed as both dice and their sum; 00 + 0 counts as 100.
- The UI is **image based, not text based**: dice selection scrolls sideways
  through dice **sprites**, and rolling plays **sprite-sheet animations** of
  the dice tumbling. Consequences: we must author pixel art (a sprite per die
  type plus roll-animation frames); the tutorial ships this art pre-made via
  ```` ```assetjson ```` (or an asset-pack repo if it busts the 128 KB file
  limit) so the learner writes TypeScript against ready assets; rolling uses
  frame arrays (e.g. `animation.runImageAnimation`).

- The tutorial is broken into **bite-sized activities, each ending with the
  next usable version of the program**:
  1. Roll a single d6 — numbers only, no sprites or animations.
  2. Selection menu: pick any die (d4–d20) and roll it.
  3. Add dice sprites (image-based selection carousel).
  4. Add roll animations (sprite sheets).
  5. Add the d% percentile roll (two d10s) last — including its sprite and
     animation work, since it lands after those activities.

Not yet decided (ask the user): the controls (proposed: left/right select,
A confirms/rolls, B back), extra polish (sound, roll history), and
activities-in-one-file (`### @activities true`) vs skillmap for the
activity structure.

## Project setup

- Local MakeCode Arcade (pxt) project in static TypeScript; entry point `main.ts`.
- Target hardware: ElecFreaks micro:bit Arcade Pro (EF08438) with a micro:bit V2.
  The hardware variant `n3` is pinned in `mkc.json` (passing `--hw n3` on the
  command line crashes the CLI).
- `./flash.sh` builds with `npx -y makecode build` and copies the hex to the
  MICROBIT drive through PowerShell (WSL). `./flash.sh --build` only builds.
- `./serial.sh [seconds]` prints the device's serial output. It shows nothing
  unless the project adds the `serial` dependency to `pxt.json` and, in code,
  `namespace userconfig { export const PIN_TX = DAL.P0_6; export const PIN_RX = DAL.P1_8 }`
  plus `serial.attachToConsole()`.
- `Math.idiv` is not in the editor's type definitions; use `Math.floor(a / b)`.
- A working example of this setup is in `/home/lando/code/test-arcade`.

## MakeCode tutorial authoring reference

Researched Dec 2026 from makecode.com/writing-docs (tutorials, user-tutorials,
skillmaps subpages), the parser source `pxt/pxtlib/tutorial.ts`, and
github.com/microsoft/pxt-tutorial-sample.

### File structure

- A tutorial is ONE markdown file, ≤128 KB. For user tutorials it lives in the
  project repo: `README.md` (default) or sibling `name.md` — every `.md` must be
  listed in `pxt.json` `files`.
- Line 1: `# Title`. Each `## heading` is a step. Heading text is arbitrary and
  mostly not shown; `## {Hidden title}` (whole title in braces) hides it.
- Within a step: text before the first code block/image = the on-screen caption
  (keep short; overflow gets a "More" button). Everything after = the hint
  dialog. Blocks in the hint define that step's restricted toolbox.
- Step modifiers appended to the heading: `@showdialog` (modal, auto-advance;
  intro steps), `@showhint` (content as overlay), `@simFullscreen`,
  `@tutorialCompleted`, `@resetDiff`. (`@fullscreen`/`@unplugged` are
  deprecated aliases of showhint/showdialog.)
- The tutorial runner IGNORES the project's `main.ts`; it only takes the
  markdown, `pxt.json` dependencies, and any custom-block `.ts` files (which
  are auto-added as a dependency). So our local `main.ts` is the dev workspace
  for the finished program, not tutorial content.

### Metadata annotations (`### @key value`, at top of file)

- `@activities true` — two-level mode: `##` = activity, `###` = step.
- `@explicitHints true` — hints come only from `#### ~ tutorialhint` sections.
- `@preferredEditor asset` — open Asset Editor first (only documented value;
  `js`/`blocks` values are NOT confirmed — editor language is instead inferred
  from snippet tags).
- `@unifiedToolbox true` (one flyout; replaces deprecated `@flyoutOnly`),
  `@hideToolbox true` (for text tutorials), `@hideIteration true`,
  `@diffs true` (highlight step-to-step code diffs), `@hideDone true`,
  `@hideReplaceMyCode true`.

### Fenced code block tags

- ```` ```blocks ```` — TS rendered as blocks; the step hint; defines toolbox.
- ```` ```typescript ```` (`ts`/`js`/`javascript`) — text hint snippet. Using
  these instead of `blocks` is what makes a TypeScript (text) tutorial; the
  editor is inferred from the tag family, and mixing families logs "tutorial
  ambiguous". ```` ```python ```` / ```` ```spy ```` (TS auto-converted to
  Python/JS) for Python.
- ```` ```template ```` — starter workspace code, max 1 per tutorial; `//`
  alone = blank. Language variants: ```` ```ts-template ````,
  ```` ```python-template ````, etc.
- ```` ```ghost ```` — extra toolbox blocks not shown in the hint.
- ```` ```customts ```` — hidden helper TS loaded into the project (wrap in a
  namespace).
- ```` ```package ```` — dependencies, one per line:
  `name=github:user/repo#v1.2.3` (pin versions) or built-in name;
  `name=remove` drops a default dep.
- ```` ```assetjson ```` — embed images/tilemaps/animations (preferred over
  legacy ```` ```jres ````). Generate via editor URL `?savetemplate=1`, save,
  paste contents. Big assets → separate asset-pack repo (`"assetPack": true`
  in its pxt.json, identifier-named assets) pulled in via `package`.
- ```` ```blockconfig.global/.local ```` — override toolbox block default args.
- ```` ```validation.global/.local ```` — code validation (works in Arcade).
  Only validator: `# BlocksExistValidator` — checks blocks tagged
  `//@validate-exists` or `//@highlight` in the hint exist in user code (types
  only, not params). Options `* markers:`, `* Enabled: false`.
- `-ignore` suffix (e.g. `typescript-ignore`) exempts pseudocode from compile
  checks.

### In-snippet directives & step content extras

- `// @highlight` (next line), `// @validate-exists`, `// @hide` (omit from
  hint), `// @collapsed`.
- Collapsible hint inside a step: `~hint ... hint~`.
- Icon bullets: `- :game: press A` (`:name:` = toolbox category or Semantic UI
  icon).
- Inline block buttons: `||category:block text||`;
  `||variables(sprites):...||` recolors; `(noclick)` disables click.
- Custom Arcade kinds (e.g. `SpriteKind.create()`) in tutorial code need
  `//% isKind` on the declaration or they break.
- Project state persists across steps; there is no reset annotation.

### Testing & publishing

- Fastest iteration: https://makecode.com/tutorial-tool — pick Arcade, paste
  markdown, Run previews live. Also: in the editor, Explorer → the `.md` file →
  lab/flask icon opens it as a tutorial.
- Run from GitHub: `https://arcade.makecode.com/#tutorial:https://github.com/user/repo`
  (README.md) or `.../repo/filename` (loads `filename.md`). Shared project:
  `#tutorial:https://makecode.com/_shareId`. Also `#example:` and `#recipe:`
  (recipe overlays the user's existing project).
- Caching is aggressive: test in incognito; for GitHub-hosted tutorials, push
  a RELEASE via the MakeCode GitHub integration (plain commits don't bust the
  cloud cache).
- `?lockedEditor=1` disables Home/Exit (classroom mode). Localization:
  `_locales/<isocode>/<file>.md`.
- Skillmaps (sequence of tutorials with progression, Arcade-only): one md file,
  opened via `https://arcade.makecode.com/--skillmap#github:user/repo/file`.
- Tutorials cannot pin a hardware variant; learners pick hardware in the
  editor's Download dialog (micro:bit V2 + shield = our `n3`). The simulator is
  the standard Arcade sim regardless.
