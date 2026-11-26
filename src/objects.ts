// Object type annotation 
let user : {name : string; age : number} =  {
    name : "John",
    age : 21
}


// Another option for Object type annotation 
interface User {
    readonly id : number // ReadOnly property  
    name : string,
    age : number,
    email? : string // Optional property
}

// In TypeScript, an interface is a structural contract that defines the shape of an object—specifying what properties and methods an object must have, along with their types.

const newUser : User = {
    id : 1,  // This is readonly property so we cannot edit it.
    name : 'John Doe',
    age : 21
}


// Functions in interface : 
interface Product {
    name : string;
    price : number,
    getDiscount(percent : number) : number;
}


let laptop : Product = {
    name : "Elitebook",
    price : 20000,
    getDiscount(percent: number) : number {
        return this.price * (percent/100)
    }

}