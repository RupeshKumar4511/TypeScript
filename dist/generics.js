"use strict";
// Generics in TypeScript (Mostly Complicated)
// In TypeScript, Generics allow us to write reusable, type-safe components, functions, and interfaces that work with multiple data types without losing type information
// function identity (arg: any){
//     return arg;
// }
function identity(arg) {
    return arg;
}
let output1 = identity("Hello World"); // Previously It suggest the data type any but after adding Generic Type it automatically find out the data type for variable
let output2 = identity(2000); // We can explicity define it as well
// Another Example of Generics with arrays 
// function getFirstElement(arr:any[]){
//     return arr[0];
// }
function getFirstElement(arr) {
    return arr[0];
}
let myNum = getFirstElement([1, 2, 3]);
let myNum2 = getFirstElement([1, 3, 4]);
let stringNumberPair = {
    key: "age",
    value: 23
};
// Generic Classes
class DataStorage {
    data = [];
    addItem(item) {
        this.data.push(item);
    }
    removeItem(item) {
        this.data = this.data.filter((i) => i !== item);
    }
    getItems() {
        return [...this.data];
    }
}
let textStorage = new DataStorage();
textStorage.addItem("Rakesh");
// Now Genrice have extends capability
function logLength(args) {
    console.log(args.length);
    return args;
}
logLength("hello");
logLength([1, 2, 4]);
//# sourceMappingURL=generics.js.map