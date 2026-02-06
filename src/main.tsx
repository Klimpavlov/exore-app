import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import App from './App';
import {LoginPage} from "./pages/login";
import {RequireAuth} from "./features/auth";
import {ProductsPage} from "./pages/products";
import {NotFoundPage} from "@/pages/notFoundPage/NotFoundPage.tsx";
import {Notifications} from "@mantine/notifications";
import {MantineProvider} from "@mantine/core";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <NotFoundPage />,
        children: [
            {
                index: true,
                element: <Navigate to="/login" replace />,
            },
            {
                path: "login",
                element: <LoginPage />,
            },
            {
                path: "products",
                element: <RequireAuth />,
                children: [
                    {
                        index: true,
                        element: <ProductsPage />,
                    },
                ],
            },
        ],
    },
]);


ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <MantineProvider>
            <Notifications position="top-right" />
            <RouterProvider router={router} />
        </MantineProvider>
    </React.StrictMode>
);