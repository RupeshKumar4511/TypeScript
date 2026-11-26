// Type allias 
// In TypeScript, a type alias (type) creates a custom, reusable name for any type—whether it is a primitive, a union, a tuple, a function signature, or an object shape.

// Type allias for non Primitives
type Point = {
    x : number,
    y : number
}
let point :Point = {x:10,y:20};


// Type alliases for primitives
type ID = string | number  // Either string or number 
let userId : ID = "john123";
let productId : ID = "lap120";


// Type allias vs Interface
// Interface can be extended but type alliases cannot

interface Animal {
    name : string;
}

interface Dog extends Animal{
    breed : string
}

let myDog : Dog = {
    name : "Buddy",
    breed : "Golder Retriever"
}

//  Interfaces can be declared multiple times and will merge but Type allias cannot

interface Animal {
    breed : string;
}

let dog2 : Animal = {
    name : "Buddy2",
    breed : "brown Retriever"
}

// Use Interface for object shapes
// Use type alliases for unions/intersections.


