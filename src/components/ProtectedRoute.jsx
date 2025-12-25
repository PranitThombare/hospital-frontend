import { Navigate, useLocation } from "react-router-dom";
import { getUserInfo } from "../utils/auth";

export default function ProtectedRoute({ children, role }) {
    const { token, role: userRole } = getUserInfo();
    const location = useLocation();

    if (!token) return <Navigate to="/login" state={{ from: location }} replace />;
    if (role && role !== userRole) return <Navigate to={`/${userRole.toLowerCase()}`} replace />;

    return children;
}