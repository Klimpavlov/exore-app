import {Navigate, Outlet} from "react-router-dom";
import {storage} from "@/shared/lib/storage.ts";

const AUTH_KEY = "isAdmin";

export const authModel = {
    login(login: string) {
        if (login === "admin") {
            storage.set(AUTH_KEY, "true");
            return true;
        }
        return false;
    },
    logout() {
        storage.remove(AUTH_KEY);
    },
    isAuth() {
        return storage.get(AUTH_KEY) === "true";
    },
};

export function RequireAuth() {
    if (!authModel.isAuth()) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
