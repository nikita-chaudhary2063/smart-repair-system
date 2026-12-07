import { useEffect, useState } from "react";
import { getAvailableRepairs } from "../services/api";

function TechnicianRepairs() {
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRepairs = async () => {
            try {
                const data = await getAvailableRepairs();
                setRepairs(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRepairs();
    }, []);

    if (loading) {
        return <p>Loading available repair requests...</p>;
    }

    return (
        <div className="profile-container">
            <div className="profile-card">
                <h2>Available Repair Requests</h2>

                {error && <p className="error">{error}</p>}

                {!error && repairs.length === 0 && (
                    <p>No pending repair requests available.</p>
                )}

                {repairs.map((repair) => (
                    <div className="dashboard-card" key={repair.id}>
                        <h3>{repair.title}</h3>

                        <p>
                            <strong>Category:</strong> {repair.category}
                        </p>

                        <p>
                            <strong>Description:</strong> {repair.description}
                        </p>

                        <p>
                            <strong>Status:</strong> {repair.status}
                        </p>

                        <small>
                            Submitted by: {repair.username}
                        </small>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TechnicianRepairs;