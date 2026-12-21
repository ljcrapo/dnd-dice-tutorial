# D&D Dice Roller — Side Quest: Where Variables Live

### @explicitHints true

```package
dnd-dice-art=github:ljcrapo/dnd-dice-art#v0.0.1
```

```template
// D&D Dice Roller
// Your code from Level 4 — keep going!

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

## A side quest appears! @showdialog

Psst. Adventurer. Close the dungeon door — this is a **side quest**.

No new features today. Instead, a mystery hiding in your own file.
Look closely at your Level 4 roller: there are **two** variables named
`die`. One lives in `showRollScreen`. One lives in `rollDie`. Same
name, twice!

How is that not total chaos? When the code says `die`, which box does
it mean?

The answer: every variable has a **home**. Today you'll learn where
variables live, who can see them, and the spooky thing that happens
when two boxes share a name.

Press ▶ and check the roller still works. Then let's investigate.

## Every variable has a home

No typing this step — detective work only.

Every time you write `let`, you build a labeled box. Here's the rule
nobody told you: **that box is not everywhere.**

A box exists from the line where it's **born** to the **closing `}`**
of the braces it was born inside. When the code reaches that `}`, the
box vanishes. Outside those braces, it never existed at all.

Coders call a variable's home its **scope**. Think of braces `{ }` as
the walls of a house: a box born inside the walls lives inside the
walls.

So the question for every variable in your file is: **which braces
was it born in?**

## Watch three boxes vanish

Find `rollDie` in your code and read it like a detective:

```typescript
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
```

Count the `let`s: three boxes — but look **where** each is born.
`die` is born directly between rollDie's braces. `roll` and `face`
are born one level **deeper**: inside the helper function's braces,
the ones inside `control.runInParallel(...)`.

Braces inside braces work like a **room inside a house** — same rule,
smaller walls. `roll` and `face` are born in the room, so they vanish
at the room's closing `}`. `die` is born out in the house, so it
lasts longer. Either way, all three are **local** variables, and when
the roll finishes... poof. All three boxes are gone. Next time you
press A, they're born again, brand new.

Bonus secret: code in the room can see boxes born out in the house.
That's how the helper uses `die` — born before the room started — to
stop the spin and stamp the number on the face. The room sees out;
the outside can't see in.

Notice `rolling` has **no** `let` here — rollDie didn't build that box,
it's reaching into one born somewhere else. More on that soon.

## The two strangers named die

Now the mystery. This exact line appears **twice** in your file:

```typescript
let die = diceSprites[selected]
```

Once inside `showRollScreen`'s braces. Once inside `rollDie`'s braces.

Different houses — so these are **two completely different boxes**.
Same name, zero connection. Like two kids named Alex in two different
classrooms: when the teacher in room 1 says "Alex!", the Alex in room
2 doesn't even look up.

If rollDie changed its `die`, showRollScreen's `die` wouldn't notice.
They're strangers who happen to share a name. That's why your game
isn't chaos: each `die` only means something **inside its own walls**.

## Prove the wall is real

Don't take my word for it — poke the wall.

Scroll to the **very bottom** of your file, below the `showSelect()`
line. Out here you're outside **every** brace. On a new empty line,
type:

```typescript
game.splash("" + roll)
```

**Red squiggle!** Hover over `roll` and the editor tells you: it
cannot find the name `roll`. Of course it can't — `roll` lives deep
inside: in the room (the helper's braces) inside the house (rollDie's
braces), and you're standing outside both. From out here, that box
does not exist.

The editor isn't being mean. It's enforcing the home rule so your
variables can't leak everywhere.

Experiment over: **delete the whole line** you typed. Side quest rule —
we leave the roller exactly how we found it.

Lost? The lightbulb shows the whole thing (test line already deleted).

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

## Why some boxes live at the top

So why aren't **all** variables locals? Look at the top of your file,
outside every brace:

```typescript
let selected = 0
let mode = "select"
```

...and a bit further down, also outside everything:

```typescript
let rolling = false
```

Born outside **all** braces, their home is the **whole file**. Coders
call these **global** variables.

Here's the trick: the walls work **one way**, like one-way glass. Code
inside braces can see **out** to the whole file — but code outside
can't see **in**. That's why rollDie could use `rolling` and
`selected` without a `let`: it looked out the window and found them.

And `selected` *has* to live up top. Count who needs it: the left
button changes it, the right button changes it, `game.onUpdate` reads
it, `rollDie` reads it, `showRollScreen` reads it. Five different
houses! It must live where **all** of them can see it: outside every
wall.

## Born as deep as possible

So when do you make a variable global, and when local? Coders follow
one rule of thumb: **give each box the smallest home that works.**

- Only **one** function needs it? Born inside that function. That's
  why `roll` and `face` are locals — nobody outside rollDie ever needs
  them.
- **Several** functions need it? It has to move out to the top, like
  `selected`, `mode`, and `rolling`.

Why not make everything global and never worry again? Because a
global box can be changed by **any** line in the whole file. If `roll`
were global, some distant code could scribble on it between the roll
and the announcement — and you'd hunt that bug for hours. Fewer
global boxes means fewer ways for faraway code to mess with your
stuff.

No typing this step. Next step, we break something. On purpose.

## The shadow clone

Time for the spookiest scope trick. Find your A button event:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!rolling) {
        mode = "roll"
        rollDie()
    }
})
```

That `if (!rolling)` is your button-mash guard from Level 4: no new
roll while a tumble is running.

Prediction time: what happens if we add `let rolling = false` on a new
line **above** the `if`, inside the braces? Will the editor complain?
Will the guard still work? Decide first.

Now try it — add the line so the event reads:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let rolling = false
    if (!rolling) {
        mode = "roll"
        rollDie()
    }
})
```

No red squiggle! Press ▶, pick a die, press A — then **mash A during
the tumble**. The guard is dead. Rolls restart mid-tumble, the die
goes haywire.

Here's why: your new inner `rolling` box **shadows** the outer one.
Inside these braces, the name `rolling` now means the inner box — and
the inner box is **always false**. The outer box still exists (rollDie
still flips it to true), but it's hidden behind the clone. The `if`
never sees it again.

Lost? The lightbulb shows the whole thing — shadow included.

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
    let rolling = false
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

## Banish the shadow

**Delete the `let rolling = false` line** you added. The event goes
back to exactly:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!rolling) {
        mode = "roll"
        rollDie()
    }
})
```

Press ▶ and mash A during a tumble again. The presses bounce off — the
guard lives! With the clone gone, the name `rolling` points back to
the outer box, the real one rollDie flips to true.

The lesson, and it's a big one: **never `let` a name that already
exists outside your braces.** TypeScript allows it without a single
complaint — and that's exactly why shadowing is sneaky. No squiggle,
no warning, the code *looks* right... and a guard quietly dies.
Remember: `let` always builds a **new** box. If you mean a box that
already exists, write the name with no `let`.

Lost? The lightbulb shows the whole thing.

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

## Four loops, one letter

One more place scope quietly saves you. Search your file for this
pattern:

```typescript
for (let i = 0; i < diceSprites.length; i++) {
```

Count them: **four** loops use a counter named `i` — the sprite
builder at the top, one in `showSelect`, one in `showRollScreen`, one
in `game.onUpdate`. Four `let i`s, same name, no shadow disaster,
no chaos.

Now you know why: a counter born in a `for` loop's parentheses lives
**only inside that loop**. Four loops, four separate little boxes,
each one vanishing at its loop's closing `}`. They can all be named
`i` because they never meet — four more Alexes in four more
classrooms.

That's also why you can't use `i` on the line *after* a loop: by then,
the box is gone.

## Scope check: predict!

No typing — a lightning round on your real file. For each question,
**decide your answer before reading past it.**

**Question 1.** Inside `game.onUpdate`, could a line read `selected`?

...decided? **Yes.** `selected` is born outside all braces, and inside
code sees out through the one-way glass. In fact the `target` line in
there already uses it.

**Question 2.** At the bottom of the file, after `showSelect()`, would
`bg.fill(3)` work?

...decided? **No** — red squiggle. `bg` is born inside `showSelect`'s
braces. Outside that house, there is no `bg`.

**Question 3.** In rollDie's line
`let roll = randint(1, diceSides[selected])` — which name is local and
which is global?

...decided? `roll` is **local** (born right here, in the helper's
room inside rollDie — as deep as homes get in this file).
`selected` is **global** (born at the top, seen through the window).

**Bonus hunt.** `die` isn't the only name living double lives. Can you
find the other same-name strangers? (Hint: `showSelect` and
`showRollScreen` each have a `bg`... and check the top loop against
rollDie for a `face`.)

## Quest complete! @showdialog

You've mapped where every variable in your roller lives. The secret
knowledge you carry out:

- **Scope**: a `let` box lives from its birth line to the closing `}`
  of the braces it was born in — then it vanishes.
- **Globals** (born outside all braces, like `selected`, `mode`,
  `rolling`) live at the top because many functions need to see them.
- **Locals** (like `roll`, `face`, and both `die`s) stay private —
  give every box the smallest home that works.
- **Shadowing**: re-`let`ting an outside name builds a hidden clone
  and quietly breaks things. TypeScript won't warn you. Now you will.
- Loop counters named `i` live only in their own loop — that's why
  four of them coexist in peace.

And your code? Byte-for-byte the same as when you walked in. That's
the mark of a true scope wizard: you now understand every wall in the
castle without moving a single stone.

**Side quest complete!** Head back to the map to continue the main
story.
