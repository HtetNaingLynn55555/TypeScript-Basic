class Human{
    name: string;
    constructor(name: string) {
        this.name = name;
    }

    displayName() {
        console.log("Name is ", this.name);
    }
}

class Teacher extends Human {
    subject : string;
    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    // Overwrite
    displayName() {
        console.log("Teacher name is ", this.name);
        super.displayName();
    }

    work():void{
        console.log("Teacher ",this.name ,"is teaching ", this.subject);
    }
}

let teacherOne = new Teacher("cherry", "Math");

teacherOne.work()
teacherOne.displayName();