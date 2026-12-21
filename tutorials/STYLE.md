# Tutorial authoring style guide

Audience: a 10-year-old who knows block coding and is learning TypeScript.
Goal: teach, not transcribe. Every step must leave the kid understanding
what they just did and why — never "paste this chunk and trust me."

## The step formula

One step = ONE idea + ONE small action. Each step, in order:

1. **Goal** — what we're about to make happen, in plain words ("We want the
   game to notice when you press A.").
2. **Concept** — what the function/syntax IS and what it does. Bridge to
   blocks whenever possible ("this is the `on button A pressed` block,
   written out").
3. **Why** — the reasoning for using it here ("dice are just random
   numbers, so we ask for one").
4. **Action** — a toolbox drag when possible, tiny typing otherwise.
   Never more than ~5 new lines per step.
5. **Check** — what they should see in the editor or simulator right now.

Extra step types, used freely:
- **Experiment steps** ("change the 6 to a 20 — you just made a d20! Now
  change it back"). At least one per level.
- `#### ~ tutorialhint` as the LAST thing in a step → a lightbulb with the
  full current code, for when a kid gets lost. Use on every step that
  edits existing code, with a line like "Lost? The lightbulb shows the
  whole thing." The hint content is hidden until clicked.

## Toolbox-first

Prefer "drag from the toolbox" over "type this". Verified inserts (drags
drop at the release point — ALWAYS say "drop it on an empty line"):

| Category → card | Inserts |
|---|---|
| Game → `splash title` | `game.splash(null)` |
| Game → `run code on game update` | `game.onUpdate(function() {})` |
| Controller → `run code on button button event` | `controller.A.onEvent(ControllerButtonEvent.Pressed, function() {})` |
| Math → `randint` | `randint(0, 10)` |
| Variables → `let` | `let item: number` |
| Variables → `equals` | `item = 0` |
| Loops → `for` | `for (let i = 0; i < 5; i++) {}` |
| Logic → `if` / `if else` | `if (true) {}` / with else |
| Logic → `and` / `or` | `true && true` / `true || true` |
| Sprites → `sprite img of kind` | `let mySprite = sprites.create(img\`(blank 16x16)\`, SpriteKind.Player)` |
| Scene → `background image` | `scene.backgroundImage()` |
| Animation → `animate frames` | `animation.runImageAnimation(mySprite, [], 500, false)` |
| Animation → `stop animations` | `animation.stopAnimation(animation.AnimationTypes.All, mySprite)` |

After a drag, the follow-up is always "now fill in the holes": `null`,
`(0, 10)`, `item`, `true`, `mySprite`, `[]` are placeholders to edit, and
each edit is its own teaching beat (what goes here and why).

NOT in the toolbox (must be typed, with explanation the first time):
`function` declarations, `const`, arrays `[...]`, strings, and every
method call after a dot (`.printCenter`, `.fill`, `.clone`, `.setImage`,
`.setFlag`, `.push`, `.x`, `.y`, `.drawRect`). The first dot-call gets the
"the dot means: do this TO that thing" explanation.

## Explaining functions

The first time any function appears, say what each argument means, in
order, in kid words. Example: "`printCenter` wants four things, in order:
the words, how far DOWN the screen (bigger = lower), the color number,
and the font size." Repeat condensed reminders on later uses ("same four
things as before").

## Voice

Short sentences. Excited but never babyish. D&D flavor welcome. Questions
that make them predict ("what do you think happens if you press A twice?")
are better than statements. Never say "simply" or "just".

## File mechanics (do not break these)

- Steps are `##` headings; `@showdialog` intro + outro steps; metadata
  stays exactly: `### @explicitHints true` (no `@hideToolbox` — the
  toolbox is the point).
- Keep the ```` ```customts ```` (levels 3–5) and ```` ```template ````
  placeholder blocks and the `%NEXT_LEVEL_URL%` link in the outro.
- With `@explicitHints`, ALL step content shows inline; only
  `#### ~ tutorialhint` sections hide behind the lightbulb, and they must
  be the last thing in their step.
- The level's finished code must EXACTLY match the next level's template
  (`tutorials/templates/level<N+1>.ts`; level 5 ends at `game/main.ts`).
  Every line of that file must be accounted for by some step.
- Code fences: ```` ```typescript ```` for EVERY code block — including
  fragments, quoted lines, and deliberately-broken examples. NEVER use
  ```` ```typescript-ignore ````: the tutorial pane only styles
  `lang-typescript`/`lang-python` blocks as wrapped code cards; `-ignore`
  renders as bare unstyled `<pre>` text that overflows the sidebar with no
  scrollbar (verified in the live editor, Dec 2026). Tutorial snippets are
  never compiled by the runner, so broken examples are safe in plain
  `typescript` fences.
- Target length: 10–16 steps per level. A step with zero code is fine.
