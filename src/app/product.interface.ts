export interface CartPayload {
    userId: number;
    products: ProductItem[];
}

export interface ProductItem {
    id: number;
    quantity: number;
}