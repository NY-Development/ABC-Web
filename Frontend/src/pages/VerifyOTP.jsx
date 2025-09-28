import React, { useState } from 'react';
import { verifyUserOtp, resendUserOtp } from '../services/auth'; 
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const VerifyOTP = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resentLoading, setResendLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [resendMessage, setResendMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await verifyUserOtp({ email, otp });
      if (response.success) {
        setMessage('User verified successfully. Redirecting to Login . . .');
        navigate('/login');
      } else {
        setMessage('OTP verification failed. Please try again.');
      }
    } catch (error) {
      console.error('Verification failed:', error);
      setMessage('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setResendMessage(''); // Reset previous message
    setResendLoading(true);
    try {
      const response = await resendUserOtp({ email });
      if (response.success) {
        setResendMessage('OTP has been resent. Please check your email.');
        toast.success("OTP resent successfully.");
      } else {
        setResendMessage('Failed to resend OTP. Please try again.');
        toast.error("OTP resend failed.");
      }
    } catch (error) {
      toast.error('Resend OTP failed:', error);
      setResendMessage('Error resending OTP. Please try again.');
    }
    finally{
      setResendLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#001139] to-[#000] p-8">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-semibold text-center mb-6">Verify OTP</h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <input
              type="text"
              name="otp"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              required
              className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-orange-500 text-white text-lg font-bold transition-colors hover:bg-orange-600"
            disabled={loading}
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
        {message && <div className="mt-4 text-center text-blue-500">{message}</div>}
        <button
          onClick={handleResendOtp}
          className="mt-4 w-full py-2 rounded-xl bg-blue-500 text-white font-semibold transition-colors hover:bg-blue-600"
        >
          {resentLoading ? 'Resending OTP' : 'Resend OTP'}
        </button>
        {resendMessage && <div className="mt-4 text-center text-red-500">{resendMessage}</div>}
      </div>
    </div>
  );
};

export default VerifyOTP;