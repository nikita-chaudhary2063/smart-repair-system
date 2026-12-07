const API_URL = "http://127.0.0.1:8000/api/accounts";

// Common API request function
async function request(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Token ${token}` }),
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Object.values(data).flat().join(" ") || "Something went wrong"
        );
    }

    return data;
}

// Register user
export const registerUser = (userData) =>
    request("/register/", {
        method: "POST",
        body: JSON.stringify(userData),
    });

// Login user
export const loginUser = (credentials) =>
    request("/login/", {
        method: "POST",
        body: JSON.stringify(credentials),
    });

// Get logged-in user's profile
export const getProfile = () =>
    request("/profile/");

// Logout user
export const logoutUser = () =>
    request("/logout/", {
        method: "POST",
    });
// Change password
export const changePassword = (passwordData) =>
    request("/change-password/", {
        method: "POST",
        body: JSON.stringify(passwordData),
    });
export const forgotPassword = (email) =>
    request("/forgot-password/", {
        method: "POST",
        body: JSON.stringify({ email }),
    });

export const resetPassword = (uid, token, passwordData) =>
    request(`/reset-password/${uid}/${token}/`, {
        method: "POST",
        body: JSON.stringify(passwordData),
    });
export const updateAdminUser = (userId, userData) =>
    request(`/admin/users/${userId}/`, {
        method: "PATCH",
        body: JSON.stringify(userData),
    });
const REPAIRS_API_URL = "http://127.0.0.1:8000/api/repairs";

export const getRepairRequests = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${REPAIRS_API_URL}/`, {
        headers: {
            Authorization: `Token ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error("Unable to fetch repair requests.");
    }

    return data;
};

export const createRepairRequest = async (repairData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${REPAIRS_API_URL}/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
        },
        body: JSON.stringify(repairData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(Object.values(data).flat().join(" "));
    }

    return data;
};
export const getAvailableRepairs = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:8000/api/repairs/technician/available/",
        {
            headers: {
                Authorization: `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || "Unable to fetch available repairs."
        );
    }

    return data;
};