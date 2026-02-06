import { Button, Card, Container, Stack, Text, TextInput } from "@mantine/core";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import {authModel} from "@/features/auth";

export function LoginPage() {
    const [login, setLogin] = useState("");
    const navigate = useNavigate();

    const onSubmit = () => {
        const ok = authModel.login(login);

        if (!ok) {
            notifications.show({
                title: "Error",
                message: "Access only for admin",
                color: "red",
            });
            return;
        }

        navigate("/products");
    };

    return (
        <Container size={420} mt={100}>
            <Card withBorder padding="lg" radius="md">
                <Stack>
                    <Text size="lg" fw={700}>
                        Login
                    </Text>

                    <TextInput
                        label="Login"
                        placeholder="admin"
                        value={login}
                        onChange={(e) => setLogin(e.currentTarget.value)}
                    />

                    <Button onClick={onSubmit}>Sign in</Button>
                </Stack>
            </Card>
        </Container>
    );
}
