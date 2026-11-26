declare function fetchUser(id: number): Promise<{
    id: number;
    name: string;
}>;
declare function getUserData(id: number): Promise<void>;
declare function fetchData<T>(url: string): Promise<T>;
//# sourceMappingURL=promise.d.ts.map