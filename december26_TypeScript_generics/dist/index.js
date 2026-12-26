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
// console.log(getFirst([10, 20, 30]));
// console.log(getFirst(["HTML", "CSS", "JS"]));
// console.log(getFirst([]));
// Step 3 — Generic Constraints
function getName(item) {
    return item.name;
}
const user = {
    name: "Tanishq",
    age: 19
};
const company = {
    name: "Google",
    location: "USA"
};
console.log(getName(user));
console.log(getName(company));
//# sourceMappingURL=index.js.map