"use strict";
// Defining Class in Typescript is very simple to JS
class Person {
    ;
    name;
    age;
    email;
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    // methods 
    introduce() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }
    // getter methods
    getName() {
        return this.name;
    }
    // setter methods
    setName(name) {
        this.name = name;
    }
}
// In shorter way
class Employee {
    id;
    name;
    age;
    email;
    department;
    constructor(id, name, age, email, department) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.email = email;
        this.department = department;
    }
    introduce() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }
    // getter methods
    getEmail() {
        return this.email;
    }
    // setter methods
    setEmail(email) {
        this.email = email;
    }
}
let newEmployee = new Employee(1, "Rakesh", 23, "rakesh@gmail.com", "Engineering");
class Manager extends Employee {
    teamSize;
    constructor(id, name, age, email, department, teamSize) {
        super(id, name, age, email, department);
        this.teamSize = teamSize;
    }
    getTeamInfo() {
        return `${this.name} manages ${this.teamSize} people`;
    }
}
//# sourceMappingURL=classes.js.map