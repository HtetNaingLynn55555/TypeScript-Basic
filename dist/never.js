"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function neverType(message) {
    throw new Error(message);
}
// neverType("John Doe");
//
// console.log("This code does not work")
try {
    neverType("John Doe for throw error");
}
catch (err) {
    console.error(err);
}
console.log("this console will work");
