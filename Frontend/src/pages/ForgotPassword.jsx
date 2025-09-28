import React, { useState } from 'react';
import { requestPasswordReset } from '../services/auth'; // Adjust the import based on your actual function
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await requestPasswordReset({ email });
      if (response.success) {
        setMessage('Password reset link sent to your email.');
      } else {
        setMessage('Failed to send reset link. Please try again.');
      }
      navigate('/reset')
    } catch (error) {
      console.error('Request failed:', error);
      setMessage('Request failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#001139] to-[#000] p-8">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-semibold text-center mb-6">Forgot Password</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-5 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 rounded-full bg-orange-500 text-white text-lg font-bold transition-colors hover:bg-orange-600"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
        {message && <div className="mt-4 text-center text-green-500">{message}</div>}
      </div>
    </div>
  );
};

export default ForgotPassword;