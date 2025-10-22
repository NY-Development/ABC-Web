import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdditionalInfo = () => {
  const [info, setInfo] = useState({ /* initial state */ });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Send the additional info to the backend
    await fetch('/api/users/additional-info', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(info),
    });
    // Redirect to the main page after submission
    navigate('/dashboard');
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form inputs for additional information */}
      <input
        type="text"
        name="fieldName"
        onChange={handleChange}
        required
      />
      {/* Add more fields as necessary */}
      <button type="submit">Submit</button>
    </form>
  );
};

export default AdditionalInfo;