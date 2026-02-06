import { useEffect, useMemo, useState } from "react";
import {
    Container,
    Group,
    Text,
    SimpleGrid,
    TextInput,
    Select,
    Button,
    Pagination,
    Loader,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "react-router-dom";
import { productsApi } from "@/entities/product/api/products.api";
import type { Product } from "@/entities/product/model/types.ts";

import {ProductCard} from "@/entities/product/ui/product-card";
import { ProductModal } from "@/features/product-edit/ui/product-modal";
import {authModel} from "@/features/auth";

const PAGE_SIZE = 6;

export function ProductsPage() {

    const navigate = useNavigate();

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");
    const [sort, setSort] = useState<"price-asc" | "price-desc">("price-asc");
    const [page, setPage] = useState(1);

    const [modalOpened, setModalOpened] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);


    useEffect(() => {
        setLoading(true);
        productsApi
            .getAll()
            .then(setProducts)
            .catch(() => {
                notifications.show({
                    title: "Error",
                    message: "Couldn't upload products",
                    color: "red",
                });
            })
            .finally(() => setLoading(false));
    }, []);

    const filtered = useMemo(() => {
        let result = products.filter((p) =>
            p.title.toLowerCase().includes(search.toLowerCase())
        );

        result.sort((a, b) =>
            sort === "price-asc" ? a.price - b.price : b.price - a.price
        );

        return result;
    }, [products, search, sort]);

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const paginated = filtered.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    );

    return (
        <Container size="lg" mt="md">
            <Group justify="space-between" mb="md">
                <Text size="xl" fw={700}>
                    Products
                </Text>

                <Group>
                    <Button onClick={() => {
                        setEditingProduct(null);
                        setModalOpened(true);
                    }}>
                        Add product
                    </Button>

                    <Button
                        variant="light"
                        onClick={() => {
                            authModel.logout();
                            navigate("/login");
                        }}
                    >
                        Logout
                    </Button>
                </Group>
            </Group>


            <Group mb="md">
                <TextInput
                    placeholder="Search product..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.currentTarget.value);
                        setPage(1);
                    }}
                />

                <Select
                    data={[
                        { value: "price-asc", label: "Price ↑" },
                        { value: "price-desc", label: "Price ↓" },
                    ]}
                    value={sort}
                    onChange={(v) => {
                        if (v) setSort(v as "price-asc" | "price-desc");
                    }}
                />
            </Group>

            {loading ? (
                <Loader />
            ) : (
                <>
                    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
                        {paginated.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onEdit={(p) => {
                                    setEditingProduct(p);
                                    setModalOpened(true);
                                }}
                            />

                        ))}
                    </SimpleGrid>

                    {totalPages > 1 && (
                        <Pagination
                            value={page}
                            onChange={setPage}
                            total={totalPages}
                            mt="md"
                            mb="md"
                        />
                    )}
                    <ProductModal
                        opened={modalOpened}
                        onClose={() => setModalOpened(false)}
                        product={editingProduct ?? undefined}
                        onSubmit={async (values) => {
                            try {
                                const saved = editingProduct
                                    ? await productsApi.update({ ...editingProduct, ...values })
                                    : await productsApi.create(values);

                                setProducts((prev) =>
                                    editingProduct
                                        ? prev.map((p) => (p.id === saved.id ? saved : p))
                                        : [saved, ...prev]
                                );

                                notifications.show({
                                    title: "Success",
                                    message: editingProduct ? "Product updated" : "Product created",
                                });

                                setModalOpened(false);
                            } catch {
                                notifications.show({
                                    title: "Error",
                                    message: "Failed to save product",
                                    color: "red",
                                });
                            }
                        }}
                    />

                </>
            )}
        </Container>
    );
}
