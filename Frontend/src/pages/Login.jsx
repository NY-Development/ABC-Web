import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import LoginImage from "../assets/Login.jpg";
import { Facebook, Aperture, Instagram, Mail, Lock, LogIn, Eye, EyeOff } from 'lucide-react'; 
import { FaGoogle } from 'react-icons/fa';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth(); 
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // Call the login function from AuthContext
    const loggedInUser = await login(formData);

    // If login() failed (returns object with success:false)
    if (!loggedInUser || !loggedInUser.role) {
      toast.error("Invalid credentials or unverified account.");
      return;
    }

    // Decide destination based on role
    const destination =
      loggedInUser.role === 'owner'
        ? '/additionalInfo'
        : loggedInUser.role === 'admin'
        ? '/admin'
        : '/bakeries';

    // ✅ Success toast
    toast.success(`Welcome back, ${loggedInUser.name || 'User'}!`);

    // Redirect user
    navigate(destination);
  } catch (error) {
    console.error('Login failed:', error);
    const errorMsg =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong during login.';
    toast.error(errorMsg);
  } finally {
    setLoading(false);
  }
};


  const handleSocialSignIn = (platform) => {
    toast.info(`Initiating ${platform} sign-in (requires external configuration).`);
  };

  const IconWrapper = ({ children }) => (
    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-orange-500">
      {children}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <div 
        className="hidden md:flex flex-1 items-center justify-center p-8 bg-cover bg-center bg-gray-900"
        style={{ 
          backgroundImage: `url(${LoginImage})`,
          boxShadow: 'inset 0 0 0 2000px rgba(0, 0, 0, 0.4)' 
        }}
      >
        <div className="text-center p-6 rounded-xl">
            <h1 className="text-5xl font-extrabold text-white">ABC</h1>
            <p className="text-xl text-orange-400 mt-2">The Sweetest Way to Order</p>
        </div>
      </div>
      
      <div className="flex-1 flex items-center justify-center bg-white p-6 sm:p-8">
        <div className="w-full max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-2xl">
          <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800">Welcome Back</h2>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="relative">
              <IconWrapper><Mail size={20} /></IconWrapper>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address" 
                required 
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
              />
            </div>
            
            <div className="relative">
              <IconWrapper><Lock size={20} /></IconWrapper>
              <input 
                type={showPassword ? 'text' : 'password'} 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password (Min 8 characters)" 
                required 
                minLength={8}
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
              />
              <div onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer">
                {showPassword ? <EyeOff size={20} className='text-orange-500'/> : <Eye size={20} className='text-orange-500'/>} {/* Toggle icon based on state */}
              </div>
            </div>

            <div className="flex justify-end text-sm">
                <Link to="/forgot" className="text-orange-600 hover:text-orange-700 font-medium transition-colors">
                    Forgot Password?
                </Link>
            </div>
            
            <button 
              type="submit" 
              className="cp w-full py-3 rounded-xl bg-orange-600 text-white text-lg font-bold transition-colors shadow-md hover:bg-orange-700 disabled:opacity-50 mt-8 flex items-center justify-center space-x-2"
              disabled={loading}
            >
              {loading ? (
                'Logging in...'
              ) : (
                <>
                  <LogIn size={20} />
                  <span>Login</span>
                </>
              )}
            </button>
          </form>
          
          <div className="text-center my-6 text-gray-500 text-sm">
            Or Sign In with
          </div>
          
          <div className="flex justify-center space-x-5 mb-8">
            <button onClick={() => handleSocialSignIn('Facebook')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-blue-600 text-xl transition-colors hover:bg-blue-600 hover:text-white border border-gray-200">
              <Facebook size={20} />
            </button>
            <button onClick={() => handleSocialSignIn('Google')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-red-600 text-xl transition-colors hover:bg-red-600 hover:text-white border border-gray-200">
              <FaGoogle size={20} />
            </button>
            <button onClick={() => handleSocialSignIn('Instagram')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-pink-600 text-xl transition-colors hover:bg-pink-600 hover:text-white border border-gray-200">
              <Instagram size={20} />
            </button>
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