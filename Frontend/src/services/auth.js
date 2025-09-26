import API from './axios';

// Register a new user
export const registerUser = async (userData) => {
  const response = await API.post('/auth/register', userData);
  return response.data;
};

// Login a user
export const loginUser = async (loginData) => {
  const response = await API.post('/auth/login', loginData);
  return response.data;
};

// Verify user's OTP
export const verifyUserOtp = async (verificationData) => {
  const response = await API.post('/auth/verify-otp', verificationData);
  return response.data;
};

// Resend OTP
export const resendUserOtp = async (emailData) => {
  const response = await API.post('/auth/resend-otp', emailData);
  return response.data;
};

// Get user profile
export const getUserProfile = async () => {
  const response = await API.get('/auth/profile');
  return response.data;
};

// Request password reset
export const requestPasswordReset = async (emailData) => {
  const response = await API.post('/auth/request-password-reset', emailData);
  return response.data;
};

// Reset password
export const resetPassword = async (resetData) => {
  const response = await API.post('/auth/reset-password', resetData);
  return response.data;
};