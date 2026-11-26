"use strict";
let message = "Hello, TypScript";
console.log(message);
// Data types ::
// Primitives (same as in JS)
// all are in smallcase
// Immutable (cannot be changed directly)
// Stored and copied by value
let username = "John Doe";
let age = 22;
let isAdmin = true;
// Null and Undefined 
let nullValue = null;
let undefinedValue = undefined;
// Non Primitives 
// Mutable (properties/elements can be modified)
// Stored and copied by reference
// Array 
let numbers = [1, 2, 3];
let names = ["Rakesh", "Rohan"];
// Tuple 
let person = ["John", 22];
// Enum
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let favoriteColor = Color.Blue;
// Any (avoid when possible)
let randomValue = 10;
// Unknown (safer than any)
let userInput;
userInput = 5;
userInput = "text";
// Return type (void) for functions that don't return)
function subscribe(message) {
    console.log(message);
    return "hello";
}
// never
// If a function always throws an exception or contains an infinite loop, it never reaches its endpoint to return a value. TypeScript infers its return type as never.
// 1. Throws an error
function throwError(message) {
    throw new Error(message);
}
// 2. Infinite loop
function keepAlive() {
    while (true) {
        // Runs forever
    }
}
//# sourceMappingURL=basics.js.map