import { Modal } from "@mantine/core";
import type { Product } from "@/entities/product/model/types.ts";
import { ProductForm } from "./product-form";

interface Props {
    opened: boolean;
    onClose: () => void;
    product?: Product;
    onSubmit: (values: Omit<Product, "id">) => void;
}

export function ProductModal({
                                 opened,
                                 onClose,
                                 product,
                                 onSubmit,
                             }: Props) {
    return (
        <Modal
            opened={opened}
            onClose={onClose}
            title={product ? "Edit product" : "Add product"}
        >
            <ProductForm
                initialValues={product}
                onSubmit={onSubmit}
                submitLabel={product ? "Update" : "Create"}
            />
        </Modal>
    );
}
