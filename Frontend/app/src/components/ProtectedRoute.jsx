import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, requiredRole, allowedRoles }) {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    // Check whether the user is logged in
    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    // Support both requiredRole and allowedRoles
    if (requiredRole && user.role !== requiredRole) {
        return <Navigate to="/dashboard" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;