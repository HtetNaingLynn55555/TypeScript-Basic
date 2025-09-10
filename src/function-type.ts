type fn = Function;

function hello(){
    console.log("hello")
}

function Greet(str:string):string{
    return str;
}

let fnOne :fn = hello;

fnOne();

let  fnTwo :fn = Greet;
console.log(fnTwo("hello"));