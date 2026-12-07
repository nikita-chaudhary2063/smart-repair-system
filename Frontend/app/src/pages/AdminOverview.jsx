import { useEffect, useState } from "react";
import { getAdminDashboardStats } from "../services/api";

function AdminOverview() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getAdminDashboardStats();
                setStats(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <p>Loading admin dashboard...</p>;
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    const cards = [
        {
            title: "Total Users",
            value: stats.total_users,
            icon: "👥",
        },
        {
            title: "Total Technicians",
            value: stats.total_technicians,
            icon: "🔧",
        },
        {
            title: "Total Repairs",
            value: stats.total_repairs,
            icon: "🛠️",
        },
        {
            title: "Pending Repairs",
            value: stats.pending_repairs,
            icon: "⏳",
        },
        {
            title: "Completed Repairs",
            value: stats.completed_repairs,
            icon: "✅",
        },
        {
            title: "Customer Satisfaction",
            value: `⭐ ${stats.average_rating}/5`,
            icon: "🌟",
        },
    ];

    return (
        <div className="profile-container">
            <div className="profile-card">

                <h2>Admin System Overview</h2>

                <p>
                    Monitor the overall performance of the
                    SMART Repair & Maintenance System.
                </p>

                <div className="dashboard-cards">
                    {cards.map((card, index) => (
                        <div className="dashboard-card" key={index}>
                            <h3>
                                {card.icon} {card.title}
                            </h3>

                            <h2>{card.value}</h2>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default AdminOverview;