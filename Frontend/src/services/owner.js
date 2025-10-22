import API from "./axios";

// ============================
// Create a new Owner
// ============================
export const createOwner = async (formData) => {
  try {
    const { data } = await API.post("/owner", formData);
    return { success: true, message: data.message, owner: data.owner };
  } catch (error) {
    console.error("createOwner error:", error);
    return {
      success: false,
      message: error.response?.data?.message || "Failed to create owner",
    };
  }
};

// ============================
// Update Owner additional info
// ============================
export const updateAdditionalInfo = async (formData) => {
  try {
    const { data } = await API.post("/owner/additional-info", formData);
    return { success: true, message: data.message, owner: data.owner };
  } catch (error) {
    console.error("updateAdditionalInfo error:", error);
    return {
      success: false,
      message: error.response?.data?.message || "Failed to update owner info",
    };
  }
};

// ============================
// Fetch Owner profile
// ============================
export const getOwnerProfile = async () => {
  try {
    const { data } = await API.get("/owner/profile");
    return { success: true, owner: data.owner };
  } catch (error) {
    console.error("getOwnerProfile error:", error);
    return {
      success: false,
      message: error.response?.data?.message || "Failed to fetch owner profile",
    };
  }
};
