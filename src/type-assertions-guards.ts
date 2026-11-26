// Type assertions 
let someValue : unknown = "Hello World!";
let strLength : number = (someValue as string).length;
// or 
let strLen : number = (<string> someValue).length;



// Type guards
function processvalue(value : string | number){
    if(typeof value =="string" ){
        console.log(value.toUpperCase()) // Ts automatically suggests the function that can be applied on value.
    }else{
        console.log(value.toFixed(2))
    }
}

//instance of type guard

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
