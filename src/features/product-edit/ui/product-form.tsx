import { Button, Group, NumberInput, TextInput, Textarea } from "@mantine/core";
import { useForm } from "@mantine/form";
import type { Product } from "@/entities/product/model/types.ts";

interface Props {
    initialValues?: Partial<Product>;
    onSubmit: (values: Omit<Product, "id">) => void;
    submitLabel: string;
}

export function ProductForm({ initialValues, onSubmit, submitLabel }: Props) {
    const form = useForm({
        initialValues: {
            title: initialValues?.title ?? "",
            price: initialValues?.price ?? 0,
            description: initialValues?.description ?? "",
            image: initialValues?.image ?? "",
            category: initialValues?.category ?? "",
        },

        validate: {
            title: (v) => (!v ? "Title is required" : null),
            price: (v) => (v <= 0 ? "Price must be > 0" : null),
        },
    });

    return (
        <form onSubmit={form.onSubmit(onSubmit)}>
            <TextInput label="Title" {...form.getInputProps("title")} />
            <NumberInput label="Price" mt="sm" {...form.getInputProps("price")} />
            <TextInput label="Image URL" mt="sm" {...form.getInputProps("image")} />
            <TextInput label="Category" mt="sm" {...form.getInputProps("category")} />
            <Textarea
                label="Description"
                mt="sm"
                {...form.getInputProps("description")}
            />

            <Group justify="flex-end" mt="md">
                <Button type="submit">{submitLabel}</Button>
            </Group>
        </form>
    );
}
