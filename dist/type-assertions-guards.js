"use strict";
// Type assertions 
let someValue = "Hello World!";
let strLength = someValue.length;
// or 
let strLen = someValue.length;
// Type guards
function processvalue(value) {
    if (typeof value == "string") {
        console.log(value.toUpperCase()); // Ts automatically suggests the function that can be applied on value.
    }
    else {
        console.log(value.toFixed(2));
    }
}
//instance of type guard
class DogCharacter {
    bark() {
        console.log("Woof!");
    }
}
class Cat {
    meow() {
        console.log("Meow!");
    }
}
function makeSound(animal) {
    if (animal instanceof DogCharacter) {
        animal.bark();
    }
    else {
        animal.meow(); // TS automatically suggest the function acc to instance
    }
}
//# sourceMappingURL=type-assertions-guards.js.map