import React, { useState } from 'react';
import { resetPassword } from '../services/auth'; // Adjust the import based on your actual function
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const ResetPassword = () => {
  const [email, setEmail] = useState(''); // State for email
  const [otp, setOtp] = useState(''); // State for OTP
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // Initialize useNavigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const response = await resetPassword({ email, otp, newPassword });
      if (response.message) {
        setMessage('Password reset successfully, Redirecting to Login . . .');
        setTimeout(() => {
          navigate('/login'); // Redirect to login after a delay
        }, 2000); // Delay for 2 seconds
      } else {
        setMessage('Password reset failed. Please try again.');
      }
    } catch (error) {
      console.error('Reset failed:', error);
      setMessage('Reset failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#001139] to-[#000] p-8">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-semibold text-center mb-6">Reset Password</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <input
              type="email" // Email input
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="w-full px-5 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <input
              type="text" // OTP input
              name="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              required
              className="w-full px-5 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <input
              type="password"
              name="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New Password"
              required
              className="w-full px-5 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <input
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              required
              className="w-full px-5 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 rounded-full bg-orange-500 text-white text-lg font-bold transition-colors hover:bg-orange-600"
            disabled={loading}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
        {message && <div className="mt-4 text-center text-red-500">{message}</div>}
      </div>
    </div>
  );
};

export default ResetPassword;