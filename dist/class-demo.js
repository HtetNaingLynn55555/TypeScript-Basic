"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Human {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    work() {
        console.log("Hello I am " + this.name, "I work as a developer");
    }
}
let workerOne = new Human('john', 32);
workerOne.work();
