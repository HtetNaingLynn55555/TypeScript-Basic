"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function display() {
    console.log("display function");
}
display.description = "hello description";
console.log(display.description);
function hello() {
    console.log("hello");
}
let fnOne;
fnOne = hello;
fnOne = display;
let fnTwo;
fnTwo = display;
console.log(fnTwo.description);
// fnTwo =hello; cannot assign because hello does not have description
