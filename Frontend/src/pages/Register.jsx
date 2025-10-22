import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
// Using Lucide Icons for consistency
import { User, Mail, Lock, Phone, ChevronDown, Facebook, Instagram, Aperture, Store } from 'lucide-react'; 
// Replaced external react-icons/fa imports with Lucide or simple text for stability
import {FaGoogle} from "react-icons/fa"
import { useAuth } from '../context/AuthContext'; // Assuming AuthContext has a register function
import RegisterImage from "../assets/Register.jpg"

const Register = () => {
  const navigate = useNavigate();
  // IMPORTANT: Reverting logic usage back to original provided code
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

  // Helper component for consistent icon placement
  const IconWrapper = ({ children }) => (
    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-orange-500">
      {children}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      {/* Left Panel with Image (Mocked) */}
      <div 
        className="hidden lg:flex flex-1 items-center justify-center p-8 bg-cover bg-center"
        style={{ 
            backgroundImage: `url(${RegisterImage})`,
            boxShadow: 'inset 0 0 0 2000px rgba(0, 0, 0, 0.4)' // Dark overlay
        }}
      >
        <div className="text-center z-10 p-4">
          <h1 className="text-5xl font-extrabold text-white tracking-wider">
            ABC
          </h1>
          <p className="text-2xl text-orange-300 mt-2 font-semibold">
            Join Adama's Sweetest Community
          </p>
        </div>
      </div>
      
      {/* Right Panel with Form */}
      <div className="flex-1 flex items-center justify-center bg-white p-6 sm:p-12">
        <div className="w-full max-w-lg mx-auto bg-white p-8 sm:p-10 rounded-3xl">
          <h2 className="text-4xl font-extrabold text-center mb-2 text-gray-900">
            Create Account
          </h2>
          <p className="text-center mb-8 text-gray-500">
            Register below to get started.
          </p>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Name Input with Icon */}
            <div className="relative">
              <IconWrapper><User size={20} /></IconWrapper>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name" 
                required 
                // Added pl-10 for icon space
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
              />
            </div>
            
            {/* Email Input with Icon */}
            <div className="relative">
              <IconWrapper><Mail size={20} /></IconWrapper>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address" 
                required 
                // Added pl-10 for icon space
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
              />
            </div>
            
            {/* Password Input with Icon */}
            <div className="relative">
              <IconWrapper><Lock size={20} /></IconWrapper>
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password (Min 8 characters)" 
                required 
                minLength={8}
                // Added pl-10 for icon space
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
              />
            </div>
            
            {/* Phone Input with Icon */}
            <div className="relative">
              <IconWrapper><Phone size={20} /></IconWrapper>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number (+251xxxxxxxxx)" 
                required
                // Added pl-10 for icon space
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
              />
            </div>
            
            {/* Role Selection with Icon */}
            <div className="relative">
              <IconWrapper>{formData.role === 'owner' ? <Store size={20} /> : <Aperture size={20} />}</IconWrapper>
              <select 
                name="role"
                value={formData.role}
                onChange={handleChange}
                // Added pl-10 for icon space
                className="w-full px-5 pl-10 py-3 rounded-xl appearance-none pr-10 border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 transition shadow-sm"
              >
                <option value="customer">I am a Customer</option>
                <option value="owner">I am a Bakery Owner</option>
              </select>
              {/* Custom arrow icon for the select box */}
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                <ChevronDown size={20} />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="cp w-full py-3 rounded-xl bg-orange-600 text-white text-lg font-bold transition-all shadow-lg hover:bg-orange-700 hover:shadow-xl disabled:opacity-50 mt-8"
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Register'}
            </button>
          </form>
          
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm font-medium">
              OR Sign Up with
            </span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          
          {/* Social Sign-up Icons (using Lucide icons and brand colors) */}
          <div className="flex justify-center space-x-6 mb-8">
            <button onClick={() => handleSocialSignup('Facebook')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-white text-xl transition-all shadow-md hover:shadow-lg border border-gray-200 text-blue-600 hover:bg-blue-600 hover:text-white">
              <Facebook size={24} />
            </button>
            <button onClick={() => handleSocialSignup('Google')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-white text-xl transition-all shadow-md hover:shadow-lg border border-gray-200 text-red-600 hover:bg-red-600 hover:text-white">
              {/* Using Aperture as a generic icon placeholder for Google */}
              <FaGoogle size={24} /> 
            </button>
            <button onClick={() => handleSocialSignup('Instagram')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-white text-xl transition-all shadow-md hover:shadow-lg border border-gray-200 text-pink-600 hover:bg-pink-600 hover:text-white">
              <Instagram size={24} />
            </button>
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
