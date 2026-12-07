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
export const acceptRepairRequest = async (repairId) => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        `http://127.0.0.1:8000/api/repairs/technician/accept/${repairId}/`,
        {
            method: "POST",
            headers: {
                Authorization: `Token ${token}`,
                "Content-Type": "application/json",
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || "Unable to accept repair request."
        );
    }

    return data;
};
export const getAssignedRepairs = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:8000/api/repairs/technician/assigned/",
        {
            headers: {
                Authorization: `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || "Unable to fetch assigned repairs."
        );
    }

    return data;
};
export const updateRepairStatus = async (repairId, newStatus) => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        `http://127.0.0.1:8000/api/repairs/technician/${repairId}/status/`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Token ${token}`,
            },
            body: JSON.stringify({
                status: newStatus,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || "Unable to update repair status."
        );
    }

    return data;
};
export const submitRepairFeedback = async (feedbackData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:8000/api/repairs/feedback/",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Token ${token}`,
            },
            body: JSON.stringify(feedbackData),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Object.values(data).flat().join(" ") ||
            "Unable to submit feedback."
        );
    }

    return data;
};
export const getAllFeedback = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:8000/api/repairs/admin/feedback/",
        {
            method: "GET",
            headers: {
                Authorization: `Token ${token}`,
                "Content-Type": "application/json",
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Object.values(data).flat().join(" ") ||
            "Unable to fetch feedback."
        );
    }

    return data;
};
export const getTechnicianPerformance = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:8000/api/repairs/admin/technician-performance/",
        {
            method: "GET",
            headers: {
                Authorization: `Token ${token}`,
                "Content-Type": "application/json",
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Object.values(data).flat().join(" ") ||
            "Unable to fetch technician performance."
        );
    }

    return data;
};
export const getAdminDashboardStats = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(
        "http://127.0.0.1:8000/api/repairs/admin/dashboard-stats/",
        {
            method: "GET",
            headers: {
                Authorization: `Token ${token}`,
                "Content-Type": "application/json",
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            Object.values(data).flat().join(" ") ||
            "Unable to fetch dashboard statistics."
        );
    }

    return data;
};