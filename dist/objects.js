"use strict";
// Object type annotation 
let user = {
    name: "John",
    age: 21
};
// In TypeScript, an interface is a structural contract that defines the shape of an object—specifying what properties and methods an object must have, along with their types.
const newUser = {
    id: 1, // This is readonly property so we cannot edit it.
    name: 'John Doe',
    age: 21
};
let laptop = {
    name: "Elitebook",
    price: 20000,
    getDiscount(percent) {
        return this.price * (percent / 100);
    }
};
//# sourceMappingURL=objects.js.map