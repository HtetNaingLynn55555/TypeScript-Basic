"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Human {
    name;
    constructor(name) {
        this.name = name;
    }
    displayName() {
        console.log("Name is ", this.name);
    }
}
class Teacher extends Human {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    // Overwrite
    displayName() {
        console.log("Teacher name is ", this.name);
        super.displayName();
    }
    work() {
        console.log("Teacher ", this.name, "is teaching ", this.subject);
    }
}
let teacherOne = new Teacher("cherry", "Math");
teacherOne.work();
teacherOne.displayName();
