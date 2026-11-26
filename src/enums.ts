// Number Enum
enum Direction {
    Up = 1, // Intializer
    Down,
    Left,
    Right
}

let dir: Direction = Direction.Down; // Here its value = 2

// String Enum 
enum  StatusInfo  {
    Pending = "PENDING",
    Approved = "APPROVED",
    Rejected = "REJECTED"
}

let stat:StatusInfo = StatusInfo.Approved;

// Const Enum (more performant)
const enum HttpStatus {
    OK = 200,
    BadRequest = 400,
    Unauthorized = 401,
    NotFound=404
}

function handleResponse(status:HttpStatus):void{
    if(status===HttpStatus.OK){
        console.log("success")
    }
}

// When we declare a regular enum, TypeScript generates an actual JavaScript object in our compiled bundle. 

// When we add the const modifier, TypeScript removes the enum object completely and replaces every reference with the literal value. 