import React, { useState } from 'react';
import { uploadProfileImage } from '../services/auth'; // Adjust the import path as necessary
import toast from 'react-hot-toast';
import { Camera, Loader2, X } from 'lucide-react'; // Added icons

const Profile = ({ onClose, user }) => {
  const [image, setImage] = useState(user?.image || '');
  const [file, setFile] = useState(null); // State to hold the file object
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      setFile(selectedFile); // Store the selected file
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Check if a new file was selected
    if (!file) {
      toast.error("Please select a new image to upload.");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('image', file); // Append the file to the form data

    try {
      const uploadResponse = await uploadProfileImage(formData);
      toast.success('Profile Updated Successfully.');
      onClose(); // Close the modal after submission
    } catch (err) {
      setError(err.message); // Set error message
      toast.error('Error Updating Profile.');
      console.error('Upload failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Modal Backdrop
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-xs z-50 p-4">
      
      {/* Modal Card */}
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm relative">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="cp absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-extrabold mb-2 text-gray-900 text-center">Update Profile</h2>
        <p className="text-center text-gray-500 mb-6">Upload a new profile picture.</p>

        {error && (
          <p className="text-red-600 bg-red-50 border border-red-200 text-center p-3 rounded-lg mb-4 text-sm font-medium">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-4">
          <input 
            type="file" 
            onChange={handleImageChange} 
            accept="image/*" 
            className="hidden"
            id="file-input"
          />

          {/* Image Upload Area */}
          <label 
            htmlFor="file-input" 
            className="w-40 h-40 rounded-full bg-gray-100 cursor-pointer overflow-hidden mb-4 flex items-center justify-center relative group border-4 border-white shadow-lg ring-2 ring-gray-200"
          >
            {image ? (
              <img 
                src={image} 
                alt="Profile" 
                className="w-full h-full object-cover" 
              />
            ) : (
              <div className="flex flex-col items-center text-gray-500">
                <Camera size={32} />
                <span className="text-sm font-medium mt-1">Upload Photo</span>
              </div>
            )}
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
              <Camera size={32} className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all" />
            </div>
          </label>

          {/* Submit Button */}
          <button 
            type="submit" 
            className={`cp w-full flex items-center justify-center bg-orange-600 text-white px-4 py-3 rounded-lg font-bold text-lg transition-colors shadow-md hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed`} 
            disabled={loading || !file} // Also disable if no new file is selected
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin mr-2" />
                Uploading...
              </>
            ) : 'Update'}
          </button>

          {/* Cancel Button */}
          <button 
            type="button" 
            onClick={onClose} 
            className="cp w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;