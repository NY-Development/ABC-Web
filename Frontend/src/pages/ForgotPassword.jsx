import React, { useState } from 'react';
import { requestPasswordReset } from '../services/auth'; // Adjust the import based on your actual function
import { useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react'; // Added icons for input and loading

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Original logic remains unchanged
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

  // Helper component for consistent icon placement
  const IconWrapper = ({ children }) => (
    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-orange-500">
      {children}
    </div>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 sm:p-8 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10 transition-all duration-300">
        
        {/* Back Link */}
        <button 
          onClick={() => navigate('/login')} 
          className="flex items-center cp text-sm font-medium text-gray-500 hover:text-orange-600 transition-colors mb-6"
          aria-label="Back to Login"
        >
          <ArrowLeft size={16} className="mr-1" />
          Back to Login
        </button>

        {/* Header & Informational Text */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
            Forgot Password?
          </h2>
          <p className="text-gray-600">
            Enter your email address below to receive a secure password reset link.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email Input with Icon */}
          <div className="relative">
            <IconWrapper><Mail size={20} /></IconWrapper>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
              // Added pl-12 for icon spacing, rounded-xl for consistency
              className="w-full pl-12 pr-5 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 flex items-center justify-center rounded-xl bg-orange-600 text-white text-lg font-bold transition-all duration-300 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            disabled={loading}
          >
            {loading ? (
              <><Loader2 size={20} className="animate-spin mr-2" /> Sending Request...</>
            ) : (
              'Send Reset Link'
            )}
          </button>
        </form>

        {/* Message Display */}
        {message && (
          <div className={`mt-6 p-4 rounded-xl text-center font-medium ${
            message.includes('Password reset link sent') ? 'bg-green-100 text-green-700 border border-green-300' : 'bg-red-100 text-red-700 border border-red-300'
          }`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;