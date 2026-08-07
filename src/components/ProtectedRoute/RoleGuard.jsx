import { Navigate } from "react-router-dom";
import AccessDenied from "../../pages/AccessDenied/AccessDenied";

export default function RoleGuard({ children, roles }) {

    const role = localStorage.getItem("role");

    if (!roles.includes(role)) {
        return <AccessDenied />;
    }

    return children;
}