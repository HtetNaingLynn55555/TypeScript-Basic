class Human{
    name : string;
    age : number;

    constructor(name : string, age : number) {
        this.name = name;
        this.age = age;
    }


    work():void{
        console.log("Hello I am " + this.name, "I work as a developer");
    }
}

let workerOne :Human = new Human('john', 32);
workerOne.work();   