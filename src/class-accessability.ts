class Human {
    public name : string;
    private age :number;
    protected address : string;
    constructor(name : string, age :number, address : string) {
        this.name = name;
        this.age = age;
        this.address = address;
    }
    work():void{
        console.log(this.name,'is working');
    }
    showAge():void{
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

    constructor(name : string, age :number, address : string) {
        super(name, age, address);
    }

    showName(){
        console.log(`${this.name} is ${this.name}`);
    }
    showAddress(){
        console.log(`${this.address} is ${this.address}`);
    }
    //
    // showAge(){
    //     console.log("Age is ", this.age)
    // }
}

let teacherOne = new Teacher("Tony", 32, "New York");

// teacherOne.address = "New York";
teacherOne.showName();
teacherOne.showAddress();


