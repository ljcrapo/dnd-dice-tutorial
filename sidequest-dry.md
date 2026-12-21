# D&D Dice Roller — Side Quest: Don't Repeat Yourself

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

## Side quest: the coder's second job @showdialog

One last side quest, adventurer — and this one is different.

Your dice roller is **done**. All seven dice, spinning animations, the
legendary d%. Press ▶ and admire it. Nothing is broken. Nothing is
missing.

So what's left? Here's a pro secret: after "it works," coders have a
**second job** — making the code **clean**. Today you'll do what the
pros call **refactoring**: changing the code *without changing the
game at all*.

Sounds backwards, right? Edit a bunch of code and the game stays
exactly the same? That's the whole sport. Let's play.

## Spot the twins

No typing yet — detective work first. Scroll to `showSelect` and
`showRollScreen` and read how each one **starts**:

```typescript
// showSelect begins:
let bg = scene.backgroundImage()
bg.fill(15)
bg.printCenter("Pick your die", 10, 1, image.font8)

// showRollScreen begins:
let bg = scene.backgroundImage()
bg.fill(15)
bg.printCenter(diceNames[selected], 10, 1, image.font8)
```

And look lower — each one also prints a footer at the bottom:

```typescript
bg.printCenter("< > choose    A roll", 105, 1, image.font5)
bg.printCenter("A roll again    B back", 105, 1, image.font5)
```

It's the same four-move dance, twice: **grab** the background, **fill**
it black, **title** at height 10, **footer** at height 105. Same fill,
same positions, same colors, same fonts. The *only* difference is the
words. These functions are twins.

## The trap with a name

Why is copy-pasted code a trap? Imagine you decide the background
should be dark blue instead of black. You'd have to change `fill(15)`
in **two** places. Miss one, and you've made the sneakiest kind of
bug: a game that's blue on one screen and black on the other, and only
when you flip between them do you notice.

Twins drift apart. Every copy is one more place to forget.

Pro coders hate this so much the rule has a name: **DRY** — **D**on't
**R**epeat **Y**ourself. Each idea should live in **one** place in
your code.

The fix is a move you already know: when the same lines appear twice,
**pull them out into a function**, and turn the parts that *differ*
into inputs. The title differs. The footer differs. Everything else is
identical. That's our blueprint. Let's build it.

## Build the helper

Click on the empty line **above** `function showSelect()` and type
this new function (leave one blank line between it and `showSelect`):

```typescript
function drawScreen(title: string, footer: string): Image {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(title, 10, 1, image.font8)
    bg.printCenter(footer, 105, 1, image.font5)
    return bg
}
```

Decode the first line, piece by piece:

- `title: string, footer: string` — **two inputs**, both strings. Not
  a coincidence: two inputs because exactly **two things differed**
  between the twins.
- `: Image` after the parentheses — the return promise, same as
  `rollDie(): number` from the Functions side quest. This function
  hands back an **Image**.
- `return bg` — hands the background canvas back, so whoever called
  can **keep drawing on it**. Remember that; it matters next step.

Press ▶. The game is unchanged — nobody *calls* `drawScreen` yet. We
built the machine; now we wire it in.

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

function drawScreen(title: string, footer: string): Image {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(title, 10, 1, image.font8)
    bg.printCenter(footer, 105, 1, image.font5)
    return bg
}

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

## Rewire showSelect

Time to make `showSelect` use the helper. In `showSelect`, **delete
these three lines** at the top:

```typescript
let bg = scene.backgroundImage()
bg.fill(15)
bg.printCenter("Pick your die", 10, 1, image.font8)
```

...and in their place, type **one** line, so the function starts:

```typescript
function showSelect() {
    let bg = drawScreen("Pick your die", "< > choose    A roll")
    bg.drawRect(60, 35, 40, 40, 1)
```

Read the new line: `drawScreen` grabs, fills, titles, *and* prints the
footer — then **returns** the background, and `let bg =` catches it.
That's why the helper returns the image: `drawRect` (the highlight box,
unique to this screen) still needs a canvas to draw on.

Press ▶. The select screen looks right — but sharp eyes will notice we
left a spare part behind: the old footer line below `drawRect` prints
`"< > choose    A roll"` a **second** time, in the exact same spot.
Same pixels twice, so you can't see it. It's repetition, though, and
this quest is about hunting that down. Next step: remove it.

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

function drawScreen(title: string, footer: string): Image {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(title, 10, 1, image.font8)
    bg.printCenter(footer, 105, 1, image.font5)
    return bg
}

function showSelect() {
    let bg = drawScreen("Pick your die", "< > choose    A roll")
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

## Delete the double footer

**Delete this whole line** from `showSelect` (it's right under the
`drawRect` line):

```typescript
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
```

The finished function reads:

```typescript
function showSelect() {
    let bg = drawScreen("Pick your die", "< > choose    A roll")
    bg.drawRect(60, 35, 40, 40, 1)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}
```

One sneaky detail before you run it. In the **old** code, the footer
printed *after* the rectangle. Now the helper prints it *before* the
rectangle. The drawing order changed! Does it matter? No — the footer
and the rectangle don't overlap, so the screen comes out
pixel-for-pixel the same. Refactoring is allowed to shuffle the
*insides* around, as long as the *result* doesn't change.

Press ▶ and stare hard at the select screen. Title, highlight box,
gliding dice, footer. **Exactly** the same as before — and that's the
refactorer's victory condition. If you can't tell anything happened,
you did it perfectly.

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

function drawScreen(title: string, footer: string): Image {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(title, 10, 1, image.font8)
    bg.printCenter(footer, 105, 1, image.font5)
    return bg
}

function showSelect() {
    let bg = drawScreen("Pick your die", "< > choose    A roll")
    bg.drawRect(60, 35, 40, 40, 1)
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

## Rewire the other twin

`showRollScreen`'s turn. **Delete its first four lines** — the whole
dance:

```typescript
let bg = scene.backgroundImage()
bg.fill(15)
bg.printCenter(diceNames[selected], 10, 1, image.font8)
bg.printCenter("A roll again    B back", 105, 1, image.font5)
```

...and replace them with **one** line, so the function reads:

```typescript
function showRollScreen() {
    drawScreen(diceNames[selected], "A roll again    B back")
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, i != selected)
    }
    let die = diceSprites[selected]
    die.x = 80
    die.y = 55
}
```

Spot the difference from `showSelect`: **no `let bg =`** this time.
This screen has no rectangle — nothing extra to draw — so we don't
need the canvas the helper hands back. Ignoring a return value is
allowed: the helper still does all its drawing, and the returned image
politely goes unclaimed. (Also notice the title input isn't a plain
string — it's `diceNames[selected]`. Any code that *makes* a string
fits in a string slot.)

Press ▶. Pick a die, press **A**. Title, spin, result, footer — the
roll screen is identical. Try the d% too: twin dice, `= total`, all
still perfect.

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

function drawScreen(title: string, footer: string): Image {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(title, 10, 1, image.font8)
    bg.printCenter(footer, 105, 1, image.font5)
    return bg
}

function showSelect() {
    let bg = drawScreen("Pick your die", "< > choose    A roll")
    bg.drawRect(60, 35, 40, 40, 1)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    drawScreen(diceNames[selected], "A roll again    B back")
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

## Count the win

No typing — tally the loot.

Before this quest, the opening dance was written out **twice**: four
lines in `showSelect`, four in `showRollScreen`. Now it exists in
**one** place — inside `drawScreen` — and the twins each shrank to a
single line that says *which words* to use.

Play the whole game once to be sure: flip through the dice, roll a
d20, roll the d%, press **B** to go back. Every screen behaves exactly
like it did before you touched anything. Eight edited lines, zero
visible changes. A perfect refactor.

But wait — if nothing changed, what did we actually *win*? Next step
proves it. Dramatically.

## The payoff: one edit, every screen

Here's what DRY buys you. In `drawScreen` — and **only** there —
change the fill line to color 12:

```typescript
    bg.fill(12)
```

Press ▶. The select screen: **purple**. Press A — the roll screen:
**purple**. The d% screen: **purple**. Every screen in the game
changed its background at once, from **one** edit.

Before this quest, that recolor meant hunting down two `fill(15)`
lines and praying you found them both. Miss one and you'd ship a game
that's purple on one screen and black on another. Now there's exactly
one dial to turn. *That* is why coders keep their code DRY.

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

function drawScreen(title: string, footer: string): Image {
    let bg = scene.backgroundImage()
    bg.fill(12)
    bg.printCenter(title, 10, 1, image.font8)
    bg.printCenter(footer, 105, 1, image.font5)
    return bg
}

function showSelect() {
    let bg = drawScreen("Pick your die", "< > choose    A roll")
    bg.drawRect(60, 35, 40, 40, 1)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    drawScreen(diceNames[selected], "A roll again    B back")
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

## Back to black

Purple proved the point, but side quests leave the game the way they
found it. In `drawScreen`, change the fill back:

```typescript
    bg.fill(15)
```

Press ▶ — black backgrounds everywhere, restored with one edit. (Of
course it was one edit. That's the whole point now.)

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

function drawScreen(title: string, footer: string): Image {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter(title, 10, 1, image.font8)
    bg.printCenter(footer, 105, 1, image.font5)
    return bg
}

function showSelect() {
    let bg = drawScreen("Pick your die", "< > choose    A roll")
    bg.drawRect(60, 35, 40, 40, 1)
    onesDie.setFlag(SpriteFlag.Invisible, true)
    for (let i = 0; i < diceSprites.length; i++) {
        diceSprites[i].setFlag(SpriteFlag.Invisible, false)
        diceSprites[i].setImage(labeledFaces[i])
        diceSprites[i].y = 55
    }
}

function showRollScreen() {
    drawScreen(diceNames[selected], "A roll again    B back")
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

## The one that got away

No typing — one last piece of refactoring wisdom.

Scroll into `rollPercent` and look near the bottom. There it is
again...

```typescript
let bg = scene.backgroundImage()
bg.printCenter("= " + total, 85, 1, image.font8)
```

Another `scene.backgroundImage()`! Should we hunt this one down too?

Look closer. **No** — this one is not a twin. It doesn't fill the
screen or draw a title; it grabs a *fresh* grip on the background in
the **middle** of the function, after the dice have already stopped,
to stamp the `= total` under them. Different job, different moment.
Squeezing it into `drawScreen` would make the helper *worse*: a
"draw a whole screen" function with a weird "sometimes also print a
total" bolted on.

DRY means don't repeat an **idea** — not "make everything that looks
vaguely similar share code." Knowing when **not** to refactor is a
skill too, and you now have it.

## Quest complete! @showdialog

You refactored like a professional. The recipe, for your spellbook:

1. **Find the twins** — the same lines living in two places.
2. **Name the differences** — they become the **parameters**
   (`title`, `footer`).
3. **Return what callers still need** — `drawScreen` hands back `bg`
   so `showSelect` can keep drawing its rectangle.
4. **Victory condition:** run the game, and *nothing visibly
   changes*.

And the rule behind it all: **DRY — Don't Repeat Yourself.** One idea,
one place. Your purple experiment proved why: one edit now repaints
the entire game.

That was the **final side quest**. Your dice roller isn't only
finished — it's *clean*, and that's a thing most finished code never
gets to be. Roll a d20 for your adventure so far... natural 20.

Head back to the map, adventurer. The table is waiting.
