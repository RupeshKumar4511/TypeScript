// Generics in TypeScript (Mostly Complicated)

// In TypeScript, Generics allow us to write reusable, type-safe components, functions, and interfaces that work with multiple data types without losing type information


// function identity (arg: any){
//     return arg;
// }
function identity <MyType>(arg: MyType): MyType{
    return arg;
}


let output1 = identity("Hello World"); // Previously It suggest the data type any but after adding Generic Type it automatically find out the data type for variable
let output2 = identity<number>(2000); // We can explicity define it as well


// Another Example of Generics with arrays 
// function getFirstElement(arr:any[]){
//     return arr[0];
// }
function getFirstElement<T>(arr:T[]): T | undefined {
    return arr[0];
}
let myNum = getFirstElement([1,2,3])
let myNum2 = getFirstElement([1,3,4])



// Generics with interfaces
interface KeyValuePair <K,V>{
    key:K,
    value : V;
}
let stringNumberPair : KeyValuePair <string,number> = {
    key : "age",
    value : 23
}

// Generic Classes
class DataStorage<T> {
    private data : T[] = [];

    addItem(item: T):void{
        this.data.push(item)
    }
    removeItem(item : T) : void {
        this.data = this.data.filter((i)=>i!== item)
    }
    getItems():T[]{
        return [...this.data]
    }
}
let textStorage = new DataStorage<string>();
textStorage.addItem("Rakesh")


// Generic Constraint 
interface LengthWise{
    length: number
}
// Now Genrice have extends capability
function logLength<T extends LengthWise> (args: T) : T{
    console.log(args.length);
    return args;
}
logLength("hello");
logLength([1,2,4]);