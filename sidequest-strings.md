# D&D Dice Roller — Side Quest: Secrets of Strings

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

## A side quest appears! @showdialog

Psst. Adventurer. Over here.

This is a **side quest** — no new game features today. Instead: secret
knowledge about **strings**, the quoted text your roller is full of.

Your Level 1 roller is loaded and ready to experiment on. Press ▶ and
check it still rolls!

Here's the theme of this quest: in TypeScript there's almost always
**more than one way to write the same thing**. Real coders choose
between styles all the time — and by the end of this quest, you'll know
the choices *and* when to pick each one.

## Two kinds of quotes

Secret number one: TypeScript accepts **two** kinds of quotes.

So far you've used double quotes: `"D&D Dice Roller"`. But single
quotes work too: `'D&D Dice Roller'`. Both make **exactly** the same
string — the computer can't tell them apart.

Prove it. Change the second string in your top `splash` line to single
quotes, so the line reads:

```typescript
game.splash("D&D Dice Roller", 'Press A to roll a d6')
```

Press ▶. What changed on screen? **Nothing.** That's the whole lesson:
the quotes are packaging, not part of the words. The only rule coders
follow is **be consistent** — pick one style and stick with it in a
project.

Lost? The lightbulb shows the whole thing.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", 'Press A to roll a d6')

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## The apostrophe trap

If both quotes are the same, why have two? Time to find out.

Make a prediction first: what happens if the text **itself** contains
an apostrophe inside single quotes? Like this:

```typescript-ignore
'You're doomed'
```

Got your guess? Now try it — change your subtitle string to
`'You're doomed'` and watch the editor.

**Red squiggle!** Here's why: to the computer, an apostrophe and a
single quote are the same character. It reads `'You'` and thinks the
string **ends right there** — then `re doomed'` is leftover nonsense
that isn't code.

The fix: switch that string to **double** quotes, so the apostrophe
inside is harmless:

```typescript
game.splash("D&D Dice Roller", "You're doomed")
```

Squiggle gone. Press ▶ and enjoy the doom. **Rule of thumb:** pick the
quote style your text *doesn't* use.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "You're doomed")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## Reset the lab

Side quest rule: we leave the roller exactly how we found it. The
subtitle is our laboratory — we'll experiment on it, then clean up.

Put the subtitle back the way it was, in double quotes (that's the
style this project sticks with):

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")
```

Press ▶ — back to normal. Clean lab, ready for the next secret.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## The backslash cloak

New problem: what if your text needs **double** quotes inside a
**double-quoted** string? Like making the game say: She said "nat 20!"

Switching quote styles won't always save you. For this, coders use the
**backslash** `\` — think of it as an *"ignore my superpower"* cloak.
Throw it over a quote mark and the quote loses its end-the-string
power. It becomes a plain, harmless character in the text.

Change your subtitle string to:

```typescript
game.splash("D&D Dice Roller", "She said \"nat 20!\"")
```

Press ▶. The screen shows real quote marks — and the backslashes are
invisible, because they were never part of the text. They were the
cloak. (It works for single quotes too: `\'` inside a single-quoted
string.)

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "She said \"nat 20!\"")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## The mysterious \n

The backslash has a second trick. Cloak the letter `n` — written
`\n` — and it stops being an n. It becomes a **new line**, like
pressing Enter *inside* a string.

Prediction time: if you put `\n` in the middle of the subtitle, will
`splash` actually break the text onto two lines? Some parts of a game
honor `\n` and some don't. Don't take my word for it — test it.

Change the subtitle to:

```typescript
game.splash("D&D Dice Roller", "Press A\nif you dare")
```

Press ▶ and look closely. Two lines? One line with a gap? Something
weirder? Whatever you see — **that's** how you find out what a
mystery character really does: experiment and observe.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A\nif you dare")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## Close the laboratory

Experiments logged. Time to restore the subtitle one last time:

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")
```

Press ▶ to confirm the roller looks like its old self. Good — because
the **biggest** secret of this quest is up next, and it's not an
experiment. It's an upgrade you'll keep.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
```

## The headline act: backticks

Look at your announcement line:

```typescript-ignore
game.splash("You rolled " + roll + "!")
```

Text, plus, number, plus, text. The glue sandwich works — but count
those quotes and pluses. Now imagine a sentence with *five* holes in
it. Ouch.

TypeScript has a **third** kind of string for exactly this: the
**template literal**. It uses **backticks** — the `` ` `` key is at
the **top-left of your keyboard, under Esc**. It is NOT the
apostrophe key!

Rewrite your announcement line as:

```typescript
game.splash(`You rolled ${roll}!`)
```

Decode it: the backticks make a string with **holes** in it, and
`${ }` is a hole — any code you put inside gets computed and dropped
into the text. No more `+` glue, no more counting quotes.

Press ▶ and press A. Same message as before — but look how clean that
line is now.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash(`You rolled ${roll}!`)
})
```

## Holes can hold MATH

Here's the part that makes template literals legendary: the hole
doesn't only fit a variable. **Any code** fits — including math.

Try it. Change the announcement to:

```typescript
game.splash(`Double or nothing: ${roll * 2}!`)
```

Press ▶ and roll a few times. The `roll * 2` is computed **on the
spot**, right inside the string, every single press. Roll a 4, the
screen says 8. You did multiplication *inside a sentence*.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash(`Double or nothing: ${roll * 2}!`)
})
```

## Undo the gamble

Fun experiment — but a dice roller that announces double the real roll
is a *lying* dice roller, and no Dungeon Master tolerates that.

Change the line back to the honest version:

```typescript
game.splash(`You rolled ${roll}!`)
```

Press ▶ and roll once to make sure the number on screen is believable
for a d6 again (1 to 6, nothing else).

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash(`You rolled ${roll}!`)
})
```

## So... which one should you use?

No code this step — a moment of coder wisdom instead.

You now know two ways to build the same message:

```typescript-ignore
"You rolled " + roll + "!"
`You rolled ${roll}!`
```

Both are **correct**. The computer truly does not care. So when do
coders pick each?

- **`+` glue** is fine when you're sticking **two** pieces together.
  Quick, readable, done.
- **Template literals** win when a sentence has **many** holes, or
  when you keep mis-counting quotes and pluses in a long sandwich.

That's not a rule — it's **style**. And now that you know both ways,
*you* get to have a style. That's what this side quest was really
about.

## Experiment: the grand announcement

Prove your new power. Build the most **dramatic** roll announcement
you can, using a template literal — multiple holes allowed,
math-in-holes encouraged!

Some ideas to steal from:

```typescript
game.splash(`BEHOLD... a ${roll}!`, `Doubled, that's ${roll * 2}`)
```

Remember: `splash` still takes two strings if you want a subtitle, and
*each* one can be a template literal with its own holes. Press ▶ and
roll until your announcement makes you grin.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash(`BEHOLD... a ${roll}!`, `Doubled, that's ${roll * 2}`)
})
```

## Restore the save point

One last cleanup. Side quests never change the main story — so put the
announcement back to the clean version you'll carry into Level 2:

```typescript
game.splash(`You rolled ${roll}!`)
```

Press ▶ and roll one final time. Title, subtitle, honest d6 — and one
sleek template literal where the glue sandwich used to be. That
upgrade you keep.

#### ~ tutorialhint

```typescript
game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash(`You rolled ${roll}!`)
})
```

## Quest complete! @showdialog

You now hold the **Secrets of Strings** — three ways to write text,
and the wisdom to choose:

| Form | Looks like | Pick it when... |
|---|---|---|
| Double quotes | `"nat 20"` | everyday text (this project's style) |
| Single quotes | `'nat 20'` | your text has `"` inside it |
| Backticks `` ` `` | `` `You rolled ${roll}!` `` | your text needs holes for code |

And the backslash `\` — the *ignore-my-superpower* cloak — tames any
troublemaker character: `\"` for a quote, `\n` for a new line.

The computer accepted every version you tried today. The differences
were for **you**, the human reading the code. Choosing between them is
called style, and you have one now.

**Side quest complete!** Head back to the map to continue the main
story.
