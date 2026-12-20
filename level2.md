# D&D Dice Roller — Level 2: Pick your die

### @explicitHints true

```template
// D&D Dice Roller
// Your code from Level 1 — keep going!

game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## The quest @showdialog

Your Level 1 roller is already loaded — press ▶ and check it still
works!

A real D&D set has **six** dice: **d4, d6, d8, d10, d12, d20** (the
number is how many sides). This level your program grows **two
screens**:

- :search: a **pick screen** — choose a die with ◀ and ▶
- :game: a **roll screen** — press **A** to roll it, **B** to go back

Here's the twist: the same buttons will do **different jobs on
different screens**. Keep that in mind — it's the big idea of this
level.

## A list of dice

We could copy your Level 1 button code six times, once per die. Six
times the typing, six times the places for a typo — and a seventh copy
the day you want a d100. No thanks.

Coders keep the six numbers in **one** variable: a **list**, which
TypeScript calls an **array**. Square brackets, commas between. Arrays
aren't in the toolbox — this one you type.

Click the empty line **above** your `game.splash` line and type:

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
```

Why `const` and not `let`? `let` makes a box you can refill. `const`
is short for **constant** — carved in stone. A D&D set never changes
mid-game, so we promise the computer this list never changes. If some
code tries to change it by accident, the computer stops us. A promise
that protects you!

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## Counting from zero

No typing this step — a secret about arrays first.

An array is a chest of drawers, and you open one drawer at a time by
number: `diceSides[0]`. Here's the surprise: **the first drawer is
number 0**, not 1. Computers count from zero.

- `diceSides[0]` is **4**
- `diceSides[1]` is **6**
- `diceSides[2]` is **8**

Quick quiz: what's `diceSides[3]`?

...it's **10**. And `diceSides[5]` is **20** — the *last* drawer is
number 5, even though there are 6 numbers inside. Off-by-one: the
trap every coder falls into once. Not you, though. Not anymore.

## Two memory boxes

The game needs to remember two things while you play:

1. **Which drawer** you're pointing at. We'll call it `selected`.
2. **Which screen** you're on. On the pick screen, ◀ and ▶ should
   scroll. On the roll screen, they shouldn't. A button can't know
   which screen it's on unless we write it down somewhere. Coders
   call that a **mode**.

Press Enter after your `const` line to make room, then type these two
lines:

```typescript
let selected = 0
let mode = "select"
```

`selected = 0` means drawer 0 — the d4 starts picked. `mode` holds the
word `"select"` because the game starts on the pick screen. These two
use `let`, not `const` — changing them is the whole point.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## Build your own block

Drawing the pick screen takes a few lines, and we'll need to redraw it
**every time you scroll**. Copy those lines into every button event?
Never. We write them **once**, wrap them up, and give the bundle a
name.

In blocks, that was **Make a Function** — the block you name yourself.
In TypeScript you type it. Click the empty line under `let mode` and
type (press Enter between the braces to leave a blank line inside):

```typescript
function showSelect() {

}
```

The name `showSelect` has no spaces, so a capital letter marks the
second word. The empty `()` means no input slots. The braces `{ }`
will hold the drawing code — right now the function is an empty box
with a label on it.

Press ▶: nothing new happens, and that's correct! Writing a function
only teaches the game a recipe. Nobody has told it to cook yet.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {

}

game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## A canvas, painted black

To draw, we need something to draw **on**. The screen's background is
a picture we're allowed to scribble all over.

Open the **Scene** category and drag the **`background image`** card
onto the **empty line inside `showSelect`'s braces**:

```typescript-ignore
scene.backgroundImage()
```

That hands us the background picture... and we drop it on the floor —
nothing catches it! Same move as Level 1's `randint`: click the start
of the line and type `let bg = ` in front:

```typescript
let bg = scene.backgroundImage()
```

Now add a second line under it:

```typescript-ignore
bg.fill(15)
```

This is the first dot you've typed yourself, so here's what a dot
means: **do this TO that thing**. `bg.fill(15)` says "hey `bg`, fill
yourself with color 15." Arcade's colors are numbered: **1** is white,
**5** is yellow, **7** is green, **15** is black. So: dungeon-dark
black screen.

Press ▶. Did the screen turn black? **No!** Can you guess why? Hint:
recipe, cooking...

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
}

game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## Make it run

A function does nothing until you **call** it — write its name with
`()` after, meaning "run this now." Writing the function is making
the block; calling it is snapping it into your program.

Two quick jobs:

1. **Delete the whole `game.splash("D&D Dice Roller", ...)` line** —
   the pick screen is the new welcome.
2. On an empty line at the **very bottom** of your program, type:

```typescript-ignore
showSelect()
```

Press ▶. Black screen! The game starts, the call runs, the recipe
cooks. Lost? The lightbulb has the whole program.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
}

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})

showSelect()
```

## Words on the canvas

Time to print on our black canvas. `printCenter` is another "do this
TO bg" dot-move, and it wants **four things, in order**: the words,
how far **down** the screen (bigger = lower; the screen is 120 tall),
the **color** number, and the **font** size (`font5` small, `font8`
medium, `font12` big).

Add these three lines inside `showSelect`, under `bg.fill(15)`:

```typescript-ignore
bg.printCenter("Pick your die", 15, 1, image.font8)
bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
bg.printCenter("< > choose    A roll", 100, 1, image.font5)
```

Look at the middle line — it's your Level 1 `+` glue again: the letter
`"d"` glued to **whatever is in drawer number `selected`**. Right now
`selected` is 0 and drawer 0 holds 4, so it prints **d4**.

Restart the simulator: white title up top, a big yellow **d4** in the
middle, small instructions at the bottom. That's your menu!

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

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})

showSelect()
```

## Teach ◀ to listen

The menu says `< > choose`, but ◀ doesn't listen yet. You know this
move from Level 1: open **Controller** and drag the **`run code on
button`** card. Drop it on an **empty line between `showSelect`'s
closing `}` and your `controller.A` line** (press Enter after that `}`
first if you need room).

Here's the new part: the card **always spawns listening to A**:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {

})
```

We already have an A event! Click the first `A` on your **new** line
and change it to `left`, so it reads:

```typescript-ignore
controller.left.onEvent(ControllerButtonEvent.Pressed, ...
```

Pressing ◀ still does nothing — the braces are empty. Filling them is
next.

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

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {

})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})

showSelect()
```

## Only on the pick screen

◀ should scroll **only in select mode** — later there's a roll screen
where ◀ must stay quiet. Time for the `if` block, as text.

Open **Logic** and drag the **`if`** card onto the empty line inside
your ◀ event. You get `if (true) {}`. Replace `true` with:

```typescript-ignore
mode == "select"
```

Stop — why **two** equals signs? One `=` **puts** a value into a box.
Two `==` **asks a question**: "are these two equal?" The answer is yes
or no, and the `if` runs its insides only on yes. Mixing them up is
the classic TypeScript trap: `=` puts, `==` asks.

Now put the scrolling inside the `if`'s braces:

```typescript-ignore
selected = selected - 1
showSelect()
```

Read the first line out loud: "new `selected` = old `selected` minus
1." Then redraw the menu.

Press ▶ and press ◀ once. **d undefined**?! We broke it — and the next
step is about exactly why. (Lightbulb below if your code disagrees.)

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

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})

showSelect()
```

## The wrap-around trick

Think it through. You were on the d4 — drawer 0. You pressed ◀, so
`selected` became 0 minus 1 = **−1**. There is no drawer −1! The
computer shrugs and says `undefined`.

So what *should* ◀ do at the front of the list? Wrap around to the
**other end** — the d20, drawer 5. And 5 is `diceSides.length - 1`:
`length` means "how many things inside" (6), and the last drawer is
always one less. We write `length - 1` instead of plain `5` so that
if the list ever grows, the wrap fixes itself.

Add this `if` **between the minus line and `showSelect()`** (drag
another Logic `if`, or type it):

```typescript-ignore
if (selected < 0) {
    selected = diceSides.length - 1
}
```

Trace it: at d4, `selected` goes 0 → −1, the `if` catches it (−1 is
less than 0) and sets it to 5 → the d20 appears. At d6, 1 → 0, the
`if` stays quiet. Press ▶ and hold ◀: d4, d20, d12... full circle!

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

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
        showSelect()
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})

showSelect()
```

## The mirror twin: ▶

Before you build it, predict: without a wrap, what breaks at the
**far** end? ...At the d20, `selected` goes 5 → 6, drawer 6 doesn't
exist, `undefined` again. So ▶ needs its own wrap: too big → back
to drawer 0.

You know every move now. Drag a **Controller** card onto an empty
line **between the ◀ event's closing `})` and the `controller.A`
line** — and remember, it spawns saying `A`: click it and change it
to `right`. Then a Logic `if` inside, same `mode == "select"`
question, and fill it in. Everything is the ◀ event in a mirror —
**plus** 1, and the wrap checks "too big" instead of "too small":

```typescript-ignore
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
        showSelect()
    }
})
```

Press ▶ in the simulator and scroll both ways. Past the d20 you land
on the d4; past the d4 you land on the d20. An endless ring of dice.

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
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})

showSelect()
```

## The roll screen

Now the second screen — the one that shows what you rolled. It's a
function like `showSelect`, with one upgrade: an **input slot**.
`showSelect` always knows what to draw, but `showRoll` has to be
**told which number was rolled**.

Click after `showSelect`'s closing `}`, press Enter twice, and type:

```typescript
function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
}
```

`(roll: number)` is the slot: its name is `roll`, and only a
`number` fits in it — like the oval hole in a block. Whoever calls
this function must hand over a number, and inside the braces that
number answers to the name `roll`.

The two `bg` lines are the same canvas-grab-and-paint as before.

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
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})

showSelect()
```

## Print the roll

Three `printCenter` lines inside `showRoll`, under its `bg.fill(15)` —
same four slots as always: words, how far down, color, font.

```typescript-ignore
bg.printCenter("d" + diceSides[selected], 15, 1, image.font8)
bg.printCenter("" + roll, 50, 7, image.font12)
bg.printCenter("A roll again    B back", 100, 1, image.font5)
```

The top line names the die you rolled. The middle one is the star:
color **7** (green), biggest font. But what's `"" + roll` about?
`printCenter` wants **words**, and `roll` is a **number** — gluing it
onto an empty string turns it into words. A sneaky-useful trick.

No visible change yet: nothing *calls* `showRoll`. You know by now
what that means — next step, we cook.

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
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})

showSelect()
```

## One line rolls ANY die

This is the payoff of the whole level. Under `showRoll`'s closing
`}`, type one more function:

```typescript-ignore
function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}
```

Stare at `randint(1, diceSides[selected])`. In Level 1, the 6 was
carved in — your roller could only ever be a d6. Now the top number
is **whatever's in the selected drawer**: d4 picked → `randint(1, 4)`,
d20 picked → `randint(1, 20)`. **One line rolls every die in the
set.** *That* is why we built the array.

Now point **A** at it. Inside your A event, **delete both old lines**
(`let roll...` and `game.splash...`) and put these instead:

```typescript-ignore
mode = "roll"
rollDie()
```

`mode = "roll"` is the screen switch — one `=`, because we're
**putting** a new word in the box. From this moment ◀ and ▶ go quiet:
their `if` asks "is mode `"select"`?" and the answer is no.

Press ▶, scroll to the d20, press **A**. A big green number, 20 or
less. Press A again — it rolls again (no mode-check on A: re-rolling
from the roll screen is exactly what we want).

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

showSelect()
```

## B takes you back

You can get *to* the roll screen but not *back*. One last button.

Drag a **Controller** card onto an empty line **between the A event's
closing `})` and the `showSelect()` line at the bottom**. It spawns as
`A` again — change it to `B`. Then a Logic `if` inside, and this time
the question is:

```typescript-ignore
mode == "roll"
```

...because B means "go back" only on the roll screen. Inside the `if`:

```typescript-ignore
mode = "select"
showSelect()
```

Flip the mode back, redraw the menu — and ◀ ▶ wake up again.

Press ▶ and play the whole loop: scroll, **A** to roll, **A** to
re-roll, **B** to go back, scroll on. Predict first: what does B do on
the *pick* screen? ...Nothing. The `if` asks "roll mode?" — no.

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

## Experiment: forge a d100

How strong is this array, really? In the `const diceSides` line, add a
seventh number so it ends `12, 20, 100]`.

Press ▶ and scroll right, right, right... a **d100** is in your menu!
Roll it. Up to 100! You changed **one line** and every part of the
game — the scrolling, the wrap-around, the rolling — handled the new
die on its own. Six copy-pasted button events could never.

Now **delete the `, 100`** so the list ends `12, 20]` again. Level 3
draws a picture for each of the six dice, so six it stays — for now.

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

## Level complete! @showdialog

A whole dice set, two screens, and you know what every piece does:

- `const diceSides = [...]` — an **array**: one list beats six copies
- `diceSides[0]` — drawers count from **zero**; the last is `length - 1`
- `mode` — a variable that remembers **which screen you're on**, so
  the same buttons can mean different things
- `function showSelect() { }` — your own block: write once, call anywhere
- `bg.fill`, `bg.printCenter` — the dot: "do this **to** that thing"
- `==` asks, `=` puts
- `randint(1, diceSides[selected])` — one line that rolls **any** die

It works — but it's all text. Next level your dice become real
**sprites** with pictures, and the roll gets a face.

**[▶ Start Level 3](https://arcade.makecode.com/#tutorial:https://makecode.com/_CPt92yPd6Vpp)**
