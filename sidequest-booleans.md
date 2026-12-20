# D&D Dice Roller — Side Quest: Truth and Lies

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

Psst. Adventurer. Over here.

This is a **side quest** — no new game features today. Instead: secret
knowledge about the strangest type in TypeScript. Numbers have endless
values. Strings have endless values. This type has exactly **TWO**.

It's called a **boolean**, and one of them is hiding inside every `if`
you've ever written — a little logic machine that answers one question:
*true, or false?*

Your Level 2 dice menu is loaded and ready to experiment on. Press ▶
and check it still works: left and right pick a die, **A** rolls it,
**B** goes back.

We'll do all our experiments in a **playground** at the very bottom of
the file — and at the end, we'll sweep it away and leave the menu
exactly as we found it.

## The type with only two values

`true` and `false` are **values**, the same way `7` is a number value
and `"d6"` is a string value. You can pour one into a variable box and
carry it around.

Click at the very **bottom** of your code, make an empty line **below**
the final `showSelect()`, and type these two playground lines:

```typescript
let excited = true
game.splash("" + excited)
```

No quotes around `true` — it's not a string, it's one of the two
boolean values. (Remember type annotations from your last quest? Hover
over `excited` — the editor figured out `boolean` on its own.)

The `"" + excited` is the empty-string glue trick: gluing anything to
a string turns the whole thing into a string, which is what `splash`
wants.

Press ▶. The screen says **true**. You splashed a boolean!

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

let excited = true
game.splash("" + excited)
```

## Comparisons are boolean factories

Now the big secret. Look inside your **left button** event. It starts
with:

```typescript-ignore
if (mode == "select") {
```

You might think `mode == "select"` is magic glue that only works inside
an `if`. It is not. It's an **expression** — code that gets computed
into a value — and the value it becomes is a boolean. If `mode` holds
`"select"`, it becomes `true`. If not, `false`. A comparison is a
little **factory that manufactures booleans**.

Don't take my word for it — bottle one. **Replace** your two playground
lines with:

```typescript
let picking = mode == "select"
game.splash("" + picking)
```

Read it right to left: compare `mode` to `"select"`, get a boolean,
pour it into the box named `picking`.

Press ▶. The game starts in select mode, so the screen says **true**.
You caught a comparison red-handed being a plain old value.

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

let picking = mode == "select"
game.splash("" + picking)
```

## What an if really reads

So what does an `if` actually do? It reads **one boolean** and decides:
`true` → run the braces, `false` → skip them. That's the whole machine.
It doesn't care where the boolean came from — a comparison, a variable,
anywhere.

Prove it with your bottled boolean. First, **delete** the
`game.splash("" + picking)` line. Then open the **Logic** category and
drag the **`if`** card onto that empty line. You get:

```typescript-ignore
if (true) {

}
```

Now fill the holes: replace `true` with `picking`, and put a splash
between the braces, so your playground reads:

```typescript
let picking = mode == "select"
if (picking) {
    game.splash("The menu is open!")
}
```

Press ▶. The message appears — the `if` read your variable and found
`true`. `if (picking)` and `if (mode == "select")` work **identically**,
because both hand the `if` exactly one boolean.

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

let picking = mode == "select"
if (picking) {
    game.splash("The menu is open!")
}
```

## Meet the whole comparison family

The boolean factory has four machines you'll use constantly:

- `==` — "are these **equal**?"
- `!=` — "are these **not equal**?"
- `<` — "is the left one **smaller**?"
- `>` — "is the left one **bigger**?"

Prediction time. Before you type anything, decide what each of these
four will be — true or false?

**Replace** your whole playground (all four lines) with:

```typescript
let nat20 = 20 == 20
let whiff = 1 > 19
let sneaky = 2 < 10
let twins = 13 != 13
game.splash("" + nat20 + " " + whiff + " " + sneaky + " " + twins)
```

Got your four guesses? Press ▶ and check the screen:
**true false true false**. Is 20 equal to 20? Yes. Is 1 bigger than 19?
No. Is 2 smaller than 10? Yes. Is 13 *not* equal to 13? No — it very
much is 13.

Four comparisons, four booleans, zero `if` statements needed.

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

let nat20 = 20 == 20
let whiff = 1 > 19
let sneaky = 2 < 10
let twins = 13 != 13
game.splash("" + nat20 + " " + whiff + " " + sneaky + " " + twins)
```

## Experiment: hunting the natural 20

A comparison doesn't need fixed numbers — one side can be a **die
roll**. In D&D, rolling a 20 on a d20 is a **natural 20**, a critical
hit. Let's build a crit detector.

**Replace** the playground with:

```typescript
let crit = randint(1, 20) == 20
game.splash("Critical hit? " + crit)
```

Read it inside-out: roll a d20, compare the roll to 20, bottle the
boolean.

Now the experiment: press the **restart arrow** over and over —
at least ten times — and count the `true`s. Mostly **false**, right?

Here's why: the roll has 20 possible numbers and only **one** of them
makes the comparison true. So `crit` is true about **1 time in 20**.
You've been doing probability this whole time — booleans made it
visible.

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

let crit = randint(1, 20) == 20
game.splash("Critical hit? " + crit)
```

## The NOT flipper

Booleans come with their own operators — tools that work on true and
false the way `+` and `*` work on numbers. The first one is `!`,
pronounced **NOT**. It **flips** a boolean: `!true` is `false`, and
`!false` is `true`.

You've already met it in disguise: `!=` is literally "**not** equals."

Add one more line to your playground, under the crit splash:

```typescript
game.splash("Normal roll? " + !crit)
```

Press ▶. Whatever `crit` says, the second message says the
**opposite** — every single time. The `!` grabbed the boolean out of
the box and flipped it on the way into the message.

Remember this flipper. In **Level 4**, your die will get a tumbling
animation, and a boolean named `rolling` will track it. The line that
blocks button-mashing mid-tumble? `if (!rolling)` — "only if NOT
rolling." You now read that like a sentence.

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

let crit = randint(1, 20) == 20
game.splash("Critical hit? " + crit)
game.splash("Normal roll? " + !crit)
```

## AND: both or nothing

Operator two: `&&`, pronounced **AND**. It takes **two** booleans and
answers: are **BOTH** true?

Picture a dungeon door. You can enter if you have the key **AND** a
torch:

- key ✔ and torch ✔ → **true**, in you go
- key ✔ but no torch → **false**
- torch ✔ but no key → **false**
- neither → **false**

One `true` out of four combos. `&&` is strict.

**Replace** the playground with the first two lines below, typed. Then
drag the **Logic → `and`** card onto a new third line — it inserts
`true && true` — and build it into the `canEnter` line by typing
`let canEnter = ` in front and swapping the two `true`s for your
variables. Add the splash last:

```typescript
let hasKey = true
let hasTorch = false
game.splash("Enter the dungeon? " + (hasKey && hasTorch))
```

Press ▶ — **false**. No torch, no entry. Now change `hasTorch` to
`true` and press ▶ again: **true**. Both boxes had to say yes.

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

let hasKey = true
let hasTorch = true
game.splash("Enter the dungeon? " + (hasKey && hasTorch))
```

## Comparisons on both sides

`&&` doesn't need variables on its sides — it needs **booleans**, and
you know a factory that makes those. Put a comparison on each side and
both get computed first, then `&&` combines the answers. No extra
parentheses needed.

**Replace** the playground with:

```typescript
let ready: boolean = mode == "select" && selected == 0
game.splash("Pointing at the d4? " + ready)
```

That `: boolean` is a type annotation, same move as your let-and-const
quest — this time it tells everyone "this box holds a boolean." Handy
on a long line like this one.

Predict before you press ▶. At startup, `mode` is `"select"` and
`selected` is `0` (the d4 is first in the dice list). So: `true && true`
is...?

**true.** This exact shape — two facts about the game state, chained
with `&&` — is how real games decide almost everything: *is the menu
open AND is the cursor on this item?*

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

let ready: boolean = mode == "select" && selected == 0
game.splash("Pointing at the d4? " + ready)
```

## OR: either will do

Operator three: `||`, pronounced **OR**. Same shape as `&&`, opposite
personality: is **EITHER** side true?

Back to the dungeon door — but this time you can open it with the key
**OR** pick the lock:

- key ✔, lockpick ✔ → **true**
- key ✔, no lockpick → **true**
- no key, lockpick ✔ → **true**
- neither → **false**

Three `true`s out of four. `||` only fails when **both** sides fail.

**Replace** the playground with the two `let` lines, then drag
**Logic → `or`** (it inserts `true || true`) and build the splash line
around it:

```typescript
let hasDoorKey = false
let hasLockpick = true
game.splash("Open the chest? " + (hasDoorKey || hasLockpick))
```

Press ▶ — **true**, the lockpick alone was enough. Now set **both** to
`false` and press ▶ again: **false**. The only combo that stops an OR.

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

let hasDoorKey = false
let hasLockpick = false
game.splash("Open the chest? " + (hasDoorKey || hasLockpick))
```

## The prophecy quiz

Time to test your boolean sight. For each line below, predict:
**true or false?** Don't type them yet — read, think, commit to an
answer.

```typescript-ignore
5 > 1
"d6" == "d20"
!(2 > 10)
1 == 2 || 20 != 19
```

Hints for the tricky ones: strings compare letter-for-letter, so
`"d6"` and `"d20"` must match exactly. The `!( )` flips whatever the
parentheses work out to. And the last one computes both comparisons
first, *then* asks the OR.

Made all four predictions? Check the last one for real. **Replace**
the playground with:

```typescript
let answer = 1 == 2 || 20 != 19
game.splash("" + answer)
```

Press ▶. **true** — because `1 == 2` is false, but `20 != 19` is true,
and OR only needs one. (Full answer key: true, false, true, true. Four
for four? You have the sight.)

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

let answer = 1 == 2 || 20 != 19
game.splash("" + answer)
```

## Close the laboratory

Side quest rule: we leave the main story exactly as we found it.

**Delete every playground line** below the final `showSelect()` — both
the `let answer` line and its splash. The last line of your whole file
should be `showSelect()` again, with nothing after it.

Press ▶ one final time. No startup messages — the menu appears
instantly, arrows pick a die, **A** rolls, **B** goes back. Your dice
menu is untouched, and your head is full of booleans. Perfect heist.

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

## Quest complete! @showdialog

You now hold **Truth and Lies** — the boolean, a type with exactly two
values, and the operators that command it:

| Symbol | Say it | It's true when... |
|---|---|---|
| `==` | equals | both sides match |
| `!=` | not equals | the sides differ |
| `<` | less than | the left side is smaller |
| `>` | greater than | the left side is bigger |
| `!` | NOT | the boolean after it is false (it flips!) |
| `&&` | AND | **both** sides are true |
| `\|\|` | OR | **either** side is true |

The big idea: comparisons aren't magic glue inside an `if` — they're
**factories that manufacture booleans**, and an `if` is a machine that
reads exactly one. Bottle a boolean in a variable, flip it with `!`,
chain facts with `&&` and `||` — these run the dungeon doors of every
game ever made.

And when Level 4's `if (!rolling)` appears, you'll read it in one
glance: *only if NOT rolling.*

**Side quest complete!** Head back to the map to continue the main
story.
