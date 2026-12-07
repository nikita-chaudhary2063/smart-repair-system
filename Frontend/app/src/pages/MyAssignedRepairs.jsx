import { useEffect, useState } from "react";

import {
    getAssignedRepairs,
    updateRepairStatus
} from "../services/api";

function MyAssignedRepairs() {
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchRepairs = async () => {
        try {
            setError("");
            const data = await getAssignedRepairs();
            setRepairs(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRepairs();
    }, []);

    const handleStatusUpdate = async (repairId, newStatus) => {
        try {
            setUpdatingId(repairId);
            setError("");
            setSuccess("");

            const result = await updateRepairStatus(
                repairId,
                newStatus
            );

            setSuccess(result.message);

            await fetchRepairs();

        } catch (err) {
            setError(err.message);
        } finally {
            setUpdatingId(null);
        }
    };

    if (loading) {
        return <p>Loading your assigned repairs...</p>;
    }

    return (
        <div className="profile-container">
            <div className="profile-card">

                <h2>My Assigned Repairs</h2>

                {error && (
                    <p className="error">{error}</p>
                )}

                {success && (
                    <p className="success">{success}</p>
                )}

                {repairs.length === 0 && !error && (
                    <p>You have no assigned repair requests yet.</p>
                )}

                {repairs.map((repair) => (
                    <div
                        className="dashboard-card"
                        key={repair.id}
                    >
                        <h3>{repair.title}</h3>

                        <p>
                            <strong>Category:</strong>{" "}
                            {repair.category}
                        </p>

                        <p>
                            <strong>Description:</strong>{" "}
                            {repair.description}
                        </p>

                        <p>
                            <strong>Customer:</strong>{" "}
                            {repair.username}
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            {repair.status}
                        </p>

                        <small>
                            Submitted:{" "}
                            {new Date(
                                repair.created_at
                            ).toLocaleString()}
                        </small>

                        <br /><br />

                        {repair.status === "ASSIGNED" && (
                            <button
                                onClick={() =>
                                    handleStatusUpdate(
                                        repair.id,
                                        "IN_PROGRESS"
                                    )
                                }
                                disabled={updatingId !== null}
                            >
                                {updatingId === repair.id
                                    ? "Updating..."
                                    : "Start Repair"}
                            </button>
                        )}

                        {repair.status === "IN_PROGRESS" && (
                            <button
                                onClick={() =>
                                    handleStatusUpdate(
                                        repair.id,
                                        "COMPLETED"
                                    )
                                }
                                disabled={updatingId !== null}
                            >
                                {updatingId === repair.id
                                    ? "Updating..."
                                    : "Mark as Completed"}
                            </button>
                        )}

                        {repair.status === "COMPLETED" && (
                            <p className="success">
                                Repair Completed!
                            </p>
                        )}

                    </div>
                ))}

            </div>
        </div>
    );
}

export default MyAssignedRepairs;