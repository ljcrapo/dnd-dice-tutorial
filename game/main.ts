// D&D Dice Roller
// Stage 5: the d% percentile roll — two d10s rolled together

// 100 means the percentile roll: two d10s (a tens die and a ones die)
const diceSides = [4, 6, 8, 10, 12, 20, 100]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20", "d%"]
const diceFaces = [assets.image`d4`, assets.image`d6`, assets.image`d8`, assets.image`d10`, assets.image`d12`, assets.image`d20`, assets.image`d10 tens`]
const diceSpins = [assets.animation`d4 spin`, assets.animation`d6 spin`, assets.animation`d8 spin`, assets.animation`d10 spin`, assets.animation`d12 spin`, assets.animation`d20 spin`, assets.animation`d10 tens spin`]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13, 12]
const numberY = [15, 12, 12, 12, 12, 12, 12]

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

// extra die that only appears during a percentile roll (the ones die)
let onesDie = sprites.create(assets.image`d10`)
onesDie.setFlag(SpriteFlag.Invisible, true)

function showSelect() {
    let bg = scene.backgroundImage()
    bg.fill(15)
    bg.printCenter("Pick your die", 10, 1, image.font8)
    bg.drawRect(60, 35, 40, 40, 1)
    bg.printCenter("< > choose    A roll", 105, 1, image.font5)
    onesDie.setFlag(SpriteFlag.Invisible, true)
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
    onesDie.setFlag(SpriteFlag.Invisible, true)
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

// a percentile roll is two d10s: a tens die (00-90) and a ones die (0-9)
function rollPercent() {
    rolling = true
    showRollScreen()
    let tens = diceSprites[selected]
    tens.x = 58
    onesDie.setFlag(SpriteFlag.Invisible, false)
    onesDie.x = 102
    onesDie.y = 55
    animation.runImageAnimation(tens, assets.animation`d10 tens spin`, 60, true)
    animation.runImageAnimation(onesDie, assets.animation`d10 spin`, 50, true)
    control.runInParallel(function () {
        pause(700)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, tens)
        animation.stopAnimation(animation.AnimationTypes.ImageAnimation, onesDie)
        let tensRoll = randint(0, 9)
        let onesRoll = randint(0, 9)
        let total = tensRoll * 10 + onesRoll
        if (total == 0) {
            // rolling 00 and 0 counts as 100, just like real dice
            total = 100
        }
        let tensFace = assets.image`d10 tens`.clone()
        tensFace.printCenter("" + tensRoll + "0", 12, 15, image.font8)
        tens.setImage(tensFace)
        let onesFace = assets.image`d10`.clone()
        onesFace.printCenter("" + onesRoll, 12, 15, image.font8)
        onesDie.setImage(onesFace)
        let bg = scene.backgroundImage()
        bg.printCenter("= " + total, 85, 1, image.font8)
        rolling = false
    })
}

function roll() {
    if (diceSides[selected] == 100) {
        rollPercent()
    } else {
        rollDie()
    }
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
        roll()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll" && !rolling) {
        mode = "select"
        showSelect()
    }
})

showSelect()
