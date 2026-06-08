input.onButtonPressed(Button.A, function () {
    let odjet = 0
    if (true) {
        basic.showIcon(IconNames.Heart)
    } else if (false) {
        basic.showIcon(IconNames.Pitchfork)
    } else {
        basic.showIcon(IconNames.Duck)
    }
    radio.sendNumber(odjet)
})
