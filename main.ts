let distancia = 0
basic.forever(function () {
    pins.digitalWritePin(DigitalPin.P1, 0)
    control.waitMicros(2)
    pins.digitalWritePin(DigitalPin.P1, 1)
    control.waitMicros(10)
    pins.digitalWritePin(DigitalPin.P1, 0)
    distancia = pins.pulseIn(DigitalPin.P2, PulseValue.High) / 58
    if (distancia > 0 && distancia < 20) {
        // Abrir puerta
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.showIcon(IconNames.Yes)
        basic.pause(3000)
    } else {
        // Cerrar puerta
        pins.servoWritePin(AnalogPin.P0, 0)
        basic.showIcon(IconNames.No)
    }
    basic.pause(100)
})
