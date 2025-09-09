"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function sayHello(msg) {
    console.log("Hello ", msg.toUpperCase());
}
function optionalWithSayHello(msg) {
    console.log("Say Hello to", msg?.toUpperCase());
}
