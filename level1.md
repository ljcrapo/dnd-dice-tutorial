# D&D Dice Roller — Level 1: Roll a d6

### @hideToolbox true
### @explicitHints true

```template
// D&D Dice Roller
// Your code goes here!
```

## Welcome, adventurer! @showdialog

Let's build a **D&D dice roller**! Over five levels it will grow a
scrolling menu of dice, tumbling roll animations, and even the famous
**d%** percentile roll.

You already know block coding. This time you'll write **TypeScript** —
the text language that blocks secretly turn into. Every block you've
ever used is just text underneath!

Every level ends with a program you can actually play. Level 1: roll
one six-sided die.

## Say hello

In blocks you would drag out the `splash` block. In TypeScript you
**call a function**: type its name, then put the details inside
parentheses. Delete the comment in the editor and type this:

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")
```

The quotes make **text** (coders call it a *string*). The comma
separates the two lines of the message. When you're done, look at the
simulator — your title screen is up!

## Listen for the button

You know the `on button A pressed` block. This is exactly the same
thing in TypeScript. Add it **under** your splash line:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {

})
```

The `function () { }` part is the container — anything you type between
the `{` and `}` runs when **A** is pressed, just like code snapped
inside a block.

## Roll the die!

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

## Level complete! @showdialog

You just wrote real TypeScript: a **function call**, an **event**, a
**variable**, and a **random number**. That's a whole dice roller in 5
lines!

But a real D&D set has more than one die. In the next level you'll
build a menu to pick **any** die.

**[▶ Start Level 2](https://arcade.makecode.com/#tutorial:https://makecode.com/_UhbhFY4WT9qp)**
