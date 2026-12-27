import type {
    Product,
    UpdateProduct,
    CreateProduct,
    UpdateProduct1,
    StockInfo,
    ProductWithoutPrice
} from "./types.js";

// Step 1 — Partial<T>

// type Product = {
//     name: string;
//     price: number;
//     stock: number;
// };




const updateProduct: UpdateProduct1 = {
    name: "tanish",
    // price: "34",//error
}

// Step 2 — Pick<T, K>




const obj: StockInfo = {
    name: "Laptop",
    stock: 15,
}


// Step 3 — Omit<T, K>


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

const obj5: UpdateProduct = {
    id: 10,
    name: "Moto G 20",
    // price: 32131,//no error 
    // stock: 54,// no error 
}

const obj6 : CreateProduct = {
    id: 10,
    name: "Moto G 20",
    price: 32131,
    stock: 54,
}