import { useEffect, useState } from "react";
import { getAllFeedback } from "../services/api";

function AdminFeedback() {
    const [feedback, setFeedback] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFeedback = async () => {
            try {
                const data = await getAllFeedback();
                setFeedback(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFeedback();
    }, []);

    if (loading) {
        return <p>Loading customer feedback...</p>;
    }

    const averageRating = feedback.length
        ? (
            feedback.reduce(
                (total, item) => total + item.rating,
                0
            ) / feedback.length
        ).toFixed(1)
        : "0.0";

    return (
        <div className="profile-container">
            <div className="profile-card">

                <h2>Customer Feedback Management</h2>

                <p>Review customer experiences and technician performance.</p>

                {error && <p className="error">{error}</p>}

                <div className="dashboard-card">
                    <h3>Total Feedback: {feedback.length}</h3>
                    <h3>Average Rating: ⭐ {averageRating}/5</h3>
                </div>

                {!error && feedback.length === 0 && (
                    <p>No customer feedback has been submitted yet.</p>
                )}

                {feedback.map((item) => (
                    <div
                        className="dashboard-card"
                        key={item.id}
                    >
                        <h3>
                            {item.username}
                        </h3>

                        <p>
                            <strong>Technician:</strong>{" "}
                            {item.technician_name}
                        </p>

                        <p>
                            <strong>Repair ID:</strong>{" "}
                            {item.repair}
                        </p>

                        <p>
                            <strong>Rating:</strong>{" "}
                            <span style={{ color: "orange", fontSize: "20px" }}>
                                {"★".repeat(item.rating)}
                                {"☆".repeat(5 - item.rating)}
                            </span>
                            {" "}({item.rating}/5)
                        </p>

                        <p>
                            <strong>Customer Comment:</strong>
                        </p>

                        <p>
                            {item.comment || "No comment provided."}
                        </p>

                        <small>
                            Submitted:{" "}
                            {new Date(item.created_at).toLocaleString()}
                        </small>
                    </div>
                ))}

            </div>
        </div>
    );
}

export default AdminFeedback;