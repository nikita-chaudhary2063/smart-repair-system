import { useNavigate, Link } from "react-router-dom";
import { logoutUser } from "../services/api";

function Dashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch (error) {
            console.error(error);
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
        }
    };

    if (!user) {
        navigate("/login");
        return null;
    }

    const role = user.role;

    return (
        <div className="dashboard-layout">

            {/* Sidebar */}
            <aside className="sidebar">
                <h2>SMART Repair</h2>

                <nav>
                    <Link to="/dashboard">Dashboard</Link>

                    <Link to="/profile">My Profile</Link>

                    <Link to="/change-password">
                        Change Password
                    </Link>

                    {/* Normal User Navigation */}
                    {role === "USER" && (
                        <>
                            <Link to="/repair-request">
                                Submit Repair Request
                            </Link>

                            <Link to="/my-repairs">
                                My Repairs
                            </Link>

                            <a href="#technicians">
                                Find Technicians
                            </a>
                        </>
                    )}

                    {/* Technician Navigation */}
                    {role === "TECHNICIAN" && (
                        <>
                            <Link to="/technician/repairs">
                                Available Repair Requests
                            </Link>

                            <a href="#services">
                                My Services
                            </a>
                        </>
                    )}

                    {/* Administrator Navigation */}
                    {role === "ADMIN" && (
                        <>
                            <Link to="/admin/users">
                                Manage Users
                            </Link>

                            <a href="#technicians">
                                Manage Technicians
                            </a>
                        </>
                    )}
                </nav>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </aside>

            {/* Main Dashboard */}
            <main className="dashboard-main">

                <header className="topbar">
                    <h3>Dashboard</h3>

                    <span>
                        {user.username} | {role}
                    </span>
                </header>

                <section className="welcome-section">
                    <h1>
                        Welcome, {user.username}! 👋
                    </h1>

                    <p>
                        Welcome to SMART Repair & Maintenance System.
                        Manage your repair activities from here.
                    </p>
                </section>

                {/* Account Information */}
                <section className="dashboard-cards">

                    <div className="dashboard-card">
                        <h3>Account</h3>
                        <p>{user.username}</p>
                        <small>Your registered account</small>
                    </div>

                    <div className="dashboard-card">
                        <h3>Email</h3>
                        <p>{user.email}</p>
                        <small>Your registered email</small>
                    </div>

                    <div className="dashboard-card">
                        <h3>Account Role</h3>
                        <p>{role}</p>
                        <small>Your access level</small>
                    </div>

                </section>

                {/* Role-Based Workspace */}
                <section className="dashboard-info">

                    <h2>
                        {role === "USER" && "User Workspace"}
                        {role === "TECHNICIAN" && "Technician Workspace"}
                        {role === "ADMIN" && "Administration Workspace"}
                    </h2>

                    {role === "USER" && (
                        <p>
                            You can submit technical problems, explore
                            troubleshooting guidance and find technicians.
                        </p>
                    )}

                    {role === "TECHNICIAN" && (
                        <p>
                            You can manage your technician profile and
                            handle repair requests.
                        </p>
                    )}

                    {role === "ADMIN" && (
                        <p>
                            You can manage registered users and technician
                            accounts from here.
                        </p>
                    )}

                </section>

            </main>
        </div>
    );
}

export default Dashboard;