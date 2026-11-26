"use strict";
// Number Enum
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
    Direction[Direction["Left"] = 3] = "Left";
    Direction[Direction["Right"] = 4] = "Right";
})(Direction || (Direction = {}));
let dir = Direction.Down; // Here its value = 2
// String Enum 
var StatusInfo;
(function (StatusInfo) {
    StatusInfo["Pending"] = "PENDING";
    StatusInfo["Approved"] = "APPROVED";
    StatusInfo["Rejected"] = "REJECTED";
})(StatusInfo || (StatusInfo = {}));
let stat = StatusInfo.Approved;
function handleResponse(status) {
    if (status === 200 /* HttpStatus.OK */) {
        console.log("success");
    }
}
// When we declare a regular enum, TypeScript generates an actual JavaScript object in our compiled bundle. 
// When we add the const modifier, TypeScript removes the enum object completely and replaces every reference with the literal value. 
//# sourceMappingURL=enums.js.map