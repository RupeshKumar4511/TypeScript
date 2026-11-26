// String literal types 
let direction : "north" | "south" | "east" | "west";
// This is not a type, this is a variable whose value can be anyone of ("north" | "south" | "east" | "west")
direction = "east";


// Number literal types 
let diceRoll = 1 | 2 | 3 | 4 | 5 | 6;


// Combining with Other types : 
type SuccessResponse = {
    status : "success",
    data : any,
}

type ErrorResponse = {
    status : "error",
    message : string
}

type ApiResponse = SuccessResponse | ErrorResponse ;
