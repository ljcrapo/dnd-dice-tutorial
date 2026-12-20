# D&D Dice Roller — Level 5: The percentile die

### @hideToolbox true
### @explicitHints true

```customts
//ART_GOES_HERE
```

```template
//TEMPLATE_GOES_HERE
```

## The legendary d% @showdialog

Your Level 4 roller is already loaded — one last die to add, and it's
the weirdest one in D&D.

How do you roll a number from 1 to 100? With **two** ten-sided dice
rolled together! One die shows the **tens** (00, 10, 20... 90) and the
other shows the **ones** (0–9). Add them up: 70 + 4 = **74**.

And the secret rule: rolling **00 and 0 counts as 100**!

This level uses everything you've learned. Let's finish this.

## Add d% to every list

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

## A second die

The percentile roll needs a second d10 on screen. Add this right
**after** your sprite-making `for` loop:

```typescript
let onesDie = sprites.create(diceArt.d10)
onesDie.setFlag(SpriteFlag.Invisible, true)
```

It starts invisible. Now make sure the other screens keep it hidden:
add this line inside **both** `showSelect` and `showRollScreen`, right
after the `printCenter` lines:

```typescript-ignore
    onesDie.setFlag(SpriteFlag.Invisible, true)
```

## The big one: rollPercent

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

## Pick the right roll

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

## You did it! @showdialog

**Your D&D dice roller is complete!** Scroll to the d% and watch two
dice tumble at once. Try for the double-zero... natural 100!

You built this with arrays, functions, sprites, loops, animations,
and if statements — the same tools every real game is made of. Now go
roll for initiative!
