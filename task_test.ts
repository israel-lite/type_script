function calc(radius: number): number {
    return Math.PI * radius * radius;
}
console.log(calc(-10))

function isEven(num: number): string {
    if (num % 2 === 0) {
        return 'Even';
    } else {        
        return 'Odd';
    }
}
console.log(isEven(5))

function genericFunction<T>(value1: T, value2: T): [T, T] {
    return [value1, value2];
}
console.log(genericFunction<string>('MP', 'Solex'));