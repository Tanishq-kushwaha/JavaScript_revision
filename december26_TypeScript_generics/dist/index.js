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
// console.log(getName(user));
// console.log(getName(company));
// console.log(getName(123));
// practical use of Generic Constraints.
const applications = [
    { company: "Google", status: "Applied" },
    { company: "Microsoft", status: "Interview" },
    { company: "Amazon", status: "Applied" },
    { company: "Netflix", status: "Interview" },
];
function groupBy(items, key) {
    return items.reduce((acc, item) => {
        const groupKey = String(item[key]);
        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }
        acc[groupKey].push(item);
        return acc;
    }, {});
}
const grouped = groupBy(applications, "status");
// console.log(grouped);
// console.log(grouped["Applied"]);
// console.log(grouped["Interview"]);
// Step 5: Typed Storage Wrapper
function saveData(key, value) {
    const result = JSON.stringify(value);
    localStorage.setItem(key, result);
}
function getData(key) {
    const result = localStorage.getItem(key);
    if (result === null) {
        return null;
    }
    else {
        return JSON.parse(result);
    }
}
saveData("username", "Tanishq");
saveData("age", 19);
saveData("isStudent", true);
console.log(getData("username"));
console.log(getData("age"));
console.log(getData("isStudent"));
//# sourceMappingURL=index.js.map