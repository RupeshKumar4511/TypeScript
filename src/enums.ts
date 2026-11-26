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