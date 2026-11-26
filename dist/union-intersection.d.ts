type Status = "pending" | "approved" | "rejected";
declare function setStatus(status: Status): void;
interface Colorful {
    color: string;
}
interface Circle {
    radius: number;
}
type ColorfulCircle = Colorful & Circle;
declare let myCircle: ColorfulCircle;
//# sourceMappingURL=union-intersection.d.ts.map