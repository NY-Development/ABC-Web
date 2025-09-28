import React, { useState } from 'react';
import { FaFacebookF, FaGoogle, FaInstagram } from 'react-icons/fa';
import { registerUser } from '../services/auth';
import registerImage from '../assets/Register.jpg';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await registerUser(formData);
      toast.success("User Registered Successfully.");
      navigate('/verifyOTP');
      console.log('Registration Data:', response);
    } catch (error) {
      console.error('Registration failed:', error);
      toast.error("Registration failed. Please try again."); // Added error feedback
    }
    finally{
      setLoading(false)
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Panel with Image */}
      <div 
        className="hidden md:flex flex-1 items-center justify-center p-8 bg-cover bg-center"
        style={{ backgroundImage: `url(${registerImage})` }}
      >
        {/* Image for the left side */}
      </div>
      
      {/* Right Panel with Form */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-r from-[#001139] to-[#000] text-white p-8">
        <div className="w-full max-w-sm mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-10 text-orange-500">Register</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name" 
                required 
                className="w-full px-5 py-4 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-orange-500 placeholder-gray-400"
              />
            </div>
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
            <div>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number(+251xxxxxxxxx)" 
                className="w-full px-5 py-4 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-orange-500 placeholder-gray-400"
              />
            </div>
            <div>
              <select 
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-xl appearance-none pr-10 focus:outline-none focus:ring-2 focus:ring-orange-500 text-orange-500 bg-white placeholder-gray-400"
              >
                <option value="" disabled>Choose your role</option>
                <option value="customer">Customer</option>
                <option value="employee">Employee</option>
              </select>
            </div>
            <button 
              type="submit" 
              className="cp w-full border-2 border-white py-4 rounded-xl bg-orange-500 text-white text-lg font-bold transition-colors hover:bg-orange-600"
            >
              {loading ? 'Registering' : 'Register'}
            </button>
          </form>
          <div className="text-center my-6 text-gray-400 text-sm">
            Or Sign Up with
          </div>
          <div className="flex justify-center space-x-5 mb-8">
            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-700 text-white text-xl transition-colors hover:text-orange-500"><FaFacebookF /></a>
            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-700 text-white text-xl transition-colors hover:text-orange-500"><FaGoogle /></a>
            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-700 text-white text-xl transition-colors hover:text-orange-500"><FaInstagram /></a>
          </div>
          <div className="text-center text-sm text-gray-400">
            Already have an account? <a href="/login" className="text-orange-500 font-semibold hover:underline">Sign In here</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;