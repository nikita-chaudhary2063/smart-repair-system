
import { useNavigate, Link } from "react-router-dom";
import { logoutUser } from "../services/api";

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const username = user.username || "User";
    const email = user.email || "Not provided";
    const role = user.role || "USER";

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
        }
    };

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

                    {/* USER Navigation */}
                    {role === "USER" && (
                        <>
                            <h4>Customer Services</h4>

                            <Link to="/repairs">
                                Submit Repair Request
                            </Link>

                            <Link to="/my-repairs">
                                My Repairs
                            </Link>

                            <Link to="/technicians">
                                Find Technicians
                            </Link>
                        </>
                    )}

                    {/* TECHNICIAN Navigation */}
                    {role === "TECHNICIAN" && (
                        <>
                            <h4>Technician Services</h4>

                            <Link to="/technician/repairs">
                                Available Repair Requests
                            </Link>

                            <Link to="/technician/assigned">
                                My Services
                            </Link>
                        </>
                    )}

                    {/* ADMIN Navigation */}
                    {role === "ADMIN" && (
                        <>
                            <h4>Administration</h4>

                            <Link to="/admin/overview">
                                System Overview
                            </Link>

                            <Link to="/admin/users">
                                Manage Users
                            </Link>

                            <Link to="/admin/technicians">
                                Manage Technicians
                            </Link>

                            <Link to="/admin/feedback">
                                Customer Feedback
                            </Link>

                            <Link to="/admin/technician-performance">
                                Technician Performance
                            </Link>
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
                    <h2>Dashboard</h2>
                    <p>Welcome, {username}!</p>
                </header>

                <section className="welcome-section">

                    <h1>
                        Welcome to SMART Repair & Maintenance System
                    </h1>

                    <p>
                        Manage your repair and maintenance activities
                        efficiently.
                    </p>

                </section>

                {/* Account Information */}
                <section className="dashboard-cards">

                    <div className="dashboard-card">
                        <h3>Account Information</h3>
                        <p><strong>Username:</strong> {username}</p>
                        <p><strong>Email:</strong> {email}</p>
                        <p><strong>Role:</strong> {role}</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>Account Security</h3>
                        <p>Keep your account secure.</p>

                        <Link to="/change-password">
                            Change Password
                        </Link>
                    </div>

                    <div className="dashboard-card">
                        <h3>My Profile</h3>
                        <p>View and update your account information.</p>

                        <Link to="/profile">
                            View Profile
                        </Link>
                    </div>

                </section>

                {/* USER Workspace */}
                {role === "USER" && (
                    <section className="dashboard-info">

                        <h2>Customer Workspace</h2>

                        <p>
                            Submit repair requests, track repair progress,
                            and share feedback about completed services.
                        </p>

                        <div className="dashboard-cards">

                            <div className="dashboard-card">
                                <h3>Submit Repair Request</h3>
                                <p>Report a device problem.</p>

                                <Link to="/repairs">
                                    Create Request
                                </Link>
                            </div>

                            <div className="dashboard-card">
                                <h3>My Repairs</h3>
                                <p>Track your repair requests.</p>

                                <Link to="/my-repairs">
                                    View Repairs
                                </Link>
                            </div>

                        </div>

                    </section>
                )}

                {/* TECHNICIAN Workspace */}
                {role === "TECHNICIAN" && (
                    <section className="dashboard-info">

                        <h2>Technician Workspace</h2>

                        <p>
                            Manage available repair requests and
                            update the progress of assigned services.
                        </p>

                        <div className="dashboard-cards">

                            <div className="dashboard-card">
                                <h3>Available Requests</h3>
                                <p>View customer repair requests.</p>

                                <Link to="/technician/repairs">
                                    View Requests
                                </Link>
                            </div>

                            <div className="dashboard-card">
                                <h3>My Services</h3>
                                <p>Manage your assigned repairs.</p>

                                <Link to="/technician/assigned">
                                    View Services
                                </Link>
                            </div>

                        </div>

                    </section>
                )}

                {/* ADMIN Workspace */}
                {role === "ADMIN" && (
                    <section className="dashboard-info">

                        <h2>Administrator Workspace</h2>

                        <p>
                            Monitor system statistics, manage users and
                            technicians, review customer feedback, and
                            monitor technician performance.
                        </p>

                        <div className="dashboard-cards">

                            <div className="dashboard-card">
                                <h3>System Overview</h3>
                                <p>
                                    Monitor total users, technicians,
                                    repairs, and customer satisfaction.
                                </p>

                                <Link to="/admin/overview">
                                    View System Overview
                                </Link>
                            </div>

                            <div className="dashboard-card">
                                <h3>Manage Users</h3>
                                <p>View and manage system users.</p>

                                <Link to="/admin/users">
                                    Manage Users
                                </Link>
                            </div>

                            <div className="dashboard-card">
                                <h3>Manage Technicians</h3>
                                <p>Manage technician accounts.</p>

                                <Link to="/admin/technicians">
                                    Manage Technicians
                                </Link>
                            </div>

                            <div className="dashboard-card">
                                <h3>Customer Feedback</h3>
                                <p>Review customer ratings and comments.</p>

                                <Link to="/admin/feedback">
                                    View Customer Feedback
                                </Link>
                            </div>

                            <div className="dashboard-card">
                                <h3>Technician Performance</h3>
                                <p>
                                    Monitor technician ratings and
                                    customer satisfaction.
                                </p>

                                <Link to="/admin/technician-performance">
                                    View Performance
                                </Link>
                            </div>

                        </div>

                    </section>
                )}

            </main>

        </div>
    );
}

export default Dashboard;
