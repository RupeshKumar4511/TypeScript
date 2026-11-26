// Defining Class in Typescript is very simple to JS

class Person {;
    private name: string;
    protected age: number;
    public email: string;

    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }

    // methods 
    public introduce(): string {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`
    }

    // getter methods
    public getName(): string {
        return this.name;
    }

    // setter methods
    public setName(name: string): void {
        this.name = name;
    }

}


// In shorter way
class Employee {
    constructor(
        public id : number,
        public name: string,
        protected age: number,
        private email: string,
        public department : string
    ) { }

    introduce(): string {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`
    }

    // getter methods
    getEmail(): string {
        return this.email;
    }

    // setter methods
    setEmail(email: string): void {
        this.email = email;
    }

}

let newEmployee = new Employee(1,"Rakesh",23,"rakesh@gmail.com","Engineering");

class Manager extends Employee {
    constructor(
        id: number,
        name : string,
        age : number,
        email: string,
        department: string,
        private teamSize: number
    ) {
        super(id,name,age,email,department);
    }

    getTeamInfo(){
        return `${this.name} manages ${this.teamSize} people`
    }

   
}
