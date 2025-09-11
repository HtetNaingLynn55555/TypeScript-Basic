class Demo {
    static id = 0;
    private uniqueId : number ;
    constructor() {
        this.uniqueId = ++Demo.id;
    }

    printNumberOfObject(){
        console.log(this.uniqueId);
    }
}

let objOne = new Demo();
let objTwo = new Demo();

objOne.printNumberOfObject();
objTwo.printNumberOfObject();
