import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRepairRequest } from "../services/api";

function RepairRequest() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "LAPTOP",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await createRepairRequest(formData);
            alert("Repair request submitted successfully!");
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-container">
            <div className="profile-card">
                <h2>Submit a Repair Request</h2>
                <p>Describe the technical problem you're experiencing.</p>

                {error && <p className="error">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <label>Problem Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Example: Laptop is not turning on"
                        required
                    />

                    <label>Device Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="LAPTOP">Laptop</option>
                        <option value="MOBILE">Mobile</option>
                        <option value="DESKTOP">Desktop</option>
                        <option value="PRINTER">Printer</option>
                        <option value="NETWORK">Network</option>
                        <option value="OTHER">Other</option>
                    </select>

                    <label>Problem Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Explain the problem in detail..."
                        rows="5"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Submitting..." : "Submit Request"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default RepairRequest;