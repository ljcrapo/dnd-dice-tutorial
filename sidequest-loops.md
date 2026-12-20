# D&D Dice Roller — Side Quest: Loops, Three Ways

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

Welcome back, adventurer. No new game features today — this is a
**side quest**, and the treasure is knowledge.

You've mastered the dot. Now look at your carousel game: the same
spell appears in it again and again —

```typescript-ignore
for (let i = 0; i < something; i++) {
```

It builds your sprites. It lines up the carousel. It shows and hides
dice. You've *used* it plenty — but have you ever stopped to read what
those three chunks inside the parentheses actually **say**?

Today you dissect the counting loop... and meet its **two siblings**:
a loop with no counter, and a loop with no array. Three loops, three
jobs. Press ▶ and check your carousel still glides. Quest on.

## Autopsy of a counting loop

No typing this step — reading only. Find the sprite-making loop near
the top of your code:

```typescript-ignore
for (let i = 0; i < diceFaces.length; i++) {
```

Between the parentheses live **three parts**, separated by
**semicolons** `;`. Each part has a job:

- **START** — `let i = 0` — make a counter box named `i` and put 0 in
  it. Runs **once**, before anything else.
- **CHECK** — `i < diceFaces.length` — keep going **while this is
  true**. Look closely: it's a **boolean**, the exact same true/false
  creatures that live inside your `if` statements.
- **STEP** — `i++` — count up by one. Runs after **every** lap.

START once, then CHECK, run the body, STEP, CHECK, run the body,
STEP... until the CHECK comes up false. That's the whole machine.

## One lap, in slow motion

Still no typing — run one full lap of that loop in your head.

1. **START**: `i` becomes 0.
2. **CHECK**: is `0 < 6`? (`diceFaces.length` is 6.) True — enter the
   body.
3. **Body**: clone `diceFaces[0]` (the d4 art), print `diceNames[0]`
   ("d4") on it, push it, make its sprite. Everything in the body used
   `[i]`, so this whole lap was about spot 0.
4. **STEP**: `i++` — `i` becomes 1.
5. **CHECK** again: is `1 < 6`? True — lap two, all about the d6.

And so on, until `i` reaches 6. Is `6 < 6`? **False** — the loop ends.
Quick prediction: how many laps did the body run in total? Count the
checks that passed: `i` was 0, 1, 2, 3, 4, 5. **Six laps, six dice.**

## The secret of i++

So what *is* `i++`? It's shorthand. These three lines all do the exact
same thing:

```typescript-ignore
i = i + 1
i += 1
i++
```

- `i = i + 1` — the long way: "take what's in `i`, add 1, pour it
  back in."
- `i += 1` — the medium way: "add 1 to `i`." The `+=` smooshes the
  `+` and the `=` together.
- `i++` — the short way: "bump `i` up by one." Coders type this one
  constantly, so it got the shortest spelling.

But here's the interesting part: `+=` works with **any** number.
`i += 2` means "add 2 to `i`" — a counter that counts by twos. What
would THAT do to a loop? Let's find out. On your actual game.

## Experiment: the skipping loop

Time to experiment on the sprite-making loop. We'll put it back after
— side quest rule: we leave the game exactly how we found it.

**Predict first.** If the counter goes 0, 2, 4 instead of
0, 1, 2, 3, 4, 5... which dice get made? Peek at `diceNames` and work
it out: spot 0 is... spot 2 is... spot 4 is... Got your guess?

Now change the STEP in the sprite-making loop from `i++` to `i += 2`,
so the line reads:

```typescript-ignore
for (let i = 0; i < diceFaces.length; i += 2) {
```

Press ▶. Three dice in the parade instead of six: **d4, d8, d12** —
every *other* die. The loop skipped spots 1, 3, and 5, so the d6, d10,
and d20 were never born. One tiny `2` and half your dice vanish.
Lost? The lightbulb shows the whole program.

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
for (let i = 0; i < diceFaces.length; i += 2) {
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

## Undo the skip

A dice set missing its d20 is no dice set at all. Change the STEP back
to `i++`, so the loop reads:

```typescript-ignore
for (let i = 0; i < diceFaces.length; i++) {
```

Press ▶ — all six dice report for duty. Experiment logged: the STEP
decides how the counter moves, and the body gets one lap per count.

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

## Experiment: shrink the parade

Now poke the **CHECK**. Same loop, different part.

**Predict first:** if the check were `i < 3`, which dice would exist?
Remember — the counter now goes 0, 1, 2 and the check fails at 3.

Change the CHECK in the sprite-making loop so the line reads:

```typescript-ignore
for (let i = 0; i < 3; i++) {
```

Press ▶. Only **d4, d6, d8** — the first three spots. The CHECK is the
loop's gatekeeper: the moment it answers false, no more laps, and the
d10, d12, and d20 never got a turn.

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
for (let i = 0; i < 3; i++) {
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

## The off-by-one dragon

Before you fix it, a famous question: why does every loop in your game
check `i < diceFaces.length` — with `<` — and never `<=`?

Count the spots. Six faces live at indexes **0, 1, 2, 3, 4, 5**. The
length is **6**, but there is no spot number 6 — index 6 is one step
past the end, a shelf that doesn't exist. With `<`, the loop's last
lap is `i = 5` and then `6 < 6` is false.

If you wrote `i <= diceFaces.length`, the loop would happily run a lap
with `i = 6` and ask for `diceFaces[6]` — a face that isn't there. The
game wouldn't explain itself; you'd get a crash-flavored mystery, the
kind coders call an **off-by-one bug**. It has slain more adventurers
than any dragon. The `<`-with-`.length` pattern is the shield.

Now restore the CHECK so the loop reads:

```typescript-ignore
for (let i = 0; i < diceFaces.length; i++) {
```

Press ▶. Six dice. Anatomy lesson complete: START, CHECK, STEP — and
you've now bent two of the three and watched what happened.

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

## Sibling two: for...of

Meet the counting loop's first sibling. We'll build it in a
**playground** — a few throwaway lines at the bottom of the file,
demolished when the quest ends.

Here's the mission: add up **every** number in `diceSides`. Predict
the answer first: 4 + 6 + 8 + 10 + 12 + 20 = ?

Click at the end of the very last line of your program — the
`showSelect()` at the bottom — press Enter twice, and type (the `{`
closes itself; `for...of` isn't in the toolbox, so this one's all
typing):

```typescript
let total = 0
for (const sides of diceSides) {
    total += sides
}
game.splash("Total sides: " + total)
```

Read the loop out loud: "for each **sides** OF **diceSides**." Each
lap, it hands you one *thing* from the array — first 4, then 6, then
8... — in a fresh box named `sides`. No counter, no check, no step:
all three parts replaced by one promise, "you'll get every item, in
order." (And there's your `+=` again, gluing each number onto the
total.)

Press ▶. Did the splash match your prediction? It should say **60**.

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

let total = 0
for (const sides of diceSides) {
    total += sides
}
game.splash("Total sides: " + total)
```

## The catch (and the whole lesson)

`for...of` is shorter AND easier to read. So why doesn't your game use
it everywhere? No typing this step — scroll up to the carousel loop
inside `game.onUpdate` and look hard:

```typescript-ignore
for (let i = 0; i < diceSprites.length; i++) {
    let target = 80 + (i - selected) * 40
```

That `(i - selected)` is doing real work: die number `i` compares its
**position number** to the selected one to find its spot in line. And
the sprite-making loop is even greedier — it uses `i` to reach into
**four arrays at once**: `diceFaces[i]`, `diceNames[i]`, `labelY[i]`.
Same `i`, same spot, so the d8 gets the d8's art, the d8's name, and
the d8's label height. Coders call those **parallel arrays**.

Here's the catch: `for...of` hands you each **thing**, but never
tells you its **position number**. `sides` arrives with no idea
whether it's item 0 or item 5. No `i`, no `(i - selected)`, no
reaching into a parallel array.

So: need only the things? `for...of` is clean and comfy. Need the
position — for math or parallel arrays? Counting loop. Neither
sibling is *better*. They fit **different jobs** — and now you know
why your game chose the counting loop every single time.

## Sibling three: while

One sibling left — the wild one. `while` has **no counter and no
array**. It keeps only one part of the machine: the CHECK.

```typescript-ignore
while (something is true) {
    keep doing this
}
```

A quest for it: you have 1 gold piece, and a dragon's hoard doubles it
every lap. How much gold when you finally pass 100? **Predict first**:
1, 2, 4, 8... where does doubling land you past 100?

Demolish the old playground — delete all five `total` lines at the
bottom — and type this in its place:

```typescript
let gold = 1
while (gold < 100) {
    gold = gold * 2
}
game.splash("Gold pieces: " + gold)
```

Read it: "**while** gold is under 100, double the gold." The check is
a boolean, same as ever — but notice there's no built-in STEP. The
body itself must change `gold`, or the check would never budge.

Press ▶. The splash says **128** — the first double that leaps past
100. Was your prediction close?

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

let gold = 1
while (gold < 100) {
    gold = gold * 2
}
game.splash("Gold pieces: " + gold)
```

## The loop that never ends

No typing this step — a warning instead, the kind old wizards give.

Imagine your gold loop **without** the doubling line:

```typescript-ignore
while (gold < 100) {
    // nothing changes gold
}
```

`gold` stays 1. Is `1 < 100` true? Yes. Still yes. Yes forever. The
loop never finishes its check-and-run cycle, the rest of the game
never gets a turn, and the screen **freezes solid**. Coders call it
an **infinite loop**, and every coder alive has written one by
accident. (We're not running one today — the only fix is restarting,
and your simulator deserves better.)

This is `while`'s trade: the counting loop bundles the STEP right into
its header where you can't forget it. `while` hands you the power to
loop on **any** condition — and trusts you to make that condition
become false. Power for responsibility. Very D&D.

## Close the playground

Quest's end — and side quests never change the main story. Demolish
the playground: **delete all five gold lines** at the bottom, so the
program ends with `showSelect()` like it always did.

Press ▶ one last time. No splash, six dice gliding, everything exactly
as you found it. The lightbulb shows the final program — check yours
matches.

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

## Quest complete! @showdialog

Three loops now answer when you call. The grimoire entry:

| Loop | Looks like | Pick it when... |
|---|---|---|
| Counting `for` | `for (let i = 0; i < n; i++)` | you need the **position** — parallel arrays, `(i - selected)` math |
| `for...of` | `for (const sides of diceSides)` | you want each **thing** and don't care where it sits |
| `while` | `while (gold < 100)` | there's no array at all — repeat until a **boolean** flips |

And the deep knowledge underneath:

- The counting loop is three parts — **START, CHECK, STEP** — and you
  bent two of them and predicted the damage.
- `i++` is `i = i + 1` in a hurry, and `+=` adds any amount.
- `< .length` keeps you off the shelf that doesn't exist — the
  off-by-one dragon goes hungry.
- `while` trusts YOU to make its check turn false. Honor that trust,
  or the screen freezes forever.

Your game is byte-for-byte how you found it — but you'll never read
its loops the same way again. Head back to the map to continue the
main story.
