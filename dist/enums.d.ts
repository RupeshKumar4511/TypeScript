declare enum Direction {
    Up = 1,// Intializer
    Down = 2,
    Left = 3,
    Right = 4
}
declare let dir: Direction;
declare enum StatusInfo {
    Pending = "PENDING",
    Approved = "APPROVED",
    Rejected = "REJECTED"
}
declare let stat: StatusInfo;
declare const enum HttpStatus {
    OK = 200,
    BadRequest = 400,
    Unauthorized = 401,
    NotFound = 404
}
declare function handleResponse(status: HttpStatus): void;
//# sourceMappingURL=enums.d.ts.map