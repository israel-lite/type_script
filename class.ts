class movement {
    name: string;
    type: string;

    constructor(name: string, type: string) {
        this.name = name;
        this.type = type;
    }

    move() {
        console.log(`${this.name} is moving in ${this.type} way.`);
    }

    
}

let car = new movement("plane", "air");
car.move();