import React, { createContext, useState, useContext } from "react";
import { createOwner, updateAdditionalInfo, getOwnerProfile } from "../services/owner";

const OwnerContext = createContext();

export const OwnerProvider = ({ children }) => {
  const [owner, setOwner] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch owner profile
  const fetchOwnerProfile = async () => {
    setLoading(true);
    try {
      const data = await getOwnerProfile();
      setOwner(data.owner || null);
      return data;
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch owner profile");
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Submit additional info (update existing)
  const submitAdditionalInfo = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await updateAdditionalInfo(formData);
      setOwner(data.owner);
      return { success: true, message: data.message };
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to update owner info");
      return { success: false, message: err.message || "Failed to update owner info" };
    } finally {
      setLoading(false);
    }
  };

  // Create new owner
  const submitNewOwner = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await createOwner(formData);
      setOwner(data.owner);
      return { success: true, message: data.message };
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to create owner");
      return { success: false, message: err.message || "Failed to create owner" };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    owner,
    loading,
    error,
    fetchOwnerProfile,
    submitAdditionalInfo,
    submitNewOwner,
  };

  return <OwnerContext.Provider value={value}>{children}</OwnerContext.Provider>;
};

export const useOwner = () => useContext(OwnerContext);
export default OwnerContext;