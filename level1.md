# D&D Dice Roller — Level 1: Roll a d6

### @explicitHints true

```template
// D&D Dice Roller
// Your code goes here!
```

## Welcome, adventurer! @showdialog

Let's build a **D&D dice roller**! Over five levels it will grow a
scrolling menu of dice, tumbling roll animations, and the famous **d%**
percentile roll.

You already know block coding. Here's the secret: every block you've
ever snapped together was secretly **TypeScript** text underneath. In
this tutorial you'll see that text for real — and you'll still have a
**toolbox** on the left to drag from, like always.

This level's quest: press **A**, roll a six-sided die.

## Your first drag

Let's put a title on the screen when the game starts.

In the toolbox, open the **Game** category and find the **`splash
title`** card. Drag it into the editor and **drop it on an empty line**
below the two gray comment lines.

The editor types this for you:

```typescript
game.splash(null)
```

That's a **function call** — the text version of a block. `game.splash`
is the function's name, and the parentheses `( )` hold its inputs, like
the slots in a block.

## Fill in the hole

See the `null` inside the parentheses? That's TypeScript for "nothing
here yet" — an empty slot waiting for you.

Replace `null` with the title, **quotes included**:

```typescript
game.splash("D&D Dice Roller")
```

The quotes matter: they tell the computer "this is words, not code."
Coders call quoted words a **string**.

Now look at the simulator — your title is on screen! (If it's not
running, press the green ▶ button.)

## A second input

`splash` can take a second input: a smaller message under the title.
To give a function more than one input, you separate them with a
**comma** — just like a block with two slots.

Click right before the closing `)` and add the comma and second string
so the line becomes:

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")
```

Restart the simulator (the circling arrow) and check: big title, small
message under it.

## Teach the game to listen

Time for the main event — literally. We want code that runs every time
you press **A**. In blocks, that's the `on button A pressed` hat block.

Open the **Controller** category and drag the **`run code on button`**
card onto an **empty line at the very bottom** of your code.

You get this:

```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {

})
```

## Read it like a sentence

No action this step — let's decode what you just dropped in, left to
right:

- `controller.A` — the A button.
- `.onEvent(...Pressed...)` — "when it gets **pressed**..."
- `function () { }` — "...run the code between these curly braces `{ }`."

The braces are the *inside* of a block. Right now there's nothing
between them, so pressing A does nothing. What do you think happens if
we put a `splash` in there? Let's find out.

## Test the button

Click on the empty line **between** the `{` and the `}` and type:

```typescript
game.splash("Ouch!")
```

Notice your line is pushed in from the edge — that's **indentation**,
and it shows the code lives *inside* the event, the way a block sits
inside a hat block.

Press ▶, then press **A** in the simulator. Ouch! Press it again.
Every press runs the inside code again.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    game.splash("Ouch!")
})
```

## Where dice really come from

A die is a machine for making **random numbers**. A d6 picks a whole
number from 1 to 6, and every number has an equal chance. So to roll a
die in code, we ask for a random number.

First, clear the test: **delete the whole `game.splash("Ouch!")` line.**

Then open the **Math** category and drag the **`randint`** card onto
the now-empty line between the braces:

```typescript
randint(0, 10)
```

`randint` means "random integer" — a whole number. Its two inputs are
the **lowest** and **highest** numbers allowed. It's the `pick random`
block, spelled out.

## Make it a real d6

`randint(0, 10)` would be a weird 11-sided die that sometimes rolls 0.
Real dice don't have a 0 face!

Change the numbers so it reads:

```typescript
randint(1, 6)
```

Lowest possible roll: 1. Highest: 6. That *is* a d6.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    randint(1, 6)
})
```

## Catch the roll in a box

Right now the game rolls the die... and instantly forgets the answer.
Nothing saves it, nothing shows it.

A **variable** is a labeled box that holds a value. In blocks you used
`set roll to` — in TypeScript you write `let` (as in "let roll be the
random number").

Click at the **start** of your `randint` line and type `let roll = ` in
front of it, so the line becomes:

```typescript
let roll = randint(1, 6)
```

Read it out loud: "let roll equal a random number from 1 to 6." The `=`
pours the value into the box.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
})
```

## Announce it!

Time to show the roll. You know this move now: open **Game**, drag
**`splash title`**, and drop it on an **empty line right under** your
`let roll` line (still inside the braces — press Enter at the end of
the roll line first if you need to make room).

Then fill its `null` hole:

```typescript
game.splash("You rolled " + roll)
```

The `+` **glues** things together into one message. And look: `roll`
has **no quotes** — we want the number *inside the box*, not the word
"roll". Quotes would announce `You rolled roll`. Try pressing A!

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll)
})
```

## Some excitement, please

You can glue as many pieces as you like with more `+` signs. Add an
exclamation point string to the end:

```typescript
game.splash("You rolled " + roll + "!")
```

Press ▶ and roll a bunch. Text, number, text — all glued into one
string. That sandwich pattern shows up in every game you'll ever make.

## Experiment: the forbidden d20

One number controls the whole die. Change the `6` to `20` and roll a
few times. Congratulations — you built a d20, the most famous die in
D&D!

Now change it **back to 6**. (Level 2 builds a menu so you can have
every die at once — no take-backs needed.)

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## Level complete! @showdialog

You just wrote real TypeScript, and more importantly you know what
every piece **does**:

- `game.splash("...")` — a **function call** with string inputs
- `controller.A.onEvent(...)` — an **event**: code that waits for a button
- `let roll = ...` — a **variable**: a labeled box for a value
- `randint(1, 6)` — a random whole number, which is all a die is
- `+` — glues text and numbers into one message

Next level: a real D&D set has six different dice. We'll build a menu
to pick any of them — and meet **arrays** and **if statements**.

**[▶ Start Level 2](https://arcade.makecode.com/#tutorial:https://makecode.com/_6zL87CfkAU80)**
