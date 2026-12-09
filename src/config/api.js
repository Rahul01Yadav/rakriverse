// API URL configuration
// Local development uses localhost.
// Production uses the URL configured in Vercel.

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");
// Common API request helper
const apiRequest = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, options);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};

// Register user
export const registerUser = async (userData) => {
  return apiRequest("/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  });
};

// Verify registration OTP
export const verifyRegistrationOTP = async (otpData) => {
  return apiRequest("/auth/verify-registration-otp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(otpData)
  });
};

// Resend registration OTP
export const resendRegistrationOTP = async (data) => {
  return apiRequest("/auth/resend-registration-otp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

// Login user
export const loginUser = async (credentials) => {
  return apiRequest("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(credentials)
  });
};

// Forgot password
export const forgotPassword = async (data) => {
  return apiRequest("/auth/forgot-password", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

// Verify password reset OTP
export const verifyResetOTP = async (data) => {
  return apiRequest("/auth/verify-reset-otp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

// Reset password
export const resetPassword = async (data) => {
  return apiRequest("/auth/reset-password", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

// Update player profile
export const updateProfile = async (profileData, token) => {
  const data = await apiRequest("/auth/profile", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(profileData)
  });

  return data.user;
};

// Change password
export const changePassword = async (passwordData, token) => {
  return apiRequest("/auth/change-password", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(passwordData)
  });
};

// Get logged-in user
export const getCurrentUser = async (token) => {
  const data = await apiRequest("/auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return data.user;
};

// Save completed quiz result
export const saveQuizResult = async (quizData, token) => {
  const data = await apiRequest("/auth/quiz-result", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(quizData)
  });

  return data.user;
};

// Get global leaderboard
export const getLeaderboard = async (token) => {
  return apiRequest("/leaderboard", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};
