# D&D Dice Roller

### @activities true
### @hideToolbox true

```customts
//ART_GOES_HERE
```

```template
// D&D Dice Roller
// Your code goes here!
```

## Roll a d6

### Welcome, adventurer! @showdialog

Let's build a **D&D dice roller**! When it's done it will have a scrolling
menu of dice, tumbling roll animations, and even the famous **d%**
percentile roll.

You already know block coding. This time you'll write **TypeScript** —
the text language that blocks secretly turn into. Every block you've ever
used is just text underneath!

We'll build it in levels, and every level ends with a program you can
actually play. Level 1: roll one six-sided die.

### Say hello

In blocks you would drag out a block. In TypeScript you **call a
function**: type its name, then put the details inside parentheses.
Delete the comment in the editor and type this:

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")
```

The quotes make **text** (coders call it a *string*). The commas separate
the two lines of the message. When you're done, look at the simulator —
your title screen is up!

### Listen for the button

You know the `on button A pressed` block. This is exactly the same thing
in TypeScript. Add it **under** your splash line:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {

})
```

The `function () { }` part is the container — anything you type between
the `{` and `}` runs when **A** is pressed, just like code snapped inside
a block.

### Roll the die!

Time for the dice magic: a **random number**. In blocks this is the
`pick random 1 to 6` block. Type these two lines **inside** the
`{ }` of your button event:

```typescript
let roll = randint(1, 6)
game.splash("You rolled " + roll + "!")
```

`let roll =` makes a **variable** and stores the random number in it.
The `+` glues the number into the message. Press **A** in the simulator
and roll a few times!

### Level complete! @showdialog

You just wrote real TypeScript: a **function call**, an **event**, a
**variable**, and a **random number**. That's a whole dice roller in 5
lines!

But a real D&D set has more than one die. Next level: a menu to pick
**any** die.

## Pick your die

### The plan @showdialog

D&D uses six main dice: **d4, d6, d8, d10, d12 and d20** (the number is
how many sides). Our program needs two screens:

- :search: **Select mode** — choose your die with ◀ ▶
- :game: **Roll mode** — press **A** to roll it

Let's go!

### A list of dice

Delete your splash line at the top (keep the button event — we'll fix it
soon). At the very top of your program, make a **list** (an *array*) of
every die size, and two variables to remember what's going on:

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"
```

`diceSides[0]` is 4, `diceSides[1]` is 6... computers count from **0**!
`selected` remembers which die is picked, and `mode` remembers which
screen we're on. `const` is like `let`, but for things that never change.

### Draw the select screen

Let's draw our own screen. `scene.backgroundImage()` gives us the whole
display to draw on, and `printCenter` prints text centered. Add this
**function** (your own custom block!) under your variables:

```typescript
function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 15, 1, image.font8)
    bg.printCenter("d" + diceSides[selected], 50, 5, image.font12)
    bg.printCenter("< > choose    A roll", 100, 1, image.font5)
}
```

The numbers in `printCenter` are: how far down the screen, the color, and
the font size. `fill(15)` paints the whole screen black first.

Then add this at the very **bottom** of the program so the screen draws
when the game starts:

```typescript
showSelect()
```

### Scroll left and right

Now make ◀ and ▶ change `selected`. Add these two events:

```typescript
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
```

The inner `if` makes the list **wrap around**: scroll left past the d4
and you land on the d20. Try it in the simulator!

### Roll the chosen die

Add a screen for showing a roll, and a function that does the rolling.
Notice `randint(1, diceSides[selected])` — the biggest roll is whatever
die you picked!

```typescript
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
```

The `(roll: number)` part means this function needs to be told which
number to show — like a block with an input slot.

### Wire up A and B

Replace everything **inside** your **A** button event with this:

```typescript
mode = "roll"
rollDie()
```

And add a **B** button event that goes back to the menu:

```typescript
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll") {
        mode = "select"
        showSelect()
    }
})
```

### Level complete! @showdialog

Play it! Scroll with ◀ ▶, roll with **A**, go back with **B**. You used
an **array**, **if statements**, and wrote your own **functions**.

It works... but it's all text. Next level: real **dice sprites**!

## Dice sprites

### Art time @showdialog

Good news: pixel art for every die is already packed into this tutorial,
inside a toolbox called `diceArt`. There's a triangle **d4**, a square
**d6**, a diamond **d8**, a kite-shaped **d10**, a pentagon **d12** and a
hexagon **d20**.

Your job: turn the boring text menu into a **carousel** of dice sprites
that slides sideways. Let's go!

### Three more lists

Add these under your `diceSides` line — the dice names, their pictures,
and where on each shape text looks centered (a triangle has more room
near the bottom!):

```typescript
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]
```

See how all the lists line up? Spot 0 is everything about the d4, spot 1
is everything about the d6...

### Make the sprites

Now create one **sprite** per die, with its name printed right on its
face. Add this under your `mode` variable:

```typescript
let diceSprites: Sprite[] = []
let labeledFaces: Image[] = []
for (let i = 0; i < diceFaces.length; i++) {
    let face = diceFaces[i].clone()
    face.printCenter(diceNames[i], labelY[i], 15, image.font5)
    labeledFaces.push(face)
    diceSprites.push(sprites.create(face))
}
```

The `for` loop is the `repeat` block's big sibling: it runs once for each
die, with `i` counting 0, 1, 2... `clone()` copies the picture so we can
print on the copy without ruining the original.

### A new select screen

**Replace** your whole `showSelect` function with this version. Instead
of printing a die name, it shows every die sprite and draws a white box
where the chosen one will sit:

```typescript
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
```

### Make it slide

Here's the carousel trick. Every frame, each die figures out where it
**should** be (`target`) — the chosen die at the center, the others
spaced out beside it — and slides 30% of the way there. That little
`* 0.3` is what makes the movement feel smooth instead of teleporty.

Add this near the bottom, above `showSelect()`:

```typescript
game.onUpdate(function () {
    if (mode == "select") {
        for (let i = 0; i < diceSprites.length; i++) {
            let target = 80 + (i - selected) * 40
            let s = diceSprites[i]
            s.x = s.x + (target - s.x) * 0.3
        }
    }
})
```

Now **delete** the two `showSelect()` calls inside your ◀ and ▶ events —
the carousel redraws itself, so they're not needed anymore. Try
scrolling!

### Rolls get sprites too

**Replace** your whole `showRoll` function with this one. It hides every
die except the chosen one, parks it in the center, and prints the roll
right on its face:

```typescript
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
```

`i != selected` means "not the chosen one" — so that flag hides everyone
else.

### Level complete! @showdialog

Look at that carousel glide! You learned **sprites**, **loops**,
**image cloning**, and a smooth-movement trick real game developers use.

But the roll just... appears. Dice are supposed to **tumble**. Next
level: animation!

## Roll animations

### Lights, camera... @showdialog

`diceArt` also hides a **sprite sheet** for every die — the same shape
drawn at six different angles. Flip through them fast and the die looks
like it's spinning. That's all a game animation is: a flipbook!

### The spin frames

Add one more list under `diceFaces` — each die's stack of animation
frames:

```typescript
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
```

### Split the roll screen

We need the "set up the screen" part separate from the "show the number"
part, so the tumble can happen in between. **Replace** `showRoll` and
`rollDie` with this:

```typescript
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
```

`runImageAnimation` flips through the frames every 60 milliseconds,
`pause(700)` lets it tumble for 0.7 seconds, then we stop it and stamp
the result on the face.

### Don't interrupt!

What if someone hammers **A** mid-tumble? The `rolling` variable is our
"do not disturb" sign — now make the buttons respect it. Change your
**A** event to:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!rolling) {
        mode = "roll"
        rollDie()
    }
})
```

And change the `if` line in your **B** event to:

```typescript-ignore
    if (mode == "roll" && !rolling) {
```

`!` means **not**, and `&&` means **and** — "if we're on the roll screen
AND not mid-tumble."

### Level complete! @showdialog

Roll something — it tumbles! You used **sprite-sheet animation**,
**pause**, and a guard variable, which is a real trick for stopping
buttons from breaking your game.

One die is still missing... the weirdest one in D&D. Final level!

## The percentile die

### The legendary d% @showdialog

How do you roll a number from 1 to 100? With **two** ten-sided dice
rolled together! One die shows the **tens** (00, 10, 20... 90) and the
other shows the **ones** (0–9). Add them up: 70 + 4 = **74**.

And the secret rule: rolling **00 and 0 counts as 100**!

Let's add it — this level uses everything you've learned.

### Add d% to every list

Give the percentile die a spot in every list. We'll use `100` as its
size, and `diceArt.d10tens` — a pink d10 — as its picture. **Replace**
your six `const` lists at the top with:

```typescript
const diceSides = [4, 6, 8, 10, 12, 20, 100]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20", "d%"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20, diceArt.d10tens]
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin, diceArt.d10tensSpin]
const labelY = [17, 13, 13, 12, 13, 13, 12]
const numberY = [15, 12, 12, 12, 12, 12, 12]
```

Scroll the carousel — the d% is already there. That's the power of
arrays: the whole menu grew with zero new menu code!

### A second die

The percentile roll needs a second d10 on screen. Add this right
**after** your sprite-making `for` loop:

```typescript
let onesDie = sprites.create(diceArt.d10)
onesDie.setFlag(SpriteFlag.Invisible, true)
```

It starts invisible. Now make sure the other screens keep it hidden: add
this line inside **both** `showSelect` and `showRollScreen`, right after
the `printCenter` lines:

```typescript
    onesDie.setFlag(SpriteFlag.Invisible, true)
```

### The big one: rollPercent

Here's the whole percentile roll — two dice slide apart, tumble at
different speeds, then show the tens, the ones, and the total. Add it
under `rollDie`:

```typescript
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
    pause(700)
    animation.stopAnimation(animation.AnimationTypes.ImageAnimation, tens)
    animation.stopAnimation(animation.AnimationTypes.ImageAnimation, onesDie)
    let tensRoll = randint(0, 9)
    let onesRoll = randint(0, 9)
    let total = tensRoll * 10 + onesRoll
    if (total == 0) {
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
}
```

Can you find the line that turns a double-zero into 100?

### Pick the right roll

One last function decides which kind of roll to do:

```typescript
function roll() {
    if (diceSides[selected] == 100) {
        rollPercent()
    } else {
        rollDie()
    }
}
```

Then change `rollDie()` to `roll()` inside your **A** button event.

### You did it! @showdialog

**Your D&D dice roller is complete!** Scroll to the d% and watch two
dice tumble at once. Try for the double-zero... natural 100!

You built this with arrays, functions, sprites, loops, animations, and
if statements — the same tools every real game is made of. Now go roll
for initiative!
