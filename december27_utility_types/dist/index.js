"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Step 1 — Partial<T>
// type Product = {
//     name: string;
//     price: number;
//     stock: number;
// };
const updateProduct = {
    name: "tanish",
    // price: "34",//error
};
// Step 2 — Pick<T, K>
const obj = {
    name: "Laptop",
    stock: 15,
};
// Step 3 — Omit<T, K>
const obj2 = {
    name: "jalebi",
    stock: 2,
};
const obj3 = {
    Applied: 5,
    Interview: 6,
    Rejected: 7,
};
const obj4 = {
    name: "Laptop",
    price: 50000,
    stock: 10,
};
// obj4.name = "mobile";
const obj5 = {
    id: 10,
    name: "Moto G 20",
    // price: 32131,//no error 
    // stock: 54,// no error 
};
const obj6 = {
    id: 10,
    name: "Moto G 20",
    price: 32131,
    stock: 54,
};
//# sourceMappingURL=index.js.map