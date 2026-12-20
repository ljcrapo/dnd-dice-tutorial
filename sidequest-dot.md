# D&D Dice Roller — Side Quest: The Three Meanings of the Dot

### @explicitHints true

```package
dnd-dice-art=github:ljcrapo/dnd-dice-art#v0.0.1
```

```template
// D&D Dice Roller
// Your code from Level 3 — keep going!

const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]

let selected = 0
let mode = "select"

// one sprite per die, with its name printed on the face
let diceSprites: Sprite[] = []
let labeledFaces: Image[] = []
for (let i = 0; i < diceFaces.length; i++) {
    let face = diceFaces[i].clone()
    face.printCenter(diceNames[i], labelY[i], 15, image.font5)
    labeledFaces.push(face)
    diceSprites.push(sprites.create(face))
}

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

// in selection mode the dice glide sideways toward their carousel spots
game.onUpdate(function () {
    if (mode == "select") {
        for (let i = 0; i < diceSprites.length; i++) {
            let target = 80 + (i - selected) * 40
            let s = diceSprites[i]
            s.x = s.x + (target - s.x) * 0.3
        }
    }
})

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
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

Psst. Adventurer. This way.

This is a **side quest** — no new game features today. Instead, we're
zooming in on the smallest symbol in your whole program: the **dot**.

Your Level 3 dice carousel is loaded. Press ▶ and check it still
works: left and right to browse, **A** to roll, **B** to go back.

Here's the twist: that tiny dot is secretly doing **three completely
different jobs** in your code. By the end of this quest you'll spot
all three on sight — which means you'll be able to read **any** line
of TypeScript like a sentence, left to right.

## A dot safari

No typing this step. Scroll through your code and look at it like a
map. Dots. Everywhere.

Count the dots in this one line from your `showSelect`:

```typescript-ignore
diceSprites[i].setFlag(SpriteFlag.Invisible, false)
```

Two dots — and here's the secret: they are **not doing the same job**.
One of them points at something. The other one performs an action.

Same symbol, different meanings — like how "roll" can mean tumbling
dice or a bread roll. You tell them apart by the words around them.
Time to learn all three meanings, using lines **you already wrote**.

## Meaning 1: reaching into a chest

Look near the top of your file:

```typescript-ignore
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
```

`diceArt` is a **chest of stuff** — a box the dice-art extension
packed full of pictures. `diceArt.d4` means "reach into the `diceArt`
chest and point at the thing labeled `d4`." The dot is your hand
going in.

Your file reaches into chests all over the place:

```typescript-ignore
image.font8
SpriteFlag.Invisible
controller.A
```

The font8 letter size lives in the `image` chest. The `Invisible` flag
lives in the `SpriteFlag` chest. The A button lives in the
`controller` chest.

And here's the big clue about meaning 1: **nothing happens**.
`diceArt.d4` doesn't draw, roll, or move anything — it only points at
something that lives inside. (The official coder word for a chest
like this is a **namespace**.)

## Meaning 2: doing something TO a thing

Find this line inside your first `for` loop:

```typescript-ignore
face.printCenter(diceNames[i], labelY[i], 15, image.font5)
```

Read it like a sentence: "**face** — print these words onto the
center of YOU." The thing **before** the dot is the one that receives
the action. Not some other picture. *This* face.

The giveaway is the **parentheses**. Actions need inputs — what to
print, where, what color, what font — and parentheses are where
inputs go. Dot plus parentheses = **do this action to the thing
before the dot**. Coders call these **methods**.

Your file is full of them:

```typescript-ignore
bg.fill(15)
diceFaces[i].clone()
diceSprites[i].setFlag(SpriteFlag.Invisible, false)
```

Fill THIS background with color 15. Make a copy of THIS picture. Flip
a switch on THIS sprite. Even empty parentheses count: `clone()`
needs no inputs, but the `()` still shouts "action!"

## Meaning 3: a thing's stats

One pattern left. Look inside your `game.onUpdate`:

```typescript-ignore
s.x = s.x + (target - s.x) * 0.3
```

No parentheses after `x` anywhere. And `s` isn't a chest — it's a
sprite from your own `diceSprites` list. So what is `.x`?

It's a **stat**. Every sprite carries a little character sheet: `x`
(how far right), `y` (how far down), and more. A dot with no
parentheses is you tapping one line on that sheet. Stats work two
directions:

- **READ** it: `s.x + (target - s.x) * 0.3` reads the sprite's
  current x to do math with it.
- **SET** it: the `s.x =` at the front writes a new number onto the
  sheet — and the sprite **actually moves**.

That one line does both: every frame, each die reads where it is and
slides closer to where it should be. That's your whole gliding
carousel.

Lists have stats too: `diceFaces.length` means "how many things are
in this list." (The official word for a stat is a **property**.)

## The dot detective trick

No typing — memorize this instead. When you meet a mystery dot, ask
these questions **in order**:

1. **Parentheses right after it?** It's an **action** (meaning 2).
   Something is being done to the thing before the dot.
2. **No parentheses — is the word before the dot a chest?** Chests
   are names you never created yourself: `diceArt`, `image`, `game`,
   `controller`, `SpriteFlag`, `SpriteKind`. You're **reaching in**
   (meaning 1).
3. **Neither?** Then the thing before the dot is something *you*
   made, and you're touching its **stat** (meaning 3).

One wrinkle: chests can hold actions too. `game.splash("hi")` reaches
into the `game` chest AND has parentheses — an action that happens to
live in a chest. That's why the parentheses question goes **first**:
parens always mean something is happening.

Trick memorized? Good. Time to prove the three meanings are real — by
poking them.

## Experiment: launch the parade

If meaning 3 is real — if setting a stat moves a real thing — then
changing **one number** should yank all six dice around the screen.

Prediction first: does a **smaller** `y` move a sprite up, or down?

Find this line inside `showSelect`:

```typescript-ignore
diceSprites[i].y = 55
```

Change the `55` to `20` so it reads:

```typescript-ignore
diceSprites[i].y = 20
```

Press ▶. The entire parade jumps to the **top** of the screen,
floating high above its selection box. (Surprise answer: on a screen,
`y` counts **downward** from the top, so smaller `y` means higher up.
Nearly every game ever made works this way.)

One stat write, inside a loop, moved six real sprites. Meaning 3
confirmed. Lost? The lightbulb shows the whole thing.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]

let selected = 0
let mode = "select"

// one sprite per die, with its name printed on the face
let diceSprites: Sprite[] = []
let labeledFaces: Image[] = []
for (let i = 0; i < diceFaces.length; i++) {
    let face = diceFaces[i].clone()
    face.printCenter(diceNames[i], labelY[i], 15, image.font5)
    labeledFaces.push(face)
    diceSprites.push(sprites.create(face))
}

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 20
    }
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

// in selection mode the dice glide sideways toward their carousel spots
game.onUpdate(function () {
    if (mode == "select") {
        for (let i = 0; i < diceSprites.length; i++) {
            let target = 80 + (i - selected) * 40
            let s = diceSprites[i]
            s.x = s.x + (target - s.x) * 0.3
        }
    }
})

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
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

## Lower the parade

Side quest rule: we leave the game exactly how we found it. A parade
of dice hovering over an empty selection box is dramatic, but the box
is there for a reason.

Change the `20` back to `55`:

```typescript-ignore
diceSprites[i].y = 55
```

Press ▶ and check the dice march across the middle again, with the
chosen one sitting inside the box.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]

let selected = 0
let mode = "select"

// one sprite per die, with its name printed on the face
let diceSprites: Sprite[] = []
let labeledFaces: Image[] = []
for (let i = 0; i < diceFaces.length; i++) {
    let face = diceFaces[i].clone()
    face.printCenter(diceNames[i], labelY[i], 15, image.font5)
    labeledFaces.push(face)
    diceSprites.push(sprites.create(face))
}

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

// in selection mode the dice glide sideways toward their carousel spots
game.onUpdate(function () {
    if (mode == "select") {
        for (let i = 0; i < diceSprites.length; i++) {
            let target = 80 + (i - selected) * 40
            let s = diceSprites[i]
            s.x = s.x + (target - s.x) * 0.3
        }
    }
})

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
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

## Experiment: the game counts its own dice

Now let's **read** a stat instead of setting one. Your `diceFaces`
list keeps count of itself in a stat called `length`.

Prediction: what number will it report?

Click at the very bottom of your file, press Enter after
`showSelect()`, and add this line:

```typescript
game.splash("" + diceFaces.length)
```

(The `"" +` is the same glue trick your `showRoll` uses with
`"" + roll` — gluing a number onto an empty string turns it into
text.)

Press ▶. A splash announces **6** before the carousel even appears.

Run the detective trick on `diceFaces.length`: no parentheses, and
`diceFaces` is a list **you** made — so it's a stat. You never
counted the dice. The list counted itself, and you read its sheet.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]

let selected = 0
let mode = "select"

// one sprite per die, with its name printed on the face
let diceSprites: Sprite[] = []
let labeledFaces: Image[] = []
for (let i = 0; i < diceFaces.length; i++) {
    let face = diceFaces[i].clone()
    face.printCenter(diceNames[i], labelY[i], 15, image.font5)
    labeledFaces.push(face)
    diceSprites.push(sprites.create(face))
}

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

// in selection mode the dice glide sideways toward their carousel spots
game.onUpdate(function () {
    if (mode == "select") {
        for (let i = 0; i < diceSprites.length; i++) {
            let target = 80 + (i - selected) * 40
            let s = diceSprites[i]
            s.x = s.x + (target - s.x) * 0.3
        }
    }
})

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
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

game.splash("" + diceFaces.length)
```

## Clean up the counter

A dice roller that yells "6" at every startup would get old by the
third game night.

Delete the whole `game.splash("" + diceFaces.length)` line from the
bottom of your file, so it ends with `showSelect()` again.

Press ▶ — straight to the carousel, no number. Clean lab.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]

let selected = 0
let mode = "select"

// one sprite per die, with its name printed on the face
let diceSprites: Sprite[] = []
let labeledFaces: Image[] = []
for (let i = 0; i < diceFaces.length; i++) {
    let face = diceFaces[i].clone()
    face.printCenter(diceNames[i], labelY[i], 15, image.font5)
    labeledFaces.push(face)
    diceSprites.push(sprites.create(face))
}

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

// in selection mode the dice glide sideways toward their carousel spots
game.onUpdate(function () {
    if (mode == "select") {
        for (let i = 0; i < diceSprites.length; i++) {
            let target = 80 + (i - selected) * 40
            let s = diceSprites[i]
            s.x = s.x + (target - s.x) * 0.3
        }
    }
})

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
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

## Chains of dots

Final boss: **two dots in one name**. You've been using one since
Level 1:

```typescript-ignore
controller.A.onEvent(...)
```

Read it left to right, one dot at a time:

- `controller.A` — reach into the `controller` chest and grab the
  **A button**. Meaning 1.
- `.onEvent(...)` — parentheses! Do something **to** that button:
  teach it to listen. Meaning 2.

Chains always read left to right, like following a treasure map one
step at a time. Let's forge one of our own. At the very bottom of
the file, below `showSelect()`, add these three lines:

```typescript
let test = diceArt.d4.clone()
test.printCenter("?!", 15, 15, image.font8)
diceSprites[0].setImage(test)
```

Decode line 1's chain: reach into `diceArt` and grab the `d4` picture
(meaning 1), then `.clone()` — copy the thing you grabbed (meaning 2).
Line 2 stamps "?!" on the copy — `printCenter` wants the same four
inputs as always: words, how far down, color, font. Line 3 hands the
stamped copy to the first sprite.

Press ▶. The d4 in your carousel now wears **?!** instead of its
name. You read a chain, then you built one.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]

let selected = 0
let mode = "select"

// one sprite per die, with its name printed on the face
let diceSprites: Sprite[] = []
let labeledFaces: Image[] = []
for (let i = 0; i < diceFaces.length; i++) {
    let face = diceFaces[i].clone()
    face.printCenter(diceNames[i], labelY[i], 15, image.font5)
    labeledFaces.push(face)
    diceSprites.push(sprites.create(face))
}

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

// in selection mode the dice glide sideways toward their carousel spots
game.onUpdate(function () {
    if (mode == "select") {
        for (let i = 0; i < diceSprites.length; i++) {
            let target = 80 + (i - selected) * 40
            let s = diceSprites[i]
            s.x = s.x + (target - s.x) * 0.3
        }
    }
})

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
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

let test = diceArt.d4.clone()
test.printCenter("?!", 15, 15, image.font8)
diceSprites[0].setImage(test)
```

## Break the chain

The "?!" die was proof, not an upgrade — a die that won't say its own
name is no help on game night.

Delete all three test lines from the bottom of your file — the
`let test` line, the `test.printCenter` line, and the
`diceSprites[0].setImage(test)` line — so the file ends with
`showSelect()` once more.

Press ▶ and check the d4 proudly wears its name again. Your game is
now exactly the game you finished Level 3 with.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]

let selected = 0
let mode = "select"

// one sprite per die, with its name printed on the face
let diceSprites: Sprite[] = []
let labeledFaces: Image[] = []
for (let i = 0; i < diceFaces.length; i++) {
    let face = diceFaces[i].clone()
    face.printCenter(diceNames[i], labelY[i], 15, image.font5)
    labeledFaces.push(face)
    diceSprites.push(sprites.create(face))
}

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRoll(roll: number) {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
}

function rollDie() {
    let roll = randint(1, diceSides[selected])
    showRoll(roll)
}

// in selection mode the dice glide sideways toward their carousel spots
game.onUpdate(function () {
    if (mode == "select") {
        for (let i = 0; i < diceSprites.length; i++) {
            let target = 80 + (i - selected) * 40
            let s = diceSprites[i]
            s.x = s.x + (target - s.x) * 0.3
        }
    }
})

controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected - 1
        if (selected < 0) {
            selected = diceSides.length - 1
        }
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = selected + 1
        if (selected > diceSides.length - 1) {
            selected = 0
        }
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

## The dot scavenger hunt

Final trial, detective. Here are five dots from **your own file**.
Label each one: meaning **1** (reaching into a chest), **2** (an
action), or **3** (a stat). Remember the order: parentheses first,
then chest, then stat.

```typescript-ignore
bg.drawRect(60, 35, 40, 40, 1)
image.font5
die.x = 80
diceFaces[selected].clone()
diceSprites.length
```

Decide all five **before** you read on. Say them out loud. No
peeking. Dots before glory.

Decided? Check yourself:

1. `bg.drawRect(...)` — parentheses → **2**, an action: draw a
   rectangle onto this background.
2. `image.font5` — no parens, `image` is a chest → **1**, reaching in
   for a font.
3. `die.x = 80` — no parens, `die` is a sprite you made → **3**,
   setting a stat.
4. `diceFaces[selected].clone()` — parentheses → **2**, an action:
   copy this picture.
5. `diceSprites.length` — no parens, a list you made → **3**, reading
   a stat.

Five for five? Then take the bonus round — this line has **two** dots:

```typescript-ignore
diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
```

First dot: parentheses after `setFlag`, so it's an **action** on this
sprite. Second dot: reaching into the `SpriteFlag` chest for
`Invisible`. One line, two meanings — and now you can tell them
apart.

## Quest complete! @showdialog

The dot will never fool you again. Three meanings:

| Meaning | Looks like | The giveaway |
|---|---|---|
| 1. Reaching into a chest | `diceArt.d4` | a chest name before the dot |
| 2. Doing something TO a thing | `face.printCenter(...)` | parentheses after |
| 3. A thing's stat | `s.x`, `diceFaces.length` | no parens, no chest |

And the detective trick, always in order: **parentheses? → action.
Chest before the dot? → reaching in. Otherwise → stat.**

Why this matters: every line of TypeScript ever written is these
moves chained together — grab a thing, do something to it, read a
stat, set a stat. Sound out any line left to right and it turns into
a sentence.

Your game is exactly as you found it — side quests never change the
main story. **Side quest complete!** Head back to the map to continue
the adventure.
