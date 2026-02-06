import { Card, Image, Text, Group, Button, Box } from "@mantine/core";
import type {Product} from "@/entities/product/model/types.ts";

interface Props {
    product: Product;
    onEdit: (product: Product) => void;
}

export function ProductCard({ product, onEdit }: Props) {
    return (
        <Card
            withBorder
            radius="md"
            h="100%"
            style={{
                display: "flex",
                flexDirection: "column",
            }}
        >
            <Card.Section>
                {product.image ? (
                    <Image
                        src={product.image}
                        height={160}
                        fit="contain"
                        alt={product.title}
                    />
                ) : (
                    <Box h={160} bg="gray.1" />
                )}
            </Card.Section>
            <Box mt="sm" style={{ flex: 1 }}>
                <Text fw={500} lineClamp={2}>
                    {product.title}
                </Text>

                <Text size="sm" c="dimmed" lineClamp={3}>
                    {product.description}
                </Text>
            </Box>
            <Group justify="space-between" mt="md">
                <Text fw={700}>${product.price}</Text>
                <Button size="xs" onClick={() => onEdit(product)}>
                    Edit
                </Button>
            </Group>
        </Card>
    );
}
