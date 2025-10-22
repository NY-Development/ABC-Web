import User from "../models/User.js";
import Owner from "../models/Owner.js";

// Get all users (admin only)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -__v"); 
    // exclude password & version key for safety
    res.status(200).json(users);
  } catch (err) {
    console.error("getAllUsers error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all owners (includes User + Owner fields)
export const getAllOwners = async (req, res) => {
  try {
    const owners = await Owner.find().select("-password -__v"); 
    // exclude sensitive fields like password
    res.status(200).json(owners);
  } catch (err) {
    console.error("getAllOwners error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get single owner by ID
export const getOwnerById = async (req, res) => {
  try {
    const owner = await Owner.findById(req.params.id).select("-password -__v");
    if (!owner) return res.status(404).json({ message: "Owner not found" });

    res.status(200).json(owner);
  } catch (err) {
    console.error("getOwnerById error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Verify owner's company license
export const verifyCompany = async (req, res) => {
  try {
    const { ownerId } = req.params;
    const updated = await Owner.findByIdAndUpdate(
      ownerId,
      { companyVerified: true },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Owner not found" });

    res.status(200).json({ message: "Company verified successfully", owner: updated });
  } catch (error) {
    console.error("verifyCompany error:", error);
    res.status(500).json({ message: "Server error during verification" });
  }
};
