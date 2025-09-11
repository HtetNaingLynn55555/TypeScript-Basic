class Human{
    private name: string;
    constructor(name: string) {
        this.name = name;
    }
    work():void {
        console.log("Teacher name is ", this.name);
    }
}

let HumanOne = new Human("John Doe")
HumanOne.work();
// HumanOne.name = "John";

let HumanTwo : any = HumanOne;

HumanTwo.name = "Rooney";

HumanTwo.work();