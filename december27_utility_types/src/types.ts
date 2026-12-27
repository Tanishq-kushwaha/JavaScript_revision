export type Product = {
    name: string;
    price: number;
    stock: number;
};

export type UpdateProduct = Partial<Product>;

export type StockInfo = Pick<Product, "name" | "stock">;


export type ProductWithoutPrice = Omit<Product, "price">;


// type Avialable = Pick<Product, "name" | "price" | "stock">;
type ProductId = {
    id: number,
}

export type ProductWithId = Product & ProductId;
