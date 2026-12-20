# D&D Dice Roller — Level 2: Pick your die

### @hideToolbox true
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

## The plan @showdialog

Your Level 1 dice roller is already loaded — press play to check it
still works!

D&D uses six main dice: **d4, d6, d8, d10, d12 and d20** (the number is
how many sides). This level, your program gets two screens:

- :search: **Select mode** — choose your die with ◀ ▶
- :game: **Roll mode** — press **A** to roll it

Let's go!

## A list of dice

Delete your `game.splash` line at the top (keep the button event —
we'll fix it soon). At the very top of your program, make a **list**
(an *array*) of every die size, and two variables to remember what's
going on:

```typescript
const diceSides = [4, 6, 8, 10, 12, 20]

let selected = 0
let mode = "select"
```

`diceSides[0]` is 4, `diceSides[1]` is 6... computers count from **0**!
`selected` remembers which die is picked, and `mode` remembers which
screen we're on. `const` is like `let`, but for things that never
change.

## Draw the select screen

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

The numbers in `printCenter` are: how far down the screen, the color,
and the font size. `fill(15)` paints the whole screen black first.

Then add this at the very **bottom** of the program so the screen draws
when the game starts:

```typescript
showSelect()
```

## Scroll left and right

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

## Roll the chosen die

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

## Wire up A and B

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

## Level complete! @showdialog

Play it! Scroll with ◀ ▶, roll with **A**, go back with **B**. You used
an **array**, **if statements**, and wrote your own **functions**.

It works... but it's all text. Next level: real **dice sprites**!

**[▶ Start Level 3](https://arcade.makecode.com/#tutorial:https://makecode.com/_ChW4TmgFAaY5)**
