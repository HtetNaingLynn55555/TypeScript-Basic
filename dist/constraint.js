"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getBigger(a, b) {
    return a.length > b.length ? a : b;
}
let result = getBigger([23, 434, 5], [32, 2]);
console.log(result);
result = getBigger("hello", "hi");
console.log(result);
