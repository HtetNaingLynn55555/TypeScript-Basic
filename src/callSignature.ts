function display():void{
    console.log("display function");
}


display.description = "hello description";

console.log(display.description)

function hello():void{
    console.log("hello");
}

type  voidType = ()=>void;

let fnOne : voidType;
fnOne = hello;

fnOne = display;
// console.log(fnOne.description); do not able to call description

type description = {
    ():void;
    description :string;
}

let fnTwo : description ;

fnTwo = display;


console.log(fnTwo.description);

// fnTwo =hello; cannot assign because hello does not have description
