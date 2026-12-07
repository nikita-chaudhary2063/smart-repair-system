
import { useEffect, useState } from "react";
import { updateAdminUser } from "../services/api";

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/accounts/admin/users/", {
            headers: {
                Authorization: `Token ${localStorage.getItem("token")}`,
                "Content-Type": "application/json",
            },
        })
            .then(async (response) => {
                const data = await response.json();

                if (!response.ok) {
                    throw new Error("Unable to load users. Check admin permissions.");
                }

                return data;
            })
            .then((data) => {
                setUsers(Array.isArray(data) ? data : data.results || []);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    // Update user role or account status
    const handleUpdate = async (userId, userData) => {
        try {
            await updateAdminUser(userId, userData);

            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    user.id === userId
                        ? { ...user, ...userData }
                        : user
                )
            );

            alert("User updated successfully!");
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="profile-container">
            <div className="profile-card">
                <h2>Admin User Management</h2>
                <p>View and manage registered users.</p>

                {loading && <p>Loading users...</p>}
                {error && <p className="error-message">{error}</p>}

                {!loading && !error && (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Account Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.username}</td>
                                    <td>{user.email}</td>

                                    <td>
                                        <select
                                            value={user.role}
                                            onChange={(e) =>
                                                handleUpdate(user.id, {
                                                    role: e.target.value,
                                                })
                                            }
                                        >
                                            <option value="USER">USER</option>
                                            <option value="TECHNICIAN">TECHNICIAN</option>
                                            <option value="ADMIN">ADMIN</option>
                                        </select>
                                    </td>

                                    <td>
                                        <button
                                            onClick={() =>
                                                handleUpdate(user.id, {
                                                    is_active: !user.is_active,
                                                })
                                            }
                                        >
                                            {user.is_active ? "Deactivate" : "Activate"}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default AdminUsers;
