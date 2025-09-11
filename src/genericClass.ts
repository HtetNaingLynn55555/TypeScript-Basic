class Box<T>{
    name : T;
    constructor(name : T) {
        this.name = name;
    }

    printType():void{
        console.log("Type of ", typeof this.name);
    }
}

let boxOne: Box<string> = new Box("hello")

boxOne.printType();

let boxTwo : Box<number> = new Box(320);
boxTwo.printType();

let boxThree : Box<boolean> = new Box(true);
boxThree.printType();