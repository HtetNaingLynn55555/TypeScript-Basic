"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let delayCallback = (fn) => {
    setTimeout(fn, 3000);
};
let log = () => { console.log("hello world!"); };
let add = (x, y) => x + y;
let subracted = (x, y) => x + y;
let fnBinary = subracted;
fnBinary = add;
console.log(fnBinary(23, 4));
delayCallback(log);
