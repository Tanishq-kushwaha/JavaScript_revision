export type Product = {
    name: string;
    price: number;
    stock: number;
};
export type UpdateProduct1 = Partial<Product>;
export type StockInfo = Pick<Product, "name" | "stock">;
export type ProductWithoutPrice = Omit<Product, "price">;
type ProductId = {
    id: number;
};
export type ProductWithId = Product & ProductId;
export type CreateProduct = Pick<ProductWithId, "id" | "name" | "price" | "stock">;
export type UpdateProduct = UpdateProduct1 & ProductId;
export {};
//# sourceMappingURL=types.d.ts.map