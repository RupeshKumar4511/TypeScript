"use strict";
// Functions with types
function add(a, b) {
    return a + b;
}
// optional parameters
function greet(name, greeting) {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello ${name}!`;
}
// defalult parameters 
function addTwoNum(a, b = 2) {
    return a + b;
}
// Rest parameters 
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
// Arrow Functions 
const prod = (a, b) => a * b;
// Function Types : 
let calculate;
calculate = add;
//# sourceMappingURL=functions.js.map