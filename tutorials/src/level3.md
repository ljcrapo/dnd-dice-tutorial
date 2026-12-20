# D&D Dice Roller — Level 3: Dice sprites

### @hideToolbox true
### @explicitHints true

```customts
//ART_GOES_HERE
```

```template
//TEMPLATE_GOES_HERE
```

## Art time @showdialog

Your Level 2 dice menu is already loaded — but it's all text. Time to
fix that!

Good news: pixel art for every die is already packed into this level,
inside a toolbox called `diceArt`. There's a triangle **d4**, a square
**d6**, a diamond **d8**, a kite-shaped **d10**, a pentagon **d12**
and a hexagon **d20**.

Your job: turn the text menu into a **carousel** of dice sprites that
slides sideways. Let's go!

## Three more lists

Add these under your `diceSides` line — the dice names, their
pictures, and where on each shape text looks centered (a triangle has
more room near the bottom!):

```typescript
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [diceArt.d4, diceArt.d6, diceArt.d8, diceArt.d10, diceArt.d12, diceArt.d20]
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]
```

See how all the lists line up? Spot 0 is everything about the d4, spot
1 is everything about the d6...

## Make the sprites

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

The `for` loop is the `repeat` block's big sibling: it runs once for
each die, with `i` counting 0, 1, 2... `clone()` copies the picture so
we can print on the copy without ruining the original.

## A new select screen

**Replace** your whole `showSelect` function with this version.
Instead of printing a die name, it shows every die sprite and draws a
white box where the chosen one will sit:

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

## Make it slide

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

Now **delete** the two `showSelect()` calls inside your ◀ and ▶
events — the carousel redraws itself, so they're not needed anymore.
Try scrolling!

## Rolls get sprites too

**Replace** your whole `showRoll` function with this one. It hides
every die except the chosen one, parks it in the center, and prints
the roll right on its face:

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

`i != selected` means "not the chosen one" — so that flag hides
everyone else.

## Level complete! @showdialog

Look at that carousel glide! You learned **sprites**, **loops**,
**image cloning**, and a smooth-movement trick real game developers
use.

But the roll just... appears. Dice are supposed to **tumble**. Next
level: animation!

**[▶ Start Level 4](%NEXT_LEVEL_URL%)**
