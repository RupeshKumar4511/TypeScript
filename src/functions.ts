// Functions with types
function add(a:number, b:number): number {
    return a+b;
}

// optional parameters
function greet(name:string,greeting?:string):string {
    if(greeting){
        return `${greeting}, ${name}!`
    }
    return `Hello ${name}!`
}

// defalult parameters 
function addTwoNum(a:number, b:number=2): number {
    return a+b;
}

// Rest parameters 
function sum(...numbers : number[]):number{
    return numbers.reduce((acc,curr)=>acc+curr,0)
}

// Arrow Functions 
const prod = (a:number,b:number) : number => a * b;

// Function Types : 
let calculate : (x:number,y:number) => number
calculate = add;