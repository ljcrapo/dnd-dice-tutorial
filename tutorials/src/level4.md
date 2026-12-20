# D&D Dice Roller — Level 4: Roll animations

### @hideToolbox true
### @explicitHints true

```customts
//ART_GOES_HERE
```

```template
//TEMPLATE_GOES_HERE
```

## Lights, camera... @showdialog

Your Level 3 carousel is already loaded — press play and admire it for
a second.

`diceArt` also hides a **sprite sheet** for every die — the same shape
drawn at six different angles. Flip through them fast and the die
looks like it's spinning. That's all a game animation is: a flipbook!

## The spin frames

Add one more list under `diceFaces` — each die's stack of animation
frames:

```typescript
const diceSpins = [diceArt.d4Spin, diceArt.d6Spin, diceArt.d8Spin, diceArt.d10Spin, diceArt.d12Spin, diceArt.d20Spin]
```

## Split the roll screen

We need the "set up the screen" part separate from the "show the
number" part, so the tumble can happen in between. **Replace**
`showRoll` and `rollDie` with this:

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

## Don't interrupt!

What if someone hammers **A** mid-tumble? The `rolling` variable is
our "do not disturb" sign — now make the buttons respect it. Change
your **A** event to:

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

`!` means **not**, and `&&` means **and** — "if we're on the roll
screen AND not mid-tumble."

## Level complete! @showdialog

Roll something — it tumbles! You used **sprite-sheet animation**,
**pause**, and a guard variable, which is a real trick for stopping
buttons from breaking your game.

One die is still missing... the weirdest one in D&D. Final level!

**[▶ Start Level 5](%NEXT_LEVEL_URL%)**
