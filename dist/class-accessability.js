"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Human {
    name;
    age;
    address;
    constructor(name, age, address) {
        this.name = name;
        this.age = age;
        this.address = address;
    }
    work() {
        console.log(this.name, 'is working');
    }
    showAge() {
        console.log(this.age);
    }
}
let humanOne = new Human('john', 32, "Yangon");
humanOne.work();
humanOne.showAge();
humanOne.name = "Cherry";
// humanOne.age = 100;
// humanOne.address = "Mandalay";
humanOne.work();
class Teacher extends Human {
    constructor(name, age, address) {
        super(name, age, address);
    }
    showName() {
        console.log(`${this.name} is ${this.name}`);
    }
    showAddress() {
        console.log(`${this.address} is ${this.address}`);
    }
}
let teacherOne = new Teacher("Tony", 32, "New York");
// teacherOne.address = "New York";
teacherOne.showName();
teacherOne.showAddress();
