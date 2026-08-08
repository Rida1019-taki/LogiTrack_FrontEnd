import { Navigate } from "react-router-dom";

export default function RoleGuard({ children, roles }) {
    const userRole = localStorage.getItem("role");

    if (!userRole) {
        return <Navigate to="/login" replace />;
    }

    if (!roles.includes(userRole)) {
        return <Navigate to="/access-denied" replace />;
    }

    return children;
}