declare function identity<MyType>(arg: MyType): MyType;
declare let output1: string;
declare let output2: number;
declare function getFirstElement<T>(arr: T[]): T | undefined;
declare let myNum: number | undefined;
declare let myNum2: number | undefined;
interface KeyValuePair<K, V> {
    key: K;
    value: V;
}
declare let stringNumberPair: KeyValuePair<string, number>;
declare class DataStorage<T> {
    private data;
    addItem(item: T): void;
    removeItem(item: T): void;
    getItems(): T[];
}
declare let textStorage: DataStorage<string>;
interface LengthWise {
    length: number;
}
declare function logLength<T extends LengthWise>(args: T): T;
//# sourceMappingURL=generics.d.ts.map