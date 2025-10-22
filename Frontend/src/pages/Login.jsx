import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import LoginImage from "../assets/Login.jpg"
import { FaFacebookF, FaGoogle, FaInstagram } from 'react-icons/fa';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  // Destructure login from useAuth, which contains the API/token logic
  const { login, user } = useAuth(); 
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Assuming AuthContext's login expects an object or spreads the credentials
      // The previous AuthContext example expected (credentials)
      await login(formData); 

      // Determine redirect path based on the user role retrieved after successful login
      const destination = user?.role === 'owner' ? '/owner/dashboard' : '/bakeries';
      
      toast.success("Login successful!");
      navigate(destination);
      window.location.reload(); // Hard reload to ensure full app state reset/auth check
      
    } catch (error) {
      // The AuthContext handles the error logging and initial toast, 
      // but we add a generic failure message here as a fallback
      console.error('Login failed in Login.jsx:', error); 
      // AuthContext should handle user feedback, but if it fails silently:
      // toast.error("Login failed. Check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  // Mock function for social sign-in
  const handleSocialSignIn = (platform) => {
    toast.info(`Initiating ${platform} sign-in (requires external configuration).`);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Panel with Image (Mocked) */}
      <div 
        className="hidden md:flex flex-1 items-center justify-center p-8 bg-cover bg-center bg-gray-900"
      style={{ backgroundImage: `url(${LoginImage})` }}
      >
        <div className="text-center p-6 rounded-xl">
            <h1 className="text-5xl font-extrabold text-white">ABC</h1>
            <p className="text-xl text-orange-400 mt-2">The Sweetest Way to Order</p>
        </div>
      </div>
      
      {/* Right Panel with Form */}
      <div className="flex-1 flex items-center justify-center bg-white p-6 sm:p-8">
        <div className="w-full max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-2xl">
          <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800">Welcome Back</h2>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Email */}
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address" 
              required 
              className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition"
            />
            
            {/* Password */}
            <input 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password" 
              required 
              className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition"
            />
            
            {/* Submit Button */}
            <button 
              type="submit" 
              className="cp w-full py-3 rounded-xl bg-orange-600 text-white text-lg font-bold transition-colors shadow-md hover:bg-orange-700 disabled:opacity-50 mt-8"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          
          <div className="text-center mt-4 mb-6">
            <Link to="/forgot" className="text-orange-600 font-semibold hover:underline text-sm">Forgot Password?</Link>
          </div>
          
          <div className="text-center my-6 text-gray-500 text-sm">
            Or Sign In with
          </div>
          
          {/* Social Sign-in Icons */}
          <div className="flex justify-center space-x-5 mb-8">
            <button onClick={() => handleSocialSignIn('Facebook')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-blue-600 text-xl transition-colors hover:bg-blue-600 hover:text-white border border-gray-200"><FaFacebookF /></button>
            <button onClick={() => handleSocialSignIn('Google')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-red-600 text-xl transition-colors hover:bg-red-600 hover:text-white border border-gray-200"><FaGoogle /></button>
            <button onClick={() => handleSocialSignIn('Instagram')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-pink-600 text-xl transition-colors hover:bg-pink-600 hover:text-white border border-gray-200"><FaInstagram /></button>
          </div>

          <div className="text-center text-sm text-gray-600">
            New to this platform? <Link to="/register" className="text-orange-600 font-bold hover:underline">Sign Up here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;