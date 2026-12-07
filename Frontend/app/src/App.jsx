import Profile from "./pages/Profile";
import ChangePassword from "./pages/ChangePassword";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminUsers from "./pages/AdminUsers";
import ProtectedRoute from "./components/ProtectedRoute";
import RepairRequest from "./pages/RepairRequest";
import MyRepairs from "./pages/MyRepairs";
import TechnicianRepairs from "./pages/TechnicianRepairs";
import MyAssignedRepairs from "./pages/MyAssignedRepairs";
import AdminFeedback from "./pages/AdminFeedback";
import TechnicianPerformance from "./pages/TechnicianPerformance";
import AdminOverview from "./pages/AdminOverview";


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
    path="/repair-request"
    element={
        <ProtectedRoute requiredRole="USER">
            <RepairRequest />
        </ProtectedRoute>
    }
/>
<Route
    path="/my-repairs"
    element={
        <ProtectedRoute requiredRole="USER">
            <MyRepairs />
        </ProtectedRoute>
    }
/>
<Route
    path="/technician/repairs"
    element={
        <ProtectedRoute requiredRole="TECHNICIAN">
            <TechnicianRepairs />
        </ProtectedRoute>
    }
/>
<Route
    path="/technician/my-repairs"
    element={
        <ProtectedRoute requiredRole="TECHNICIAN">
            <MyAssignedRepairs />
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/feedback"
    element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminFeedback />
        </ProtectedRoute>
    }
/>
<Route
    path="/admin/overview"
    element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminOverview />
        </ProtectedRoute>
    }
/>
                <Route path="/" element={<Navigate to="/login" />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />
<Route
    path="/admin/technician-performance"
    element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
            <TechnicianPerformance />
        </ProtectedRoute>
    }
/>
                <Route
                    path="/change-password"
                    element={
                        <ProtectedRoute>
                            <ChangePassword />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute requiredRole="ADMIN">
                            <AdminUsers />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;