import { useEffect, useState } from "react";
import {
    getRepairRequests,
    submitRepairFeedback
} from "../services/api";

function MyRepairs() {
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [ratings, setRatings] = useState({});
    const [comments, setComments] = useState({});
    const [submitting, setSubmitting] = useState({});
    const [feedbackMessages, setFeedbackMessages] = useState({});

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

    useEffect(() => {
        fetchRepairs();
    }, []);

    const repairSteps = [
        { status: "PENDING", label: "Request Submitted" },
        { status: "ASSIGNED", label: "Technician Assigned" },
        { status: "IN_PROGRESS", label: "Repair In Progress" },
        { status: "COMPLETED", label: "Completed" }
    ];

    const getProgress = (status) => {
        if (status === "CANCELLED") return -1;

        return repairSteps.findIndex(
            (step) => step.status === status
        );
    };

    const handleFeedbackSubmit = async (repairId) => {
        const rating = ratings[repairId];
        const comment = comments[repairId] || "";

        if (!rating) {
            setFeedbackMessages((prev) => ({
                ...prev,
                [repairId]: "Please select a star rating."
            }));
            return;
        }

        try {
            setSubmitting((prev) => ({
                ...prev,
                [repairId]: true
            }));

            await submitRepairFeedback({
                repair: repairId,
                rating: rating,
                comment: comment
            });

            setFeedbackMessages((prev) => ({
                ...prev,
                [repairId]: "Thank you! Your feedback was submitted successfully."
            }));

            await fetchRepairs();

        } catch (err) {
            setFeedbackMessages((prev) => ({
                ...prev,
                [repairId]: err.message
            }));
        } finally {
            setSubmitting((prev) => ({
                ...prev,
                [repairId]: false
            }));
        }
    };

    if (loading) {
        return <p>Loading your repair requests...</p>;
    }

    return (
        <div className="profile-container">
            <div className="profile-card">

                <h2>My Repair Requests</h2>

                <p>Track the progress of your repair requests.</p>

                {error && <p className="error">{error}</p>}

                {!error && repairs.length === 0 && (
                    <p>You haven't submitted any repair requests yet.</p>
                )}

                {repairs.map((repair) => {
                    const progress = getProgress(repair.status);

                    return (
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
                                <strong>Technician:</strong>{" "}
                                {repair.technician_name || "Not assigned yet"}
                            </p>

                            <p>
                                <strong>Current Status:</strong>{" "}
                                {repair.status.replaceAll("_", " ")}
                            </p>

                            <small>
                                Submitted:{" "}
                                {new Date(
                                    repair.created_at
                                ).toLocaleString()}
                            </small>

                            <hr />

                            <h4>Repair Progress</h4>

                            {repair.status === "CANCELLED" ? (
                                <p className="error">
                                    This repair request has been cancelled.
                                </p>
                            ) : (
                                <div className="repair-progress">
                                    {repairSteps.map((step, index) => (
                                        <div
                                            key={step.status}
                                            className="progress-step"
                                        >
                                            <span
                                                className={
                                                    index <= progress
                                                        ? "progress-circle active"
                                                        : "progress-circle"
                                                }
                                            >
                                                {index < progress ? "✓" : index + 1}
                                            </span>

                                            <span
                                                className={
                                                    index <= progress
                                                        ? "progress-label active"
                                                        : "progress-label"
                                                }
                                            >
                                                {step.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {repair.status === "COMPLETED" && (
                                <div>
                                    <p className="success">
                                        Your repair has been completed successfully!
                                    </p>

                                    <hr />

                                    <h4>Customer Feedback</h4>

                                    {repair.feedback ? (
                                        <div>
                                            <p>
                                                <strong>Your Rating:</strong>{" "}
                                                {"⭐".repeat(repair.feedback.rating)}
                                            </p>

                                            <p>
                                                <strong>Your Comment:</strong>{" "}
                                                {repair.feedback.comment || "No comment provided."}
                                            </p>

                                            <p className="success">
                                                Thank you for your feedback!
                                            </p>
                                        </div>
                                    ) : (
                                        <div>
                                            <p>How was your repair experience?</p>

                                            <div>
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        type="button"
                                                        key={star}
                                                        onClick={() =>
                                                            setRatings((prev) => ({
                                                                ...prev,
                                                                [repair.id]: star
                                                            }))
                                                        }
                                                        style={{
                                                            fontSize: "28px",
                                                            border: "none",
                                                            background: "none",
                                                            cursor: "pointer",
                                                            color:
                                                                star <= (ratings[repair.id] || 0)
                                                                    ? "orange"
                                                                    : "gray"
                                                        }}
                                                    >
                                                        ★
                                                    </button>
                                                ))}
                                            </div>

                                            <textarea
                                                placeholder="Share your experience..."
                                                value={comments[repair.id] || ""}
                                                onChange={(e) =>
                                                    setComments((prev) => ({
                                                        ...prev,
                                                        [repair.id]: e.target.value
                                                    }))
                                                }
                                                rows="3"
                                                style={{
                                                    width: "100%",
                                                    marginTop: "10px"
                                                }}
                                            />

                                            <br />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleFeedbackSubmit(repair.id)
                                                }
                                                disabled={submitting[repair.id]}
                                            >
                                                {submitting[repair.id]
                                                    ? "Submitting..."
                                                    : "Submit Feedback"}
                                            </button>

                                            {feedbackMessages[repair.id] && (
                                                <p>
                                                    {feedbackMessages[repair.id]}
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}

                        </div>
                    );
                })}

            </div>
        </div>
    );
}

export default MyRepairs;