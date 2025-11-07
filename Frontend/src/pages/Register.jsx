import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Phone, ChevronDown, Facebook, Instagram, Aperture, Store, Eye, EyeOff} from 'lucide-react'; 
import { FaGoogle } from "react-icons/fa";
import { useAuth } from '../context/AuthContext'; 
import RegisterImage from "../assets/Register.jpg";
import PrivacyModal from "../components/PrivacyModal"
import TermsModal from '../components/TermsModal';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth(); 
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'customer',
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [termModal, setTermModal] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    if (!formData.role) {
      toast.error("Please select your role.");
      setLoading(false);
      return;
    }

    try {
      const res = await register(formData); 
      toast.success(res?.message);
      navigate('/verify-otp'); 
    } catch (error) {
      toast.error(error.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignup = (platform) => {
    const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
    const redirectMap = {
      Google: `${baseURL}/api/auth/google`,
      Facebook: `${baseURL}/api/auth/facebook`,
      Instagram: `${baseURL}/api/auth/instagram`,
    };

    const signupURL = redirectMap[platform];

    if (signupURL) {
      toast.loading(`Redirecting to ${platform}...`, { duration: 1000 });
      window.location.href = signupURL;
    } else {
      toast.error("Unsupported platform selected.");
    }
  };

  const IconWrapper = ({ children }) => (
    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-orange-500">
      {children}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      <div 
        className="hidden lg:flex flex-1 items-center justify-center p-8 bg-cover bg-center"
        style={{ 
            backgroundImage: `url(${RegisterImage})`,
            boxShadow: 'inset 0 0 0 2000px rgba(0, 0, 0, 0.4)'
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
      
      <div className="flex-1 flex items-center justify-center bg-white p-6 sm:p-12">
        <div className="w-full max-w-lg mx-auto bg-white p-8 sm:p-10 rounded-3xl">
          <h2 className="text-4xl font-extrabold text-center mb-2 text-gray-900">
            Create Account
          </h2>
          <p className="text-center mb-8 text-gray-500">
            Register below to get started.
          </p>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="relative">
              <IconWrapper><User size={20} /></IconWrapper>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name" 
                required 
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
              />
            </div>
            
            <div className="relative">
              <IconWrapper><Mail size={20} /></IconWrapper>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address" 
                required 
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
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
            
            <div className="relative">
              <IconWrapper><Phone size={20} /></IconWrapper>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number (+251xxxxxxxxx)" 
                required
                className="w-full px-5 pl-10 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 transition shadow-sm"
              />
            </div>
            
            <div className="relative">
              <IconWrapper>{formData.role === 'owner' ? <Store size={20} /> : <Aperture size={20} />}</IconWrapper>
              <select 
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-5 pl-10 py-3 rounded-xl appearance-none pr-10 border border-gray-300 focus:ring-2 focus:ring-orange-500 text-gray-800 transition shadow-sm"
              >
                <option value="customer">I am a Customer</option>
                <option value="owner">I am a Bakery Owner</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                <ChevronDown size={20} />
              </div>
            </div>
              {/* ✅ Privacy & Terms Checkbox */}
              <div className="flex items-center justify-center mt-2">
                <input
                  id="terms"
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={() => setAcceptedTerms(!acceptedTerms)}
                  className="cp h-4 w-4 text-indigo-600 border-gray-300 rounded"
                  required
                />
              <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                I have read and agree to the{" "}
                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className="cp text-orange-600 hover:underline"
                >
                  Privacy Policy
                </button>
                 {` & `}
                <button
                  type="button"
                  onClick={() => setTermModal(true)}
                  className="cp text-orange-600 hover:underline"
                >
                  Terms
                </button>
              </label>
              </div>            
            <button 
              type="submit" 
              className={` ${acceptedTerms ? 'cp' : 'cursor-not-allowed'} w-full py-3 rounded-xl bg-orange-600 text-white text-lg font-bold transition-all shadow-lg hover:bg-orange-700 hover:shadow-xl disabled:opacity-50 mt-8`}
              disabled={loading || !acceptedTerms}
            >
              {loading ? 'Processing...' : 'Register'}
            </button>
          </form>
          
          {formData.role === 'owner' && <div className="flex justify-center space-x-6 my-6">
            {/* <button onClick={() => handleSocialSignup('Facebook')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-white text-xl transition-all shadow-md hover:shadow-lg border border-gray-200 text-orange-600 hover:bg-orange-600 hover:text-white">
              <Facebook size={24} />
            </button> */}
            <button onClick={() => handleSocialSignup('Google')} className="w-full flex items-center justify-center space-x-3 py-3 rounded-xl border border-gray-300 cp hover:bg-orange-600 hover:text-white transition">
            <FaGoogle className="text-black hover:text-white" size={20} />
            <span className="font-medium">
              Continue with Google
            </span>
            </button>
            {/* <button onClick={() => handleSocialSignup('Instagram')} className="cp flex items-center justify-center w-12 h-12 rounded-full bg-white text-xl transition-all shadow-md hover:shadow-lg border border-gray-200 text-orange-600 hover:bg-orange-600 hover:text-white">
              <Instagram size={24} />
            </button> */}
          </div>}

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-sm font-medium">
              OR Sign Up with
            </span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <div className="text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-orange-600 font-bold hover:underline">Sign In here</Link>
          </div>
        </div>
      </div>
      <PrivacyModal 
        isOpen = {showModal}
        onClose = {() => setShowModal(false)}
      />
      <TermsModal 
        isOpen = {termModal}
        onClose = {() => setTermModal(false)}
      />
    </div>
  );
};

export default Register;