"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function sum(a, ...nums) {
    return a + nums.reduce((a, b) => a + b);
}
console.log(sum(1, 2, 3));
console.log(sum(1, 2, 3, 100));
