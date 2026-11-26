let message: string = "Hello, TypScript";
console.log(message);

// Data types ::

// Primitives (same as in JS)
// all are in smallcase
// Immutable (cannot be changed directly)
// Stored and copied by value

let username : string = "John Doe";
let age : number = 22;
let isAdmin : boolean = true;

// Null and Undefined 
let nullValue : null = null;
let undefinedValue:undefined = undefined;

// Non Primitives 
// Mutable (properties/elements can be modified)
// Stored and copied by reference

// Array 
let numbers : number[] = [1,2,3];
let names : string[] = ["Rakesh","Rohan"];

// Tuple 
let person:[string,number] = ["John",22];

// Enum
enum Color {
    Red, 
    Green,
    Blue,
}

let favoriteColor:Color = Color.Blue;

// Any (avoid when possible)
let randomValue: any = 10;

// Unknown (safer than any)
let userInput:unknown;
userInput = 5;
userInput = "text";

// Return type (void) for functions that don't return)
function subscribe(message:string):string{
    console.log(message)
    return "hello";
}


// never

// If a function always throws an exception or contains an infinite loop, it never reaches its endpoint to return a value. TypeScript infers its return type as never.

// 1. Throws an error
function throwError(message: string): never {
  throw new Error(message);
}

// 2. Infinite loop
function keepAlive(): never {
  while (true) {
    // Runs forever
  }
}


