type Point = {
    x: number;
    y: number;
};
declare let point: Point;
type ID = string | number;
declare let userId: ID;
declare let productId: ID;
interface Animal {
    name: string;
}
interface Dog extends Animal {
    breed: string;
}
declare let myDog: Dog;
interface Animal {
    breed: string;
}
declare let dog2: Animal;
//# sourceMappingURL=type-aliases.d.ts.map