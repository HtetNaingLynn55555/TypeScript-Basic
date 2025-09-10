"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let JohnDoe = {
    name: "John",
    age: 20,
    address: {
        city: "New York",
        township: "York"
    }
};
// JohnDoe.name  = "John"; you can't assign readonly property
// JohnDoe.address.city = "New York"; you can't change this either
//But you can change address's  not read only property
JohnDoe.address.township = "Hello world";
console.log(JohnDoe);
