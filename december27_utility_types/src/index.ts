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

