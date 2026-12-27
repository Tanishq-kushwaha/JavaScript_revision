export type Product = {
    name: string;
    price: number;
    stock: number;
};
export type UpdateProduct = Partial<Product>;
export type StockInfo = Pick<Product, "name" | "stock">;
export type ProductWithoutPrice = Omit<Product, "price">;
//# sourceMappingURL=types.d.ts.map