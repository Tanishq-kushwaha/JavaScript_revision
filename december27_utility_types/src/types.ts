export type Product = {
    name: string;
    price: number;
    stock: number;
};

export type UpdateProduct = Partial<Product>;