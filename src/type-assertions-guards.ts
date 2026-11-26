 // In TypeScript, Type Assertions tell the compiler "trust me, I know the exact type of this value," whereas Type Guards are runtime checks that prove to the compiler what type a value actually is.

//  Think of a type assertion as forcing a type without any runtime safety, and a type guard as safely narrowing a type using real JavaScript code.


// Type assertions
// A type assertion overrides TypeScript's inferred type when we have more information about a value than the compiler does (for example, when grabbing a DOM element or parsing JSON).
// Type assertions exist only at compile time—they do not convert data or add runtime checks. If we are wrong, our app can crash at runtime.

let someValue : unknown = "Hello World!";
let strLength : number = (someValue as string).length;
// or 
let strLen : number = (<string> someValue).length;



// Type guards
// A type guard is a conditional check performed at runtime that narrows a broad type (like string | number or unknown) down to a specific type inside an if block.

function processvalue(value : string | number){
    if(typeof value =="string" ){
        console.log(value.toUpperCase()) // Ts automatically suggests the function that can be applied on value.
    }else{
        console.log(value.toFixed(2))
    }
}

//instanceof type guard

class DogCharacter {
    bark(){
        console.log("Woof!")
    }
}

class Cat {
    meow(){
        console.log("Meow!")
    }
}

function makeSound(animal : DogCharacter | Cat){
    if(animal instanceof DogCharacter){
        animal.bark()
    }else{
        animal.meow() // TS automatically suggest the function acc to instance
    }
}
