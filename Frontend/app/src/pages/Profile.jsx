import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfile } from "../services/api";

function Profile() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await getProfile();
                setProfile(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <h2>Loading profile...</h2>;

    if (error) return <p className="error-message">{error}</p>;

    return (
        <div className="profile-container">
            <h1>My Profile</h1>
            <p>View your registered account information.</p>

            <div className="profile-card">
                <div className="profile-row">
                    <strong>Username</strong>
                    <span>{profile.username}</span>
                </div>

                <div className="profile-row">
                    <strong>Email</strong>
                    <span>{profile.email}</span>
                </div>

                <div className="profile-row">
                    <strong>First Name</strong>
                    <span>{profile.first_name || "Not provided"}</span>
                </div>

                <div className="profile-row">
                    <strong>Last Name</strong>
                    <span>{profile.last_name || "Not provided"}</span>
                </div>

                <div className="profile-row">
                    <strong>Account Role</strong>
                    <span>{profile.role}</span>
                </div>
            </div>

            <Link to="/dashboard" className="back-button">
                Back to Dashboard
            </Link>
        </div>
    );
}

export default Profile;