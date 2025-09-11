interface  flyable  {
   fly():void;
}

class Bird implements flyable{
    fly(){
        console.log("Bird Can fly");
    }

}

class Airoplane  implements flyable{
    fly(){
        console.log("Airoplane fly");
    }
}

let flyable: flyable = new Airoplane();
flyable.fly();
flyable = new Bird()
flyable.fly();