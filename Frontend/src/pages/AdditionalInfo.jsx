import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Briefcase, MapPin, Map, Factory, Image, FileText, Send, Loader2, X} from 'lucide-react';
import { useOwner } from "../context/OwnerContext";
import LI from "../assets/LI.jpg"

const AdditionalInfo = () => {
  const { submitAdditionalInfo, submitNewOwner, owner } = useOwner();

  const [info, setInfo] = useState({
    branches: "",
    location: "",
    address: "",
    companyName: "",
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [tradingLicensePreview, setTradingLicensePreview] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const imageInputRef = useRef(null);
  const licenseInputRef = useRef(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInfo({
      ...info,
      [name]: name === "branches" ? parseInt(value) || "" : value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleTradingLicenseChange = (e) => {
    const file = e.target.files[0];
    if (file) {
        setFile(file);
        
        if (file.type === 'application/pdf') {
            setTradingLicensePreview(LI);
        } else {
            const reader = new FileReader();
            reader.onloadend = () => setTradingLicensePreview(reader.result);
            reader.readAsDataURL(file);
        }
    }
  };
  
  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = null; 
    }
  };

  const removeTradingLicense = () => {
    setFile(null);
    setTradingLicensePreview(null);
    if (licenseInputRef.current) {
      licenseInputRef.current.value = null; 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      Object.entries(info).forEach(([key, value]) => formData.append(key, value));
      if (image) formData.append("companyImage", image);
      if (file) formData.append("tradingLicense", file);

      const result = await submitAdditionalInfo(formData);

      // const result = owner
      //   ? await submitAdditionalInfo(formData)
      //   : await submitNewOwner(formData);

      if (result.success) {
        toast.success(result.message || "Information saved successfully!");
        navigate("/owner/dashboard");
      } else {
        toast.error(result.message || "Failed to save info.");
      }
    } catch (error) {
      console.error("Error submitting additional info:", error);
      toast.error("Failed to save info. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const IconWrapper = ({ children }) => (
    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-orange-500">
      {children}
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg space-y-6 border border-gray-200"
      >
        <div className="text-center mb-6">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Complete Your Business Profile
          </h2>
          <p className="text-gray-600 text-sm">
            This information is crucial for verification. Please provide accurate details about your <span className="font-bold">bakery's operations</span> and upload the required <span className="font-bold">legal documents</span>.
          </p>
        </div>

        <div className="relative">
          <IconWrapper><Briefcase size={20} /></IconWrapper>
          <input
            type="text"
            name="companyName"
            value={info.companyName}
            onChange={handleChange}
            placeholder="Official Company Name"
            required
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
          />
        </div>

        <div className="relative">
          <IconWrapper><Factory size={20} /></IconWrapper>
          <input
            type="number"
            name="branches"
            value={info.branches}
            onChange={handleChange}
            placeholder="Number of Branches (e.g., 1 or 3)"
            required
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
          />
        </div>

        <div className="relative">
          <IconWrapper><MapPin size={20} /></IconWrapper>
          <input
            type="text"
            name="location"
            value={info.location}
            onChange={handleChange}
            placeholder="City/Primary Location (e.g., Adama, Addis Ababa)"
            required
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
          />
        </div>

        <div className="relative">
          <IconWrapper><Map size={20} /></IconWrapper>
          <input
            type="text"
            name="address"
            value={info.address}
            onChange={handleChange}
            placeholder="Street Address / Specific Location Details"
            required
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition shadow-sm"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-800 mb-2 flex items-center space-x-2">
            <Image size={18} className="text-orange-500"/>
            <span>Company Logo (Profile Image)</span>
          </label>
          <input
            type="file"
            name="companyImage"
            onChange={handleImageChange}
            ref={imageInputRef}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-orange-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200"
          />
          {imagePreview && (
            <div className="relative mt-2 inline-block">
                <img src={imagePreview} alt="Preview" className="h-24 w-24 object-cover rounded-xl border" />
                <button 
                  type="button" 
                  onClick={removeImage} 
                  className="cp absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                    <X size={16} />
                </button>
            </div>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-800 mb-2 flex items-center space-x-2">
            <FileText size={18} className="text-orange-500"/>
            <span>Trading License (Required Document)</span>
          </label>
          <input
            type="file"
            name="tradingLicense"
            onChange={handleTradingLicenseChange}
            required
            ref={licenseInputRef}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:ring-2 focus:ring-orange-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200"
          />
          {tradingLicensePreview && (
            <div className="relative mt-2 inline-block">
              <img src={tradingLicensePreview} alt="Trading License Preview" className="h-24 w-24 object-cover rounded-xl border" />
              <button 
                type="button" 
                onClick={removeTradingLicense} 
                className="cp absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                  <X size={16} />
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`cp w-full py-3 rounded-xl text-white font-bold text-lg transition-all flex items-center justify-center space-x-2 shadow-lg ${
            loading
              ? "bg-orange-400 cursor-not-allowed"
              : "bg-orange-600 hover:bg-orange-700 focus:ring-4 focus:ring-orange-300"
          }`}
        >
          {loading ? (
            <><Loader2 size={20} className="animate-spin" /> <span>Saving...</span></>
          ) : (
            <><Send size={20} /> <span>Submit Business Info</span></>
          )}
        </button>
      </form>
    </div>
  );
};

export default AdditionalInfo;