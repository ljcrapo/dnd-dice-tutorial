# D&D Dice Roller — Level 4: Roll animations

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

## Lights, camera... @showdialog

Your Level 3 carousel is already loaded — press ▶ and admire it for a
second.

Right now a roll appears instantly. Where's the drama? A real die
**tumbles** across the table while the whole party holds its breath.
This level adds the tumble.

Here's the secret: a game animation is a **flipbook**. `diceArt` hides
six extra drawings of every die — the same shape turned to six
different angles. Flip through them fast and your eyes see a spinning
die.

This level's quest: tumble... wait for it... **reveal**.

## An array of flipbooks

You've built arrays of numbers (`diceSides`), words (`diceNames`), and
pictures (`diceFaces`). New twist: `diceArt.d4Spin` is an array of
**six images** — the d4's flipbook pages. An array can hold anything,
even other arrays!

Let's line up all six flipbooks in the same order as everything else,
so spot 0 is all things d4. Click at the end of the `diceFaces` line,
press Enter, and type (one long line — arrays can't be dragged from
the toolbox):

```typescript
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
```

Later, `diceSpins[selected]` will hand us the right flipbook — the
same `[selected]` trick you've used all along. Lost? The lightbulb
shows the whole program.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

## Operation: split the roll

No typing this step — a surgeon plans before cutting.

For the tumble to work, things must happen in this exact order:
**set up the screen → start the spin → wait → stop → stamp the
number.**

Now look at `showRoll`. It sets up the screen AND stamps the number,
glued together in one function. There's no gap for the spin to live
in!

The plan: `showRoll` becomes `showRollScreen` and only sets the
stage. The stamping moves into `rollDie`, which becomes the director
of the whole show. Scalpel ready?

## Move out the stamping

First cut. Inside `showRoll`, **delete the last three lines** — the
ones that stamp the number:

```typescript-ignore
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
```

Keep the closing `}`! And don't mourn those lines — you'll rebuild
them inside `rollDie` soon, where they'll run AFTER the spin.

Check: `showRoll` now ends with `die.y = 55`. The lightbulb has the
full program if you're lost.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

## Rename the function

`showRoll` doesn't show a roll anymore — it shows the roll *screen*.
Function names should tell the truth. Change its first line from:

```typescript-ignore
function showRoll(roll: number) {
```

to:

```typescript-ignore
function showRollScreen() {
```

The `roll: number` input is gone too. This function doesn't stamp the
number, so it doesn't need to be handed one.

Check: a red squiggle appears under `showRoll(roll)` down in
`rollDie`! That's TypeScript saying "I can't find anyone named
showRoll." Good eye, TypeScript — we fix that next step.

#### ~ tutorialhint

```typescript-ignore
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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

## rollDie becomes the director

From now on `rollDie` runs the whole show: set the stage → spin →
wait → stop → reveal. Let's start it over. **Replace both lines**
inside `rollDie` so it reads:

```typescript-ignore
function rollDie() {
    showRollScreen()
    let die = diceSprites[selected]
}
```

First it sets the stage. Then it grabs the star of the show — the
selected die's sprite — into a box named `die`, so the next lines can
talk to it. (Yes, `showRollScreen` has its own `die` box. That's
fine: a box made inside a function belongs to that function only.)

Check: red squiggle gone. Press ▶ and roll something — the roll
screen appears, but the die still shows its name. Stage set, no show
yet. Exactly right.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

function rollDie() {
    showRollScreen()
    let die = diceSprites[selected]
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

## Drag in the spin

Time for the headline act. Open the **Animation** category and drag
the **`animate frames`** card into `rollDie` — press Enter at the end
of the `let die` line and **drop it on the empty line** you made.

The editor types:

```typescript-ignore
animation.runImageAnimation(mySprite, [], 500, false)
```

Four inputs, four holes: **which sprite** to animate, the **list of
frames** to flip through, how many **milliseconds** each frame stays
on screen, and whether to **loop**. It's the `animate frames` block,
spelled out.

Check: red squiggle under `mySprite` — the editor doesn't know that
name. We fill every hole next step.

#### ~ tutorialhint

```typescript-ignore
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

function rollDie() {
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(mySprite, [], 500, false)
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

## Fill the four holes

Edit each hole so the line becomes:

```typescript
animation.runImageAnimation(die, diceSpins[selected], 60, true)
```

In order:

- `die` — the sprite we grabbed one line up. Spin THAT one.
- `diceSpins[selected]` — the chosen die's flipbook of frames.
- `60` — flip to the next page every 60 milliseconds. Quick quiz: why
  does a SMALLER number mean a FASTER spin? Because each page leaves
  the screen sooner!
- `true` — loop. When the flipbook runs out of pages, start over.
  Spin forever, until someone says stop.

Press ▶ and roll. IT TUMBLES! ...and never, ever stops. We should
probably learn to stop it.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

function rollDie() {
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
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

## The dramatic pause

How long should the tumble last? On a new line under the animation
line, type:

```typescript
pause(700)
```

`pause` makes **your code** take a nap — 700 milliseconds, which is
0.7 seconds (1000 would be a full second). Here's the cool part: the
animation does NOT nap. Animations run on their own little engine, so
the die keeps spinning while your code snores. Pause only stops YOUR
code. That's our suspense machine.

Check: roll — can you even tell the pause is there? Not yet. The spin
still never ends, because nothing stops it. But your code now waits
0.7 seconds before reaching the end of `rollDie`. Proof arrives next
step.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

function rollDie() {
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    pause(700)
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

## Stop the tumble

Open **Animation** again and drag the **`stop animations`** card onto
an **empty line under** `pause(700)`. You get:

```typescript-ignore
animation.stopAnimation(animation.AnimationTypes.All, mySprite)
```

Two holes this time: **what kind** of animation to stop, and **which
sprite** to stop it on. Change `All` to `ImageAnimation` (we only
started a frame animation, so let's stop exactly that kind) and
`mySprite` to `die`:

```typescript
animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
```

Check: press ▶ and roll. Tumble... freeze! It stops on a random
mid-spin picture after 0.7 seconds — there's your pause, proven. No
number yet, though. Reveal time.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

function rollDie() {
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    pause(700)
    animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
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

## The reveal

Bring back the stamping — the three lines you cut out earlier, plus
the roll itself. Under the stop line, type these four lines:

```typescript
let roll = randint(1, diceSides[selected])
let face = diceFaces[selected].clone()
face.printCenter("" + roll, numberY[selected], 15, image.font8)
die.setImage(face)
```

Roll the number, clone a clean face, stamp the roll on it (the same
clone-and-stamp trick as the name labels in Level 3), and hand the
stamped face to the sprite.

Hold on — we rolled the number AFTER the spin! Does rolling late
change your luck? Nope. `randint` takes a microsecond whenever it
runs; the tumble is pure theater. Lots of real games fake suspense
exactly like this.

Check: ▶, roll — tumble, freeze, NUMBER! It works!

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

function rollDie() {
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    pause(700)
    animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
    let roll = randint(1, diceSides[selected])
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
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

## The "do not disturb" sign

Now try to break it: roll, then hammer **A** during the tumble. Every
press starts ANOTHER `rollDie` while the first one is still napping —
spins and stamps pile on top of each other. Chaos!

The fix is a sign that says "rolling in progress — do not disturb."
On the empty line ABOVE `function rollDie()`, type:

```typescript
let rolling = false
```

It lives OUTSIDE the function so the button events can read it too.
Now hang the sign: inside `rollDie`, add `rolling = true` as the
**first** line (above `showRollScreen()`), and `rolling = false` as
the **last** line (below `die.setImage(face)`).

Check: play — nothing changed yet. The sign is painted, but nobody
reads it. The buttons learn to read next.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    pause(700)
    animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
    let roll = randint(1, diceSides[selected])
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
    rolling = false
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

## Teach A to read the sign

Scroll to the **A** button event. Click at the end of its
`function () {` line and press Enter to make an empty line. Open
**Logic**, drag the **`if`** card, and **drop it on that empty
line**. Change its `true` hole to `!rolling` — the `!` means **NOT**,
so it reads "if NOT rolling."

Now move the two old lines inside: select `mode = "roll"` and
`rollDie()`, cut them (Ctrl+X), click the empty line between the
if's braces, and paste (Ctrl+V). The event should be:

```typescript-ignore
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!rolling) {
        mode = "roll"
        rollDie()
    }
})
```

Check: ▶, roll, and hammer **A** mid-tumble. Ignored! The sign works.
(After the reveal, A rolls again like before — `rolling` is false by
then.)

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    pause(700)
    animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
    let roll = randint(1, diceSides[selected])
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
    rolling = false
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
        rollDie()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})

showSelect()
```

## Teach B to read the sign

Button **B** can cause trouble too: press it mid-tumble and the game
jumps back to the menu while a spin is still running. B already
checks one thing — `mode == "roll"`. Now it must check TWO things at
once.

Open **Logic** and drag the **`and`** card onto an empty line inside
the B event (press Enter at the end of the `if` line to make one).
You get:

```typescript-ignore
true && true
```

`&&` means **and**: the whole thing is true only when BOTH sides are
true. Edit the left `true` to `mode == "roll"` and the right one to
`!rolling`. Then select your whole `mode == "roll" && !rolling`, cut
it (Ctrl+X), select the old `mode == "roll"` inside the if's
parentheses, and paste over it (Ctrl+V). Delete the leftover empty
line. The if now reads:

```typescript-ignore
    if (mode == "roll" && !rolling) {
```

"If we're on the roll screen AND not mid-tumble." Check: B does
nothing during a tumble, and still goes back after the reveal.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    pause(700)
    animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
    let roll = randint(1, diceSides[selected])
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
    rolling = false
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
        rollDie()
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

## Experiment: slow-motion dice

Two numbers control all the drama. Mess with both:

- In `runImageAnimation`, change the `60` to `200` and roll. Each
  flipbook page lingers — a slow-motion tumble where you can see
  every single angle.
- Change `pause(700)` to `pause(2000)` and roll. TWO full seconds of
  agony before the reveal.

Which number changes the spin speed, and which changes how long the
suspense lasts? When you've suffered enough, change them **back to
60 and 700**.

#### ~ tutorialhint

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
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

function showRollScreen() {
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
}

let rolling = false
function rollDie() {
    rolling = true
    showRollScreen()
    let die = diceSprites[selected]
    animation.runImageAnimation(die, diceSpins[selected], 60, true)
    pause(700)
    animation.stopAnimation(animation.AnimationTypes.ImageAnimation, die)
    let roll = randint(1, diceSides[selected])
    let face = diceFaces[selected].clone()
    face.printCenter("" + roll, numberY[selected], 15, image.font8)
    die.setImage(face)
    rolling = false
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
        rollDie()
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

## Level complete! @showdialog

Your dice TUMBLE now. Look at everything you learned:

- An animation is a **flipbook** — an array of images flipped fast.
  And arrays can hold anything, even flipbooks.
- `animation.runImageAnimation(sprite, frames, ms, loop)` starts one;
  animations run on their own while `pause` naps your code. That gap
  is where suspense lives.
- `animation.stopAnimation(...)` freezes the show.
- A **guard variable** (`rolling`) plus `!` (NOT) and `&&` (AND)
  stops button-mashers from wrecking your game. Real games use this
  trick everywhere.

One die is still missing — the weirdest one in all of D&D. It doesn't
even exist as one die: you roll TWO dice and read them together. The
**d%** awaits. Final level!

**[▶ Start Level 5](https://arcade.makecode.com/#tutorial:https://makecode.com/_6a63ULf24H3R)**
