declare class Person {
    private name;
    protected age: number;
    email: string;
    constructor(name: string, age: number, email: string);
    introduce(): string;
    getName(): string;
    setName(name: string): void;
}
declare class Employee {
    id: number;
    name: string;
    protected age: number;
    private email;
    department: string;
    constructor(id: number, name: string, age: number, email: string, department: string);
    introduce(): string;
    getEmail(): string;
    setEmail(email: string): void;
}
declare let newEmployee: Employee;
declare class Manager extends Employee {
    private teamSize;
    constructor(id: number, name: string, age: number, email: string, department: string, teamSize: number);
    getTeamInfo(): string;
}
//# sourceMappingURL=classes.d.ts.map