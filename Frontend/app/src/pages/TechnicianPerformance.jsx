import { useEffect, useState } from "react";
import { getTechnicianPerformance } from "../services/api";

function TechnicianPerformance() {
    const [performance, setPerformance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPerformance = async () => {
            try {
                const data = await getTechnicianPerformance();
                setPerformance(
                    Array.isArray(data) ? data : data.results || []
                );
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPerformance();
    }, []);

    if (loading) {
        return <p>Loading technician performance...</p>;
    }

    return (
        <div className="profile-container">
            <div className="profile-card">
                <h2>Technician Performance Dashboard</h2>

                <p>
                    Monitor technician ratings and customer satisfaction.
                </p>

                {error && <p className="error">{error}</p>}

                {!error && performance.length === 0 && (
                    <p>No technician feedback available yet.</p>
                )}

                {performance.map((item, index) => (
                    <div className="dashboard-card" key={item.technician_id}>
                        <h3>
                            #{index + 1} {item.technician__username}
                        </h3>

                        <p>
                            <strong>Average Rating:</strong>{" "}
                            ⭐ {Number(item.average_rating).toFixed(1)}/5
                        </p>

                        <p>
                            <strong>Total Customer Reviews:</strong>{" "}
                            {item.total_feedback}
                        </p>

                        <p>
                            <strong>Performance:</strong>{" "}
                            {Number(item.average_rating) >= 4
                                ? "Excellent"
                                : Number(item.average_rating) >= 3
                                ? "Good"
                                : "Needs Improvement"}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TechnicianPerformance;