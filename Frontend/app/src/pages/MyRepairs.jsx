import { useEffect, useState } from "react";
import { getRepairRequests } from "../services/api";

function MyRepairs() {
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRepairs = async () => {
            try {
                const data = await getRepairRequests();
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
        return <p>Loading your repair requests...</p>;
    }

    return (
        <div className="profile-container">
            <div className="profile-card">
                <h2>My Repair Requests</h2>

                {error && <p className="error">{error}</p>}

                {!error && repairs.length === 0 && (
                    <p>You haven't submitted any repair requests yet.</p>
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
                            Submitted:{" "}
                            {new Date(repair.created_at).toLocaleString()}
                        </small>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MyRepairs;