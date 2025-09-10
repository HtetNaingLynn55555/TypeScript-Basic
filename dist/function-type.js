"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function hello() {
    console.log("hello");
}
function Greet(str) {
    return str;
}
let fnOne = hello;
fnOne();
let fnTwo = Greet;
console.log(fnTwo("hello"));
