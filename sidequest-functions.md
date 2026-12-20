# D&D Dice Roller — Side Quest: Functions, Five Ways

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

## Side quest: the secret lives of functions @showdialog

This is a **side quest** — no new game features today. Instead, we're
going to crack open something you've been using the whole time:
**functions**.

Your Level 2 dice menu is loaded and working. Hidden inside it, you've
already used **three** different kinds of functions without knowing it.
By the end of this quest you'll know all **five ways** to write one —
and when you'd pick each.

Ready? Open your spellbook. I mean your code.

## Your function inventory

No typing this step — we're taking inventory, like checking your pack
before a dungeon.

Scroll through your code and find these three:

- `function showSelect() { ... }` — a function that takes **nothing**.
  Empty parentheses: no inputs needed. You call it, it draws the menu.
- `function showRoll(roll: number) { ... }` — a function that takes
  **one input**. The `: number` tag after `roll` tells TypeScript the
  input must be a number.
- Inside every button event: `function () {` — wait. Look closely.
  That function has **no name at all**.

A function with no name? How do you even call it? Keep that mystery in
your pocket — we'll solve it before the quest is done.

## Teach rollDie to hand back the answer

Look at `rollDie`. It does **two** jobs: it rolls the die, AND it shows
the result. Busy little function.

There's a third kind of block you know from block coding: not the hat
block, not the flat stacking block, but the **rounded one with the
puzzle-piece edge** — like `pick random` — that plugs *into* a slot and
hands a value **out**. Functions can do that too, with `return`.

Rewrite `rollDie` so it reads:

```typescript
function rollDie(): number {
    return randint(1, diceSides[selected])
}
```

Two new pieces to decode:

- `: number` **after the parentheses** is a promise: "this function
  hands back a number." Same tag as on `showRoll`'s input — but here it
  describes the **output**.
- `return` means "hand this back, and stop."

Before you press ▶, predict: what will pressing **A** do now?

...Press ▶ and try it. **Nothing visible!** `rollDie` rolls the die and
hands back the number — but nobody takes it. The answer goes straight
in the trash, and nothing calls `showRoll` anymore. We broke the game
on purpose. Next step fixes it.

Lost? The lightbulb shows the whole thing.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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

## Snap the pieces back together

Time to catch the number `rollDie` hands back — and hand it straight to
`showRoll`, which already knows how to show numbers.

In the **A button event**, change the `rollDie()` line so the event
reads:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mode = "roll"
    showRoll(rollDie())
})
```

Read `showRoll(rollDie())` **inside-out**, like nested blocks:
innermost first. `rollDie()` runs and hands back a number. That number
drops straight into `showRoll`'s slot. A function snapping into a
function, like a rounded block clicking into another block's hole.

Press ▶ and press **A**. The roll is back on screen. Fixed!

Lost? The lightbulb shows the whole thing.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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
    showRoll(rollDie())
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## Why bother splitting the jobs?

Zero typing this step. Think about what you changed.

Before: `rollDie` rolled **and** showed. After: `rollDie` knows **how
to roll**, `showRoll` knows **how to show**, and the A button decides
to connect them. One job each.

Why is that better? Because a one-job function can be **reused
anywhere**. Want to roll a die without showing it? Roll two dice and
add them? Roll quietly for a trap check behind the screen? `rollDie`
is ready for all of it now.

Foreshadowing from the quest-giver: in **Level 5**, `rollDie` gets a
sibling function, and this exact split is what makes it painless. You
just did future-you a favor.

## Experiment: the loaded die

Every rogue needs to know how loaded dice work — so they can spot them.

Prediction first: in `rollDie`, if you change the `return` line to
`return 20`, what will `showRoll(rollDie())` put on screen?

Try it. Change the line to:

```typescript-ignore
    return 20
```

Press ▶ and roll a bunch of times. Twenty. Twenty. Twenty. A natural
20 every single roll — the most suspicious die in the tavern. Whatever
a function `return`s is what pops out where it was called.

Now change it **back**:

```typescript-ignore
    return randint(1, diceSides[selected])
```

Lost? The lightbulb shows the whole (honest) version.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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
    showRoll(rollDie())
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## A function is a value

Here's the twist that unlocks the rest of the quest: a function is a
**value** — the same kind of thing as a number or a string. And
anything that's a value can be stored in a box.

You've stored numbers: `let selected = 0`. Watch this. On a new line at
the **very bottom** of your file, below `showSelect()`, type:

```typescript
const double = function (x: number) {
    return x * 2
}
```

Read it like a `let` line: "let `double` be... this whole function."
No name after the word `function` — the **const box** is its name.
Coders call this a **function expression**. It's way four of five.

(`const` is like `let`, but the box is glued shut — you can't pour in
a different value later. Good for things that never change.)

Nothing happens on screen yet — we built the machine but haven't
pulled the lever. Next step: prove it works.

Lost? The lightbulb shows the whole thing.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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
    showRoll(rollDie())
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()

const double = function (x: number) {
    return x * 2
}
```

## Prove it: splash the answer

A function in a const box gets called exactly like any other function:
box name, parentheses, inputs. `double(7)` should hand back 14.

Let's test. On a new line **right under** your `double` function, type:

```typescript
game.splash("" + double(7))
```

The `"" +` is the glue trick from Level 1: gluing a number onto an
empty string turns it into words that `splash` can show.

This line isn't inside any event, so it runs **once, at startup**.
Press ▶. A box should splash up saying... what's your prediction?

**14.** Your const-box function works.

Lost? The lightbulb shows the whole thing.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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
    showRoll(rollDie())
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()

const double = function (x: number) {
    return x * 2
}
game.splash("" + double(7))
```

## Delete the test splash

Test passed, so the test comes out — a dice roller shouldn't greet you
with a mysterious 14 every launch.

**Delete the whole `game.splash("" + double(7))` line.**

Keep the `double` function itself, though. It's about to get a
makeover.

Lost? The lightbulb shows the whole thing.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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
    showRoll(rollDie())
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()

const double = function (x: number) {
    return x * 2
}
```

## The arrow makeover

Way five of five: the **arrow function**. It's the same spell in a
skinny suit.

Replace your whole three-line `double` function with this **one** line:

```typescript
const double = (x: number) => x * 2
```

The `=>` arrow reads as "**turns into**": x turns into x times 2.
Look at everything that vanished:

- No `function` word — the arrow says it for you.
- No braces, no `return` — when the body is **one line**, the answer
  is the line itself.

Press ▶. No red squiggles, game runs fine. Same function, one-third
the ink. Coders love arrows for short functions exactly because of
this.

Lost? The lightbulb shows the whole thing.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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
    showRoll(rollDie())
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()

const double = (x: number) => x * 2
```

## Arrows with braces

No typing this step — a quick field guide before the big reveal.

The skinny one-line arrow only works when the whole body is a single
answer. The moment you need **more than one line**, the braces and
`return` come back:

```typescript-ignore
// skinny suit: one line, the line IS the answer
const double = (x: number) => x * 2

// roomy suit: braces + return, with space for more lines
const double = (x: number): number => {
    return x * 2
}
```

Same meaning, both compile, both are real arrow functions. You can
even write the return-type promise `: number` before the arrow, like
on `rollDie`. The rule of thumb: one-liner, skinny; anything bigger,
braces and `return`.

## Mystery solved: the nameless function

Remember the mystery from your inventory? Every button event holds a
`function () {` with **no name**. Now you have the clue that cracks it:
a function is a **value**.

`onEvent` is a function with two input slots: which event, and **what
function to run**. Your nameless function isn't stored in a box — it's
handed straight into that second slot, on the spot. It never needed a
name, the same way the `7` in `double(7)` never needed one. Coders
call it an **anonymous function**.

And if a function value fits in that slot... an **arrow** fits too.
In the **B button event only**, change `function () {` so the event
starts:

```typescript-ignore
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
```

The `})` at the end stays exactly as it was. Press ▶, roll, press B —
the menu comes back like always. Nothing changed but style.

Leave the A, left, and right events as `function () {` on purpose.
Both spellings mean the same thing, and real code mixes them all the
time — now you can read both.

Lost? The lightbulb shows the whole thing.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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
    showRoll(rollDie())
})

controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()

const double = (x: number) => x * 2
```

## Pack up the playground

`double` was our training dummy — it taught us function expressions
and arrows, but the dice roller never calls it. A good adventurer
leaves no trace.

**Delete the whole `const double = (x: number) => x * 2` line** (and
the blank line above it, if one is left over), so `showSelect()` is
the last line of the file again.

Press ▶ one more time. Pick a die, roll it, press B. Everything works
— and your file is clean.

Lost? The lightbulb shows the whole thing.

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

function rollDie(): number {
    return randint(1, diceSides[selected])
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
    showRoll(rollDie())
})

controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## Quest complete! @showdialog

Five ways to write a function — and you've now used every one:

```typescript-ignore
function showSelect() { ... }              // 1. named declaration
function showRoll(roll: number) { ... }    // 2. ...with a parameter
function rollDie(): number { return ... }  // 3. ...with a return value
const double = function (x: number) { ... } // 4. function expression
const double = (x: number) => x * 2        // 5. arrow function
```

And the mystery is solved: those `function () { }` chunks inside your
button events were **anonymous functions** all along — function values
handed straight into `onEvent`, no name required. Your B button now
does it arrow-style.

The real treasure: `rollDie` now **returns** its roll instead of
showing it. One job per function. When `rollDie` gets a sibling in
Level 5, you'll be glad you split them.

Quest complete — head back to the map and pick your next level.
