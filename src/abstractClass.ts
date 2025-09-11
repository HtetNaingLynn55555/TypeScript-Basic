abstract class Box{
    display():void{
        console.log("display");
    }
    abstract  mustFun():void;
}

class BoxTwo extends Box{
    show():void{
        console.log("show");
    }

    mustFun():void{
        console.log("mustFun");
    }
}
// let objOne = new Box();

let objOne = new BoxTwo();
objOne.mustFun();