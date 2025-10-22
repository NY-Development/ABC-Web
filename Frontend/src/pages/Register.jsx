import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
import RegisterImage from "../assets/Register.jpg"
import { FaFacebookF, FaInstagram, FaGoogle } from 'react-icons/fa'; // Used for visual consistency
import { useAuth } from '../context/AuthContext'; // Assuming AuthContext has a register function

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth(); // Use register function from AuthContext
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'customer', // Default role to customer, per SRS requirements
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Check if role is selected
    if (!formData.role) {
      toast.error("Please select your role.");
      setLoading(false);
      return;
    }

    try {
      // Call the register function from AuthContext
      await register(formData); 
      
      // Since registration now happens in AuthContext and handles JWT/user setting, 
      // we navigate to the home page or a verification page.
      toast.success("Registration successful! Check your email for verification.");
      navigate('/verify-otp'); // Navigate to verification step
      
    } catch (error) {
      // Error is already logged and toasted inside the AuthContext hook
      // Here, we just ensure the user knows it failed.
      toast.error(error.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Mock function for social sign-up (since full Google/FB auth isn't in this file)
  const handleSocialSignup = (platform) => {
    toast.info(`Initiating ${platform} signup (requires external configuration).`);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Panel with Image (Mocked) */}
      <div 
        className="hidden md:flex flex-1 items-center justify-center p-8 bg-cover bg-center bg-gray-900"
        style={{ backgroundImage: `url(${RegisterImage})` }}
      >
        <div className="text-center">
            <h1 className="text-5xl font-extrabold text-white">ABC</h1>
            <p className="text-xl text-orange-400 mt-2">Join Adama's Sweetest Community</p>
        </div>
      </div>
      
      {/* Right Panel with Form */}
      <div className="flex-1 flex items-center justify-center bg-white p-6 sm:p-8">
        <div className="w-full max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-2xl">
          <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800">Create Account</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Name */}
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name" 
              required 
              className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition"
            />
            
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
              placeholder="Password (Min 8 characters)" 
              required 
              minLength={8}
              className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition"
            />
            
            {/* Phone */}
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number (+251xxxxxxxxx)" 
              required
              className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition"
            />
            
            {/* Role Selection */}
            <div className="relative">
              <select 
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-5 py-3 rounded-lg appearance-none pr-10 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 transition"
              >
                <option value="customer">I am a Customer</option>
                <option value="owner">I am a Bakery Owner</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="cp w-full py-3 rounded-xl bg-orange-600 text-white text-lg font-bold transition-colors shadow-md hover:bg-orange-700 disabled:opacity-50 mt-8"
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Register'}
            </button>
          </form>
          
          <div className="text-center my-6 text-gray-500 text-sm">
            Or Sign Up with
          </div>
          
          {/* Social Sign-up Icons */}
          <div className="flex justify-center space-x-5 mb-8">
            <button onClick={() => handleSocialSignup('Facebook')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-blue-600 text-xl transition-colors hover:bg-blue-600 hover:text-white border border-gray-200"><FaFacebookF /></button>
            <button onClick={() => handleSocialSignup('Google')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-red-600 text-xl transition-colors hover:bg-red-600 hover:text-white border border-gray-200"><FaGoogle /></button>
            <button onClick={() => handleSocialSignup('Instagram')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-pink-600 text-xl transition-colors hover:bg-pink-600 hover:text-white border border-gray-200"><FaInstagram /></button>
          </div>

          <div className="text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-orange-600 font-bold hover:underline">Sign In here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;