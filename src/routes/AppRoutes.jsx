import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";

import Clients from "../pages/Clients/Clients";
import ClientDetails from "../pages/ClientDetails/ClientDetails";

import Products from "../pages/Products/Products";
import ProductDetails from "../pages/ProductDetails/ProductDetails";

import Orders from "../pages/Orders/Orders";
import OrderDetails from "../pages/OrderDetails/OrderDetails";
import OrderForm from "../components/OrderForm/OrderForm";

import Profile from "../pages/Profile/Profile";
import Users from "../pages/Users/Users";

import AccessDenied from "../pages/AccessDenied/AccessDenied";
import NotFound from "../pages/NotFound/NotFound";

import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import RoleGuard from "../components/ProtectedRoute/RoleGuard";

export default function AppRoutes() {
    return (
        <Routes>

            <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER", "AGENT"]}>
                            <Dashboard />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/clients"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER", "AGENT"]}>
                            <Clients />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/clients/:id"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER", "AGENT"]}>
                            <ClientDetails />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/products"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER", "AGENT"]}>
                            <Products />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/products/:id"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER", "AGENT"]}>
                            <ProductDetails />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/orders"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER", "AGENT"]}>
                            <Orders />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/orders/new"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER"]}>
                            <OrderForm />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/orders/:id"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER", "AGENT"]}>
                            <OrderDetails />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN", "MANAGER", "AGENT"]}>
                            <Profile />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/users"
                element={
                    <ProtectedRoute>
                        <RoleGuard roles={["ADMIN"]}>
                            <Users />
                        </RoleGuard>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/access-denied"
                element={<AccessDenied />}
            />

            <Route
                path="*"
                element={<NotFound />}
            />

        </Routes>
    );
}