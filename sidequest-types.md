# D&D Dice Roller — Side Quest: let, const & Types

### @explicitHints true

```template
// D&D Dice Roller
// Your code from Level 2 — keep going!

const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
    bg.printCenter("" + roll, 50, 7, image.font12)
    bg.printCenter("A roll again    B back", 100, 1, image.font5)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    rollDie()
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## A side quest appears! @showdialog

Psst. Back again, adventurer?

This is a **side quest** — no new game features today. Instead you get
to read the **secret rulebook** TypeScript keeps about every variable
in your game.

Here's the secret: the moment you create a variable, TypeScript writes
down a rule about it and never lets go. It has already decided things
about `selected`, `mode`, and `diceSides` that you never typed. Today
we catch it in the act.

Your Level 2 dice menu is loaded. Press ▶ and check it still works:
**◀ ▶** picks a die, **A** rolls, **B** goes back.

## Every box has a shape

No typing yet. Look near the top of your code:

```typescript-ignore
let selected = 0
```

You know this move: a variable is a labeled box, and `0` went into the
box. But something else happened, silently. The instant TypeScript saw
`0`, it wrote in its rulebook: *"`selected` holds NUMBERS. Forever."*

That's called **type inference**: TypeScript **guesses the type from
the first value** you put in. A **type** is the shape of what a box
may hold — numbers, strings, true/false...

Want to see the rulebook? **Hover your mouse over `mode`** — don't
click, hover and wait a second. A popup appears:

```typescript-ignore
let mode: string
```

TypeScript guessed `mode` holds **strings**, because `"select"` is a
string. Hover `selected` too: `let selected: number`. The rulebook was
there all along.

## Try to cheat the rulebook

What's a rulebook good for? Let's break a rule and find out.

Prediction first: `selected` is a number box. What do you think happens
if we shove a **string** into it?

Click on an empty line at the **very bottom** of your code, below the
last `showSelect()`, and type:

```typescript-ignore
selected = "seven"
```

**Red squiggle!** Hover it: TypeScript says a string is *not
assignable* to a number. In kid words: "seven" doesn't fit in a number
box.

Here's why that's a gift. The game never even ran — TypeScript caught
the bug **before** running. If it hadn't, the menu would have tried to
look up die number `"seven"` and drawn nonsense. Types are round holes
refusing square pegs.

Rule confirmed. Now **delete the whole `selected = "seven"` line** —
squiggle gone, lab clean. Lost? The lightbulb shows the whole thing.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
    bg.printCenter("" + roll, 50, 7, image.font12)
    bg.printCenter("A roll again    B back", 100, 1, image.font5)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    rollDie()
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## Telling instead of guessing

So far TypeScript guessed every type. You can also say it **out loud**
with a **type annotation**: a colon and a type name right after the
variable's name.

The empty space at the bottom of your file is now our **playground**.
On an empty line at the very bottom, type:

```typescript
let label: string = "d6"
```

Read it like a sentence: "let `label` — a **string** box — equal d6."
The `: string` part is the annotation. You told; TypeScript didn't
have to guess. Hover `label` and check — the popup matches what you
wrote.

(Nothing in the game uses `label`. It changes nothing on screen.
That's what makes it a playground.)

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
    bg.printCenter("" + roll, 50, 7, image.font12)
    bg.printCenter("A roll again    B back", 100, 1, image.font5)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    rollDie()
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()

let label: string = "d6"
```

## You've been reading annotations all along

No typing this step. Scroll up and look at this line:

```typescript-ignore
function showRoll(roll: number) {
```

See it? `roll: number` — the exact same colon-and-type. You wrote that
annotation back in Level 2, probably without knowing its name.

Here's why it's there: function **inputs can't be guessed**. A
parameter has no "first value" to peek at — `roll` could be handed
anything, by anyone, later. So parameters don't get inference. They
**always** announce their type.

And that annotation earns its keep: it's the rule that would turn
`showRoll("dragon")` into a red squiggle instead of a crashed game.

## Two more shapes for your collection

Playground time again. Below your `label` line, add these two:

```typescript
let ready: boolean = true
let topFace: number = 20
```

- `: number` — the shape of `selected`, of `roll`, of every die face.
- `: boolean` — the strangest type in the book: exactly **two**
  possible values, `true` or `false`. No third option, ever. Booleans
  secretly run every `if` in your game — and they're the star of the
  **Truth and Lies** side quest next door on the map.

Hover `ready` and `topFace`. The popups tell no lies.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
    bg.printCenter("" + roll, 50, 7, image.font12)
    bg.printCenter("A roll again    B back", 100, 1, image.font5)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    rollDie()
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()

let label: string = "d6"
let ready: boolean = true
let topFace: number = 20
```

## Sweep the playground

Side-quest rule: we leave the game **exactly** how we found it.

Delete all three playground lines — `label`, `ready`, and `topFace`.
The rulebook knowledge stays in your head; the code goes back to
normal.

Press ▶ and check the menu still works. Clean lab — because the next
experiment is the strangest one in this whole quest.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
    bg.printCenter("" + roll, 50, 7, image.font12)
    bg.printCenter("A roll again    B back", 100, 1, image.font5)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    rollDie()
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## const, round one: the glued label

`let` has a sibling you've been using since Level 2. Top line of your
code:

```typescript-ignore
const diceSides = [4, 6, 8, 10, 12, 20]
```

`const` is short for **constant**, and here's its deal: the label
`diceSides` is **glued** to that box. You can never point the label at
a different box.

Prediction time: what happens if we try to hand `diceSides` a whole
new array?

On an empty line at the very bottom, type:

```typescript-ignore
diceSides = [1, 2, 3]
```

**Red squiggle** — hover it: *cannot assign, it's a constant.* You
attempted **reassignment**: swapping out the box the label points at.
With `const`, that's forbidden. Forever.

Delete the line. (Imagine if it had worked — your d20 gone, replaced
by a sad three-sided pebble.)

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
    bg.printCenter("" + roll, 50, 7, image.font12)
    bg.printCenter("A roll again    B back", 100, 1, image.font5)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    rollDie()
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## const, round two: the mind-bender

If `const` locked the array... lock in a prediction: will **this** be
an error too?

On an empty line at the very bottom, type:

```typescript
diceSides.push(100)
```

`.push` is "do this TO `diceSides`": shove one more value onto the
**end** of the array.

Now look at the line. **No squiggle. None.** TypeScript is fine with
it.

Don't trust it — run it. Press ▶ and scroll **right**, past the
d20...

**d100?!** A mystery seventh die appeared in your menu. `const` let
you change the array. Was the rulebook lying this whole time?

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
    bg.printCenter("" + roll, 50, 7, image.font12)
    bg.printCenter("A roll again    B back", 100, 1, image.font5)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    rollDie()
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()

diceSides.push(100)
```

## Boxes vs. labels

The rulebook wasn't lying — we were reading the wrong rule. Here's the
whole secret in one picture:

`const` glues the **label** to the **box**. It does NOT lock what's
**inside** the box.

- **Reassignment** = swapping in a different box.
  `diceSides = [1, 2, 3]` → forbidden by `const`.
- **Mutation** = rearranging the stuff *inside* the box.
  `diceSides.push(100)` → allowed, even on `const`.

Think of a treasure chest nailed to the dungeon floor. Nobody can swap
the chest — but anyone can toss loot into it.

Now **delete the `diceSides.push(100)` line**. That d100 wasn't
earned — the **real** percentile die arrives in Level 5, rolled with
proper tens-and-ones dice. Press ▶ and scroll right to confirm: six
dice again, ending at d20.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
    bg.printCenter("" + roll, 50, 7, image.font12)
    bg.printCenter("A roll again    B back", 100, 1, image.font5)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    rollDie()
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## Why the game chose what it chose

No typing — a detective step. Look at the top of your code and ask:
*why `const` here, but `let` there?*

```typescript-ignore
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"
```

- `diceSides` is `const` because the game **never swaps** that list
  for a different one. The dice set is the dice set. (Mutation stays
  possible — handy in Level 5.)
- `selected` is `let` because every ◀ or ▶ press pours a **new
  number** into the box. That's reassignment — `const` would squiggle
  on your very first press.
- `mode` is `let` because A and B keep swapping `"select"` and
  `"roll"` in and out.

That's the coders' rule of thumb: **start with `const`, and switch to
`let` only when a value truly needs reassigning.** It's a message to
whoever reads your code: *this label will never point anywhere else.*

## Experiment: consult the hover oracle

Final challenge — test your type-sense on the whole program. For each
of these, **say your prediction out loud**, then hover to check it
against the rulebook:

1. `roll` inside `rollDie` — what shape comes out of `randint`?
2. `bg` inside `showSelect` — not a number, not a string... what shape
   is a drawing surface?
3. The big one: `diceSides` itself. It holds numbers, but it's a
   *list* of them...

Oracle's answers: `roll` is a `number`. `bg` is an `Image` — types
aren't only number, string, and boolean; whole game-things have types
too. And `diceSides` is a `number[]` — say it "array of numbers." The
square brackets mean *a list of*.

One hover, and you can read the secret rulebook of any program ever
written. No code changed this step — the oracle only answers
questions.

## Quest complete! @showdialog

You've read the whole rulebook. What it says:

- **Type inference** — TypeScript guesses a variable's type from its
  **first value**, writes it down, and enforces it forever.
- **Annotations** — `: number`, `: string`, `: boolean` say the type
  out loud. Function inputs always use them, because there's no first
  value to guess from.
- **`let`** — the label may point at new boxes. Reassignment allowed.
- **`const`** — the label is glued to its box. No reassignment — but
  the **inside** of the box can still change. `push` on a `const`
  array works!

And the hover trick works in every TypeScript editor on Earth, not
only this one.

Your dice roller is byte-for-byte how we found it — zero lines
changed, one rulebook stolen. **Side quest complete!** Head back to
the map to continue the main story.
