// D&D Dice Roller
// Your code from Level 4 — keep going!

const diceSides = [4, 6, 8, 10, 12, 20]
const diceNames = ["d4", "d6", "d8", "d10", "d12", "d20"]
const diceFaces = [assets.image`d4`, assets.image`d6`, assets.image`d8`, assets.image`d10`, assets.image`d12`, assets.image`d20`]
const diceSpins = [assets.animation`d4 spin`, assets.animation`d6 spin`, assets.animation`d8 spin`, assets.animation`d10 spin`, assets.animation`d12 spin`, assets.animation`d20 spin`]
// where text looks centered on each face (triangles are roomier lower down)
const labelY = [17, 13, 13, 12, 13, 13]
const numberY = [15, 12, 12, 12, 12, 12]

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
        rollDie()
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mode == "roll" && !rolling) {
        mode = "select"
        showSelect()
    }
})

showSelect()
