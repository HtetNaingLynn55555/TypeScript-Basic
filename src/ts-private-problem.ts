class Human{
    private name: string;
    #age : number; // truly private
    constructor(name: string, age: number) {
        this.name = name;
        this.#age = age;
    }
    work():void {
        console.log("Teacher name is ", this.name, "age is ", this.#age);
    }
}

let HumanOne = new Human("John Doe",20)
HumanOne.work();
// HumanOne.name = "John";


let HumanTwo : any = HumanOne;

HumanTwo.name = "Rooney";
// HumanTwo.#age = 3920;hush field is truly private
HumanTwo.work();