import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { changePassword } from "../services/api";

function ChangePassword() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        old_password: "",
        new_password: "",
        confirm_new_password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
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
        setSuccess("");
        setLoading(true);

        try {
            const data = await changePassword(formData);

            setSuccess(data.message || "Password changed successfully!");

            // Django invalidates the old authentication token.
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-container">

            <h1>Change Password</h1>
            <p>Update your account password securely.</p>

            <div className="profile-card">

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {success && (
                    <p className="success-message">{success}</p>
                )}

                <form onSubmit={handleSubmit}>

                    <input
                        type="password"
                        name="old_password"
                        placeholder="Current Password"
                        value={formData.old_password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="new_password"
                        placeholder="New Password"
                        value={formData.new_password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="confirm_new_password"
                        placeholder="Confirm New Password"
                        value={formData.confirm_new_password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Updating..." : "Change Password"}
                    </button>

                </form>

                <Link to="/profile" className="back-button">
                    Back to Profile
                </Link>

            </div>
        </div>
    );
}

export default ChangePassword;