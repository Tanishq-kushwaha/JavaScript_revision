"use strict";
// Step 1: identity<T>
Object.defineProperty(exports, "__esModule", { value: true });
function identity(value) {
    return value;
}
// console.log(identity(100));
// console.log(identity("Hello"));
// console.log(identity(true));
// Step 2 — Generic function vs normal function
function getFirst(items) {
    return items[0];
}
console.log(getFirst([10, 20, 30]));
console.log(getFirst(["HTML", "CSS", "JS"]));
console.log(getFirst([]));
//# sourceMappingURL=index.js.map