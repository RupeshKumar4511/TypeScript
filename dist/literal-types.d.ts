declare let direction: "north" | "south" | "east" | "west";
declare let diceRoll: number;
type SuccessResponse = {
    status: "success";
    data: any;
};
type ErrorResponse = {
    status: "error";
    message: string;
};
type ApiResponse = SuccessResponse | ErrorResponse;
//# sourceMappingURL=literal-types.d.ts.map