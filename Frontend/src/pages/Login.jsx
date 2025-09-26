import React, { useState, useContext } from 'react';
import { loginUser } from '../services/auth';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaFacebookF, FaGoogle, FaInstagram } from 'react-icons/fa';
import loginImage from '../assets/Login.jpg';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { email, password } = formData;
      const response = await loginUser({ email, password });

      if (response.token) {
        login(response.token);
        toast.success("Login successful!");
        navigate('/dashboard');
      } else {
        toast.error("Login failed. Please try again.");
      }
    } catch (error) {
      console.error('Login failed:', error);
      toast.error(error.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Panel with Image */}
      <div 
        className="hidden md:flex flex-1 items-center justify-center p-8 bg-cover bg-center"
        style={{ backgroundImage: `url(${loginImage})` }}
      >
        <div className="relative flex flex-col items-center justify-center text-center text-white p-4">
            <h1 className="text-4xl font-bold text-orange-500">Adama</h1>
            <h2 className="text-2xl font-normal tracking-wide text-white">Bakery & Cake</h2>
        </div>
      </div>
      
      {/* Right Panel with Form */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-r from-[#001139] to-[#000] text-white p-8">
        <div className="w-full max-w-sm mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-10 text-orange-500">Login</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email" 
                required 
                className="w-full px-5 py-4 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-orange-500 placeholder-gray-400"
              />
            </div>
            <div>
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password" 
                required 
                className="w-full px-5 py-4 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-orange-500 placeholder-gray-400"
              />
            </div>
            <button 
              type="submit" 
              className="cp w-full py-4 rounded-xl bg-orange-500 text-white border-2 border-white text-lg font-bold transition-colors hover:bg-orange-600 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <div className="text-center my-6 text-gray-400 text-sm">
            Or Sign In with
          </div>
          <div className="flex justify-center space-x-5 mb-8">
            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-700 text-white text-xl transition-colors hover:text-orange-500"><FaFacebookF /></a>
            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-700 text-white text-xl transition-colors hover:text-orange-500"><FaGoogle /></a>
            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-700 text-white text-xl transition-colors hover:text-orange-500"><FaInstagram /></a>
          </div>
          <div className="text-center text-sm text-gray-400">
            New to this platform? <a href="/register" className="text-orange-500 font-semibold hover:underline">Sign Up here</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;