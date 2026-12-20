// D&D Dice Roller
// Stage 1: roll a single d6 — numbers only

game.splash("D&D Dice Roller", "Press A to roll a d6")

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let roll = randint(1, 6)
    game.splash("You rolled " + roll + "!")
})
