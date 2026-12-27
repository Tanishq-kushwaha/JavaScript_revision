// Step 1 — Partial<T>

type Product = {
    name: string;
    price: number;
    stock: number;
};

type UpdateProduct = Partial<Product>;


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