import { useEffect, useState } from "react";
import {
    getAvailableRepairs,
    acceptRepairRequest
} from "../services/api";

function TechnicianRepairs() {
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [acceptingId, setAcceptingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchRepairs = async () => {
        try {
            setError("");
            const data = await getAvailableRepairs();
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

    const handleAccept = async (repairId) => {
        try {
            setAcceptingId(repairId);
            setError("");
            setSuccess("");

            const result = await acceptRepairRequest(repairId);

            setSuccess(result.message);

            await fetchRepairs();
        } catch (err) {
            setError(err.message);
        } finally {
            setAcceptingId(null);
        }
    };

    if (loading) {
        return <p>Loading available repair requests...</p>;
    }

    return (
        <div className="profile-container">
            <div className="profile-card">

                <h2>Available Repair Requests</h2>

                {error && <p className="error">{error}</p>}

                {success && <p className="success">{success}</p>}

                {repairs.length === 0 && !error && (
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

                        <p>
                            <strong>Submitted by:</strong> {repair.username}
                        </p>

                        <small>
                            Submitted:{" "}
                            {new Date(repair.created_at).toLocaleString()}
                        </small>

                        <br /><br />

                        <button
                            onClick={() => handleAccept(repair.id)}
                            disabled={acceptingId !== null}
                        >
                            {acceptingId === repair.id
                                ? "Accepting..."
                                : "Accept Repair"}
                        </button>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default TechnicianRepairs;