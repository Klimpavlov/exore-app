import type { Product } from "@/entities/product/model/types.ts";

const BASE_URL = "https://fakestoreapi.com/products";

export const productsApi = {
    async getAll(): Promise<Product[]> {
        const res = await fetch(BASE_URL);
        if (!res.ok) {
            throw new Error("Failed to load products");
        }
        return res.json();
    },

    async create(product: Omit<Product, "id">): Promise<Product> {
        const res = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(product),
        });

        if (!res.ok) {
            throw new Error("Failed to create product");
        }

        return res.json();
    },

    async update(product: Product): Promise<Product> {
        const res = await fetch(`${BASE_URL}/${product.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(product),
        });

        if (!res.ok) {
            throw new Error("Failed to update product");
        }

        return res.json();
    },
};
