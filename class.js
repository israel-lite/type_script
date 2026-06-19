"use strict";
class movement {
    name;
    type;
    constructor(name, type) {
        this.name = name;
        this.type = type;
    }
    move() {
        console.log(`${this.name} is moving in ${this.type} way.`);
    }
}
let car = new movement("Car", "land");
car.move();
