declare let user: {
    name: string;
    age: number;
};
interface User {
    readonly id: number;
    name: string;
    age: number;
    email?: string;
}
declare const newUser: User;
interface Product {
    name: string;
    price: number;
    getDiscount(percent: number): number;
}
declare let laptop: Product;
//# sourceMappingURL=objects.d.ts.map