import type { Product } from "./types.js";
import type { UpdateProduct } from "./types.js";

// Step 1 — Partial<T>

// type Product = {
//     name: string;
//     price: number;
//     stock: number;
// };




const updateProduct: UpdateProduct = {
    name: "tanish",
    // price: "34",//error
}

// Step 2 — Pick<T, K>

type StockInfo = Pick<Product, "name" | "stock">;


const obj: StockInfo = {
    name: "Laptop",
    stock: 15,
}


// Step 3 — Omit<T, K>

type ProductWithoutPrice = Omit<Product, "price">;

const obj2: ProductWithoutPrice = {
    name: "jalebi",
    stock: 2,
}

// Step 4 — Record<K, T>

type ApplicationStatus = "Applied" | "Interview" | "Rejected";

type StatusCount = Record<ApplicationStatus, number>;

const obj3: StatusCount = {
    Applied: 5,
    Interview: 6,
    Rejected: 7,
}

// Step 5 — Readonly<T>

// const product: Product = {
//     name: "Laptop",
//     price: 50000,
//     stock: 10,
// };

type LockedProduct = Readonly<Product>;

const obj4: LockedProduct = {
    name: "Laptop",
    price: 50000,
    stock: 10,
}

// obj4.name = "mobile";