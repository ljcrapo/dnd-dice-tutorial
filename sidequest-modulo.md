# D&D Dice Roller — Side Quest: The Modulo Trick

### @explicitHints true

```package
dnd-dice-art=github:ljcrapo/dnd-dice-art#v0.0.1
```

```template
// D&D Dice Roller
// Stage 5: the d% percentile roll — two d10s rolled together

// 100 means the percentile roll: two d10s (a tens die and a ones die)
const diceSides = [4, 6, 8, 10, 12, 20, 100]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20", "d%"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20, diceArt.d10tens]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin, diceArt.d10tensSpin]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13, 12]
const numberY = [15, 12, 12, 12, 12, 12, 12]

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

// extra die that only appears during a percentile roll (the ones die)
let onesDie = sprites.create(diceArt.d10)
onesDie.setFlag(SpriteFlag.Invisible, true)

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
        let roll = randint(1, diceSides[selected])
        let face = diceFaces[selected].clone()
        face.printCenter("" + roll, numberY[selected], 15, image.font8)
        die.setImage(face)
        rolling = false
    })
}

// a percentile roll is two d10s: a tens die (00-90) and a ones die (0-9)
function rollPercent() {
    rolling = true
    showRollScreen()
    let tens = diceSprites[selected]
    tens.x = 58
    onesDie.setFlag(SpriteFlag.Invisible, false)
    onesDie.x = 102
    onesDie.y = 55
    animation.runImageAnimation(tens, diceArt.d10tensSpin, 60, true)
    animation.runImageAnimation(onesDie, diceArt.d10Spin, 50, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, tens)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, onesDie)
        let tensRoll = randint(0, 9)
        let onesRoll = randint(0, 9)
        let total = tensRoll * 10 + onesRoll
        if (total == 0) {
            // rolling 00 and 0 counts as 100, just like real dice
            total = 100
        }
        let tensFace = diceArt.d10tens.clone()
        tensFace.printCenter("" + tensRoll + "0", 12, 15, image.font8)
        tens.setImage(tensFace)
        let onesFace = diceArt.d10.clone()
        onesFace.printCenter("" + onesRoll, 12, 15, image.font8)
        onesDie.setImage(onesFace)
        let bg = scene.backgroundImage()
        bg.printCenter("= " + total, 85, 1, image.font8)
        rolling = false
    })
}

function roll() {
    if (diceSides[selected] == 100) {
        rollPercent()
    } else {
        rollDie()
    }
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
    if (!rolling) {
        mode = "roll"
        roll()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll" && !rolling) {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## One symbol vs. eight lines @showdialog

Psst. Adventurer. Your roller is finished... but can you *shrink* it?

Hiding in your code are **eight lines** that one single math symbol can
replace. The symbol is `%` — the **remainder operator**. Coders also
call it **modulo**, and it runs on what I call **clock math**.

This is a **side quest**: no new game features. Instead you'll learn
what `%` does, split a number into digits with it, and then make your
wrap-around code *vanish* — same behavior, two lines instead of eight.

Your complete roller is loaded. Press ▶ and check it still rolls!

## Clock math

No typing yet — first, the idea.

What time is **13 o'clock**? Trick question: there's no 13 on a clock.
After 12, the hand wraps around, so 13 o'clock **is** 1 o'clock.

In TypeScript, that wrap is one symbol:

```typescript
13 % 12
```

That's `1`. Read `%` as: **divide away whole groups, tell me what's
LEFT OVER.** 13 holds one whole group of 12, with 1 left over. The
leftover is the answer — that's why it's called the *remainder*
operator.

It is NOT the percent sign from math class. In code, `%` means
remainder. Weird, but true.

## Predict the leftovers

Time to test your clock math. Here are four remainders — all groups of
6 this time. **Predict all four before you peek at the answers below.**

```typescript
7 % 6
20 % 6
6 % 6
4 % 6
```

Got your four guesses? Here come the answers:

- `7 % 6` is **1** — one group of 6, and 1 left over.
- `20 % 6` is **2** — three groups of 6 make 18, and 2 left over.
- `6 % 6` is **0** — an exact fit! Divide away one perfect group and
  *nothing* is left.
- `4 % 6` is **4** — 4 is too small to make even one group of 6, so
  *everything* is left over. The number passes through untouched.

Those last two are the strange ones. Keep them in your pocket — the
whole quest turns on them later.

## Prove it in the playground

Don't take my word for it — make the game do the math.

Click at the end of the very last line of your code — `showSelect()` —
and press **Enter** to make an empty line at the bottom. Then open the
**Game** category, drag the **`splash title`** card, and **drop it on
that new empty line**. Fill its `null` hole so the line reads:

```typescript
game.splash("7 % 6 is " + (7 % 6))
```

The parentheses around `7 % 6` say "do this math first," then `+` glues
the answer onto the words — the same glue sandwich from Level 1.

Press ▶. A message pops up before the menu: does it match your
prediction? Press **A** to dismiss it and the roller runs as normal.

Lost? The lightbulb shows the whole thing.

#### ~ tutorialhint

```typescript
// 100 means the percentile roll: two d10s (a tens die and a ones die)
const diceSides = [4, 6, 8, 10, 12, 20, 100]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20", "d%"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20, diceArt.d10tens]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin, diceArt.d10tensSpin]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13, 12]
const numberY = [15, 12, 12, 12, 12, 12, 12]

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

// extra die that only appears during a percentile roll (the ones die)
let onesDie = sprites.create(diceArt.d10)
onesDie.setFlag(SpriteFlag.Invisible, true)

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
        let roll = randint(1, diceSides[selected])
        let face = diceFaces[selected].clone()
        face.printCenter("" + roll, numberY[selected], 15, image.font8)
        die.setImage(face)
        rolling = false
    })
}

// a percentile roll is two d10s: a tens die (00-90) and a ones die (0-9)
function rollPercent() {
    rolling = true
    showRollScreen()
    let tens = diceSprites[selected]
    tens.x = 58
    onesDie.setFlag(SpriteFlag.Invisible, false)
    onesDie.x = 102
    onesDie.y = 55
    animation.runImageAnimation(tens, diceArt.d10tensSpin, 60, true)
    animation.runImageAnimation(onesDie, diceArt.d10Spin, 50, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, tens)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, onesDie)
        let tensRoll = randint(0, 9)
        let onesRoll = randint(0, 9)
        let total = tensRoll * 10 + onesRoll
        if (total == 0) {
            // rolling 00 and 0 counts as 100, just like real dice
            total = 100
        }
        let tensFace = diceArt.d10tens.clone()
        tensFace.printCenter("" + tensRoll + "0", 12, 15, image.font8)
        tens.setImage(tensFace)
        let onesFace = diceArt.d10.clone()
        onesFace.printCenter("" + onesRoll, 12, 15, image.font8)
        onesDie.setImage(onesFace)
        let bg = scene.backgroundImage()
        bg.printCenter("= " + total, 85, 1, image.font8)
        rolling = false
    })
}

function roll() {
    if (diceSides[selected] == 100) {
        rollPercent()
    } else {
        rollDie()
    }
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
    if (!rolling) {
        mode = "roll"
        roll()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll" && !rolling) {
        mode = "select"
        showSelect()
    }
})

showSelect()
game.splash("7 % 6 is " + (7 % 6))
```

## Digit surgery

Here's where `%` gets sneaky-powerful. What is `74 % 10`?

Groups of ten: 74 holds **seven** of them, with **4** left over. So
`74 % 10` is `4` — the **ones digit falls out**! And the seven groups?
`Math.floor(74 / 10)` hands you `7` — the **tens digit**. `Math.floor`
is new: it **chops off the decimal part** of a number. `74 / 10` is
`7.4`, and floor chops it down to `7`.

Together they're a **number-splitting kit**: `% 10` keeps the bottom
digit, `Math.floor` of the division keeps the top.

Operate on your splash line. Change it to show both halves at once —
title and subtitle, like Level 1:

```typescript
game.splash("ones: " + (74 % 10), "tens: " + Math.floor(74 / 10))
```

Press ▶. Big text: `ones: 4`. Small text: `tens: 7`. You cut 74 in half
with math.

#### ~ tutorialhint

```typescript
// 100 means the percentile roll: two d10s (a tens die and a ones die)
const diceSides = [4, 6, 8, 10, 12, 20, 100]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20", "d%"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20, diceArt.d10tens]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin, diceArt.d10tensSpin]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13, 12]
const numberY = [15, 12, 12, 12, 12, 12, 12]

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

// extra die that only appears during a percentile roll (the ones die)
let onesDie = sprites.create(diceArt.d10)
onesDie.setFlag(SpriteFlag.Invisible, true)

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
        let roll = randint(1, diceSides[selected])
        let face = diceFaces[selected].clone()
        face.printCenter("" + roll, numberY[selected], 15, image.font8)
        die.setImage(face)
        rolling = false
    })
}

// a percentile roll is two d10s: a tens die (00-90) and a ones die (0-9)
function rollPercent() {
    rolling = true
    showRollScreen()
    let tens = diceSprites[selected]
    tens.x = 58
    onesDie.setFlag(SpriteFlag.Invisible, false)
    onesDie.x = 102
    onesDie.y = 55
    animation.runImageAnimation(tens, diceArt.d10tensSpin, 60, true)
    animation.runImageAnimation(onesDie, diceArt.d10Spin, 50, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, tens)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, onesDie)
        let tensRoll = randint(0, 9)
        let onesRoll = randint(0, 9)
        let total = tensRoll * 10 + onesRoll
        if (total == 0) {
            // rolling 00 and 0 counts as 100, just like real dice
            total = 100
        }
        let tensFace = diceArt.d10tens.clone()
        tensFace.printCenter("" + tensRoll + "0", 12, 15, image.font8)
        tens.setImage(tensFace)
        let onesFace = diceArt.d10.clone()
        onesFace.printCenter("" + onesRoll, 12, 15, image.font8)
        onesDie.setImage(onesFace)
        let bg = scene.backgroundImage()
        bg.printCenter("= " + total, 85, 1, image.font8)
        rolling = false
    })
}

function roll() {
    if (diceSides[selected] == 100) {
        rollPercent()
    } else {
        rollDie()
    }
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
    if (!rolling) {
        mode = "roll"
        roll()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll" && !rolling) {
        mode = "select"
        showSelect()
    }
})

showSelect()
game.splash("ones: " + (74 % 10), "tens: " + Math.floor(74 / 10))
```

## Un-gluing your d% roll

Hold on. Tens digit... ones digit... you've met these before!

Scroll up to your `rollPercent` function. In Level 5 you rolled two
d10s and **glued** them into one number:

```typescript
let total = tensRoll * 10 + onesRoll
```

Tens 7, ones 4 → 74. That line is digit surgery **in reverse**:
`* 10 +` glues digits together, and `%` with `Math.floor` pulls them
back apart.

Which raises a sneaky question: did the game even *need* two dice?
Could it roll **one** number and split it instead? Think about it —
then turn the page.

## Two correct designs

**Thought experiment only — don't change your code!** Here's how
`rollPercent` *could* have worked, with one roll and the splitting kit:

```typescript
let total = randint(1, 100)
let tensRoll = Math.floor(total / 10)
let onesRoll = total % 10
```

One `randint`, then surgery. It would mostly work! So why did we build
it with two dice? Two reasons:

- **It matches the real table.** At real D&D games you throw two
  physical d10s and read them together. Our tumbling tens-die and
  ones-die are the fun part.
- **It dodges an edge-case headache.** What are the "tens" of exactly
  100? `Math.floor(100 / 10)` is `10` — and no tens die has a 10 face!
  The faces stop at 90. You'd need extra `if` patches to fake it.

Both designs are **correct**. We picked the one that feels like real
dice. Remember this feeling: real coders choose between working designs
all the time — "we did it this way; you could also do it that way."

## Eight lines of wrap-around

Now for the promised shrinking. Scroll to your button handlers near the
bottom. Inside the **right** button's `if`, read these four lines:

```typescript
selected = selected + 1
if (selected > diceSides.length - 1) {
    selected = 0
}
```

Out loud: *add 1 — and if that falls past the end, snap back to 0.*
The **left** button mirrors it: subtract 1, and below 0, snap to the
last die. Four lines each. **Eight lines** of wrap-around.

But look at what the carousel really is: a **wheel** of 7 dice,
positions 0 through 6. Go past the end, come back around. A wheel that
wraps... where have you seen that before this quest? Say it with me:
**clock math.**

## The one-line wrap

Here's the modulo trick: `(selected + 1) % diceSides.length`.

`diceSides.length` is 7. Walk it with real numbers:

- selected is **2** → `2 + 1` is 3 → `3 % 7` is **3**. Too small for a
  group of 7, so it passes through untouched — the `4 % 6` case!
- selected is **6** (the d%, last die) → `6 + 1` is 7 → `7 % 7` is
  **0**. Exact fit, nothing left — snapped to the front. The `6 % 6`
  case!

One line moves forward AND wraps. In the **right** button handler,
delete all four wrap lines and type the one-liner in their place, so
the whole handler reads:

```typescript
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = (selected + 1) % diceSides.length
    }
})
```

Press ▶, press **A** past your playground popup, then hold **right**.
Scroll clean off the d% and — wrap! — the d4 glides back in.

Lost? The lightbulb shows the whole thing.

#### ~ tutorialhint

```typescript
// 100 means the percentile roll: two d10s (a tens die and a ones die)
const diceSides = [4, 6, 8, 10, 12, 20, 100]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20", "d%"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20, diceArt.d10tens]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin, diceArt.d10tensSpin]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13, 12]
const numberY = [15, 12, 12, 12, 12, 12, 12]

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

// extra die that only appears during a percentile roll (the ones die)
let onesDie = sprites.create(diceArt.d10)
onesDie.setFlag(SpriteFlag.Invisible, true)

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
        let roll = randint(1, diceSides[selected])
        let face = diceFaces[selected].clone()
        face.printCenter("" + roll, numberY[selected], 15, image.font8)
        die.setImage(face)
        rolling = false
    })
}

// a percentile roll is two d10s: a tens die (00-90) and a ones die (0-9)
function rollPercent() {
    rolling = true
    showRollScreen()
    let tens = diceSprites[selected]
    tens.x = 58
    onesDie.setFlag(SpriteFlag.Invisible, false)
    onesDie.x = 102
    onesDie.y = 55
    animation.runImageAnimation(tens, diceArt.d10tensSpin, 60, true)
    animation.runImageAnimation(onesDie, diceArt.d10Spin, 50, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, tens)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, onesDie)
        let tensRoll = randint(0, 9)
        let onesRoll = randint(0, 9)
        let total = tensRoll * 10 + onesRoll
        if (total == 0) {
            // rolling 00 and 0 counts as 100, just like real dice
            total = 100
        }
        let tensFace = diceArt.d10tens.clone()
        tensFace.printCenter("" + tensRoll + "0", 12, 15, image.font8)
        tens.setImage(tensFace)
        let onesFace = diceArt.d10.clone()
        onesFace.printCenter("" + onesRoll, 12, 15, image.font8)
        onesDie.setImage(onesFace)
        let bg = scene.backgroundImage()
        bg.printCenter("= " + total, 85, 1, image.font8)
        rolling = false
    })
}

function roll() {
    if (diceSides[selected] == 100) {
        rollPercent()
    } else {
        rollDie()
    }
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
        selected = (selected + 1) % diceSides.length
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!rolling) {
        mode = "roll"
        roll()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll" && !rolling) {
        mode = "select"
        showSelect()
    }
})

showSelect()
game.splash("ones: " + (74 % 10), "tens: " + Math.floor(74 / 10))
```

## The left button trap

The left button should be the same trick, right?

```typescript
(selected - 1) % diceSides.length
```

**Stop. Trap ahead.** Walk it: selected is **0** (the d4), press left →
`0 - 1` is `-1` → `-1 % 7`. You'd *hope* that wraps to 6, the last
die... **it is NOT 6.** When you feed `%` a **negative** number,
TypeScript's remainder misbehaves — it hands back something unhelpful,
and your carousel breaks on the very first left press.

Negative remainders are gremlins. We don't argue with gremlins. We make
sure they never show up: the number going into `%` must **never go
negative**. Next step: the dodge.

## Step backward by stepping forward

On a wheel of 7, one step **backward** lands you in the exact same spot
as **six steps forward**. Check it on your fingers: positions 0 to 6,
start at 0, count six forward — 1, 2, 3, 4, 5, 6. You're at the last
die. One step back from 0. Same place!

So instead of subtracting 1, we **add** `diceSides.length - 1` — that's
6 — and the number stays positive. No gremlins. Walk it:

- selected is **0** → `0 + 6` is 6 → `6 % 7` is **6**. Wrapped to the
  d%!
- selected is **3** → `3 + 6` is 9 → `9 % 7` is **2**. One group of 7
  divided away — one step back.

Replace the four wrap lines in the **left** button handler so it reads:

```typescript
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = (selected + diceSides.length - 1) % diceSides.length
    }
})
```

Press ▶, dismiss the popup, and press **left** from the d4. The d%
slides in from the left. Backward, by going forward.

Lost? The lightbulb shows the whole thing.

#### ~ tutorialhint

```typescript
// 100 means the percentile roll: two d10s (a tens die and a ones die)
const diceSides = [4, 6, 8, 10, 12, 20, 100]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20", "d%"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20, diceArt.d10tens]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin, diceArt.d10tensSpin]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13, 12]
const numberY = [15, 12, 12, 12, 12, 12, 12]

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

// extra die that only appears during a percentile roll (the ones die)
let onesDie = sprites.create(diceArt.d10)
onesDie.setFlag(SpriteFlag.Invisible, true)

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
        let roll = randint(1, diceSides[selected])
        let face = diceFaces[selected].clone()
        face.printCenter("" + roll, numberY[selected], 15, image.font8)
        die.setImage(face)
        rolling = false
    })
}

// a percentile roll is two d10s: a tens die (00-90) and a ones die (0-9)
function rollPercent() {
    rolling = true
    showRollScreen()
    let tens = diceSprites[selected]
    tens.x = 58
    onesDie.setFlag(SpriteFlag.Invisible, false)
    onesDie.x = 102
    onesDie.y = 55
    animation.runImageAnimation(tens, diceArt.d10tensSpin, 60, true)
    animation.runImageAnimation(onesDie, diceArt.d10Spin, 50, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, tens)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, onesDie)
        let tensRoll = randint(0, 9)
        let onesRoll = randint(0, 9)
        let total = tensRoll * 10 + onesRoll
        if (total == 0) {
            // rolling 00 and 0 counts as 100, just like real dice
            total = 100
        }
        let tensFace = diceArt.d10tens.clone()
        tensFace.printCenter("" + tensRoll + "0", 12, 15, image.font8)
        tens.setImage(tensFace)
        let onesFace = diceArt.d10.clone()
        onesFace.printCenter("" + onesRoll, 12, 15, image.font8)
        onesDie.setImage(onesFace)
        let bg = scene.backgroundImage()
        bg.printCenter("= " + total, 85, 1, image.font8)
        rolling = false
    })
}

function roll() {
    if (diceSides[selected] == 100) {
        rollPercent()
    } else {
        rollDie()
    }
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
        selected = (selected + diceSides.length - 1) % diceSides.length
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = (selected + 1) % diceSides.length
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!rolling) {
        mode = "roll"
        roll()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll" && !rolling) {
        mode = "select"
        showSelect()
    }
})

showSelect()
game.splash("ones: " + (74 % 10), "tens: " + Math.floor(74 / 10))
```

## Count the win

Full playtest — hammer both edges:

- From the **d4**, press left. Wrap to the d%?
- From the **d%**, press right. Wrap to the d4?
- Take a whole lap in each direction. Every die still there, in order?
- Roll a few to prove the rest of the game never noticed the surgery.

Now count. The old wrap-around: four lines per button, **eight lines**
total. The new one: **two**. Same behavior, six lines gone, and each
one-liner *says* what it does — step around the wheel.

That's the modulo trick.

## Clean up the playground

One piece of lab equipment is still out: the digit-surgery `splash` at
the very bottom of your code.

**Delete that whole `game.splash("ones: ...` line** so the file ends
with `showSelect()` again. Side quests leave the roller the way the
main story expects — except the upgrades we meant to keep.

Press ▶ one last time. No popup, straight to the menu, both edges
wrapping like a wheel. Clean.

#### ~ tutorialhint

```typescript
// 100 means the percentile roll: two d10s (a tens die and a ones die)
const diceSides = [4, 6, 8, 10, 12, 20, 100]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20", "d%"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20, diceArt.d10tens]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin, diceArt.d10tensSpin]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13, 12]
const numberY = [15, 12, 12, 12, 12, 12, 12]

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

// extra die that only appears during a percentile roll (the ones die)
let onesDie = sprites.create(diceArt.d10)
onesDie.setFlag(SpriteFlag.Invisible, true)

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(diceNames[selected], 10, 1, image.font8)
    bg.printCenter("A roll again    B back", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
        let roll = randint(1, diceSides[selected])
        let face = diceFaces[selected].clone()
        face.printCenter("" + roll, numberY[selected], 15, image.font8)
        die.setImage(face)
        rolling = false
    })
}

// a percentile roll is two d10s: a tens die (00-90) and a ones die (0-9)
function rollPercent() {
    rolling = true
    showRollScreen()
    let tens = diceSprites[selected]
    tens.x = 58
    onesDie.setFlag(SpriteFlag.Invisible, false)
    onesDie.x = 102
    onesDie.y = 55
    animation.runImageAnimation(tens, diceArt.d10tensSpin, 60, true)
    animation.runImageAnimation(onesDie, diceArt.d10Spin, 50, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, tens)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, onesDie)
        let tensRoll = randint(0, 9)
        let onesRoll = randint(0, 9)
        let total = tensRoll * 10 + onesRoll
        if (total == 0) {
            // rolling 00 and 0 counts as 100, just like real dice
            total = 100
        }
        let tensFace = diceArt.d10tens.clone()
        tensFace.printCenter("" + tensRoll + "0", 12, 15, image.font8)
        tens.setImage(tensFace)
        let onesFace = diceArt.d10.clone()
        onesFace.printCenter("" + onesRoll, 12, 15, image.font8)
        onesDie.setImage(onesFace)
        let bg = scene.backgroundImage()
        bg.printCenter("= " + total, 85, 1, image.font8)
        rolling = false
    })
}

function roll() {
    if (diceSides[selected] == 100) {
        rollPercent()
    } else {
        rollDie()
    }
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
        selected = (selected + diceSides.length - 1) % diceSides.length
    }
})

controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "select") {
        selected = (selected + 1) % diceSides.length
    }
})

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!rolling) {
        mode = "roll"
        roll()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll" && !rolling) {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## Quest complete! @showdialog

You now hold the modulo trick — and the wisdom around it:

- `%` is the **remainder**: divide away whole groups, keep what's left.
  13 o'clock is 1 o'clock — clock math.
- Exact fit leaves **0**; a too-small number passes through
  **untouched**. Those two facts make the wrap work.
- `% 10` and `Math.floor(x / 10)` are a **number-splitting kit** — the
  reverse of your d% glue line.
- `(selected + 1) % diceSides.length` wraps a carousel in **one line**.
- Negative numbers make `%` **misbehave** — so step backward by
  stepping *forward* `length - 1`. Never let a gremlin near your
  remainder.

And you saw two correct designs for the d% roll — ours with two real
dice, and the one-number split. Choosing between them is engineering.

Head back to the map, adventurer. **One quest remains** — did you ever
notice how much `rollDie` and `rollPercent` look alike? There's a rule
about that: *Don't Repeat Yourself...*
