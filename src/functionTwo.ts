type callback = ()=>void;
type callback2 = (x:number, y:number)=>number;
type Binary = (x:number, y:number)=>number;

let delayCallback= (fn:callback):any=>{
    setTimeout(fn, 3000)
}

let log = ()=>{console.log("hello world!");}

let add = (x : number, y:number):number=>x+y;
let subracted = (x:number, y:number):number=>x+y;

let fnBinary: Binary = subracted;
fnBinary = add;
console.log(fnBinary(23,4));

delayCallback(log);


