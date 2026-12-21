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

- Controls: left/right scroll the carousel, A rolls (and enters roll mode),
  B returns to selection. No sound/roll-history polish yet — possible future
  additions.
- Structure: **five separate tutorials** (`tutorials/src/level{1..5}.md`),
  one per level, each with a ```` ```template ```` of the previous level's
  finished code and a "Start Level N+1" link in its closing dialog.
  `### @activities true` was tried first and abandoned: verified in pxt
  source (Dec 2026) that the modern tutorial UI never displays activities —
  `tutorialActivityInfo` is only consumed by the legacy layout
  (`?tutorialview=old`); in today's Arcade an activities tutorial renders as
  one flat step sequence. The docs overstate the feature.

## Current state (Dec 2026)

Game and tutorial are both built; see PLAN.md for the stage checklist and
git history (one commit per stage, each a tutorial activity's end state).

- `main.ts` — the finished game (all 5 stages).
- `tools/gen-art.js` → `art.ts` — generated 32x32 die faces + 6 rotated
  tumble frames each (d4 tri/orange, d6 square/red, d8 diamond/yellow,
  d10 kite/green, d12 pentagon/light-blue, d20 hexagon/purple, d10tens
  kite/pink). Names and roll numbers are printed on face clones at runtime,
  so the art has no baked-in text.
- `tutorials/src/level{1..5}.md` — the editable tutorials (```typescript
  snippets; placeholders `//TEMPLATE_GOES_HERE`, `//ART_GOES_HERE` in
  levels 3-5, `%NEXT_LEVEL_URL%` in levels 1-4). **Edit these, never the
  files in `tutorials/built/`.**
- All levels set `### @explicitHints true`: without it, everything after a
  step's first code fence is hidden behind the lightbulb hint; with it, code
  fences render inline in the step pane (syntax-highlighted) and steps
  without a `#### ~ tutorialhint` section get no lightbulb. Verified in pxt
  source: the `tutorialExplicitHints` theme flag only coerces the value,
  never gates it, so it works on Arcade despite the docs.
- The toolbox is deliberately SHOWN (no `@hideToolbox`): in text tutorials
  the Monaco editor gets a block-style toolbox filtered to the tutorial's
  APIs, and dragging/clicking entries inserts TypeScript at the cursor — a
  bridge for blocks kids (verified headless, Dec 2026). Step-pane text/code
  is not selectable (pxt hardcodes a `no-select` class); that's upstream
  behavior, not ours.
- `tutorials/templates/level{2..5}.ts` — starter code per level = the
  previous stage's finished `main.ts` (originally extracted from the stage
  commits). If the game code changes, update these to match.
- `tools/build-tutorial.js [N]` splices templates + art + next-level URLs
  (from `tools/share-urls.json`) into `tutorials/built/levelN.md`.
- `README.md` is a plain human readme with the level links.
- Side quests (optional syntax deep-dives on the map): `tutorials/src/
  sidequest-strings.md` (off level 1) and `sidequest-functions.md` (off
  level 2). Same build pipeline; template-only splice, no next-link.
- Dice art is now REAL PROJECT ASSETS (user-editable in the Asset
  Editor): `tools/gen-assets.js` converts game/art.ts into
  game/images.g.jres + images.g.ts (byte-exact pxt formats — note the
  quirks: f4 images are column-major base64-of-raw; animations are
  ROW-major and base64-of-a-HEX-STRING with interval/w/h/count LE16
  header) plus tools/assets.json, which build-tutorial.js splices into
  each ```assetjson block. Code refs use assets.image`d4` /
  assets.animation`d4 spin` (displayName lookup, case-sensitive).
  Spins are 4 frames (6 blew the 128 KB limit; level5 sits at ~126 KB
  — watch the build output when hints grow). The editor regenerates
  images.g.ts from the jres, but mkc does NOT — keep both in game/.
  Art change pipeline: gen-art.js -> gen-assets.js -> build-tutorial.js
  -> republish. The old dnd-dice-art extension repo stays up ONLY for
  previously published shares; new content must not reference it.
  The Assets TAB is NOT reachable during a tutorial (header toggle is
  unconditionally replaced; @preferredEditor asset would pin the whole
  tutorial in the asset editor with no way back). BUT Monaco field
  editors stay active mid-tutorial: a paint glyph appears in the margin
  next to lines with asset references; clicking it opens the full
  sprite editor (with My Assets tab), and edits change the real asset.
  Verified headless Dec 2026. Levels 3-4 teach this.
## Publishing (verified against pxt source, Dec 2026)

- The repo is public at https://github.com/ljcrapo/dnd-dice-tutorial
  (gh CLI authed as ljcrapo). Primary entry point is the skillmap:
  https://arcade.makecode.com/--skillmap#github:ljcrapo/dnd-dice-tutorial/skillmap
  Skillmap source: `tutorials/src/skillmap.md` (%REPO% filled by
  build-tutorial.js); node preview art from `tools/gen-map-art.js`;
  certificate from `tools/gen-certificate.js`. skillmap.md and the level
  md files MUST stay in root pxt.json "files" for the GitHub fetch.
- GitHub serving: no release tags exist, so the default-branch HEAD is
  served — plain `git push` updates content (webapp caches ~1h; test in
  incognito). NEVER create a semver tag casually: once one exists, the
  latest tag always wins over HEAD and every update needs a new tag.
- Skillmap code carryover is on by default and works because every level
  has a ```template block; carried code wins over the template.
- E2E checks: `cd e2e && node verify.js` (five share tutorials),
  `node skillmap.js` (map renders, all six nodes selectable).

- Publish: `node tools/share.js <level>` pushes `tutorials/built/levelN.md`
  as an anonymous MakeCode share and records the tutorial URL in
  `tools/share-urls.json`. Shares are immutable — re-publish after any
  change. Because level N links to level N+1, publish in REVERSE order,
  rebuilding before each publish:
  `for N in 5 4 3 2 1; do node tools/build-tutorial.js $N && node tools/share.js $N; done`
  Current live URLs (Dec 19 2026): see `tools/share-urls.json` and README.md.
- The shared-project tutorial route merges only the share's `pxt.json`
  dependencies into the learner's project and ignores all code files, so the
  README's embedded `customts` art is the sole art source. No collisions.
- Do NOT publish this repo via `#tutorial:https://github.com/...` as-is:
  pxt source (`webapp/src/app.tsx` `resolveMarkdown`) adds the WHOLE repo as
  a dependency if `pxt.json` "files" lists any `.ts` file — `main.ts` would
  compile and RUN inside the learner's project, and the repo's `art.ts`
  would duplicate the customts `diceArt` (customts lands in the learner
  project as `tutorial.custom.ts`). To publish via GitHub later: move the
  dev game (`main.ts`, `art.ts`, `mkc.json`) into a subfolder with its own
  pxt.json and leave root `pxt.json` files = ["README.md"] only.
- A tagless repo works for `#tutorial:` (falls back to default-branch HEAD),
  but once any semver tag exists, the latest tag always wins over HEAD —
  after a first release, every update needs a new release. The webapp also
  caches tutorial fetches for 1 hour; shares are immutable so each
  `share.js` run sidesteps caching entirely.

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
- Button events QUEUE while their handler is busy: `pause()` inside an
  onEvent handler means mashed presses replay after it wakes, so a boolean
  guard like `if (!rolling)` appears to do nothing (verified empirically in
  the sim: 6 mashed presses = 6 rolls). Never block in a button handler —
  wrap slow work in `control.runInParallel(function () { ... })` so the
  handler returns instantly and the guard is checked at true press time.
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
