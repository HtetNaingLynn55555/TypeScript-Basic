"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function display(parameter) {
    if (typeof parameter === "string") {
        console.log(parameter.length);
    }
    else if (typeof parameter === "number") {
        console.log(parameter * 2);
    }
    else {
        throw new Error("invalid argument");
    }
}
