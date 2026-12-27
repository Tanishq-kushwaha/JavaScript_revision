export type Product = {
    name: string;
    price: number;
    stock: number;
};

export type UpdateProduct1 = Partial<Product>;

export type StockInfo = Pick<Product, "name" | "stock">;


export type ProductWithoutPrice = Omit<Product, "price">;


// type Avialable = Pick<Product, "name" | "price" | "stock">;
type ProductId = {
    id: number,
}

export type ProductWithId = Product & ProductId;

// Humein do types banane hain:
// 1. CreateProduct: id, name, price, stock — sab required.


export type CreateProduct = Pick<ProductWithId, "id" | "name" | "price" | "stock">;

// 2. UpdateProduct: id required, baaki teen optional.

export type UpdateProduct =  UpdateProduct1 & ProductId;
