let Light = 0
basic.showIcon(IconNames.Happy)
let strip = neopixel.create(DigitalPin.P1, 6, NeoPixelMode.RGB)
strip.setBrightness(2)
basic.forever(function () {
    Light = input.lightLevel()
    serial.writeValue("Light value =", Light)
    led.plotBarGraph(
    Light,
    255
    )
    if (Light < 50) {
        strip.showColor(neopixel.colors(NeoPixelColors.White))
    } else {
        strip.showColor(neopixel.colors(NeoPixelColors.Black))
    }
})
