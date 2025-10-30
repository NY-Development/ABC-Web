import Owner from "../models/Owner.js";
import imagekit from "../configs/imagekit.js";

// Helper to upload file to ImageKit
const uploadToImageKit = async (file) => {
  if (!file) return null;
  const uploadResponse = await imagekit.upload({
    file: file.buffer,
    fileName: `${Date.now()}-${file.originalname}`,
  });
  return uploadResponse.url;
};

// ================== Update Additional Info ==================
export const updateOwnerAdditionalInfo = async (req, res) => {
  try {
    const userId = req.user._id; // protect middleware
    const { branches, location, address, companyName } = req.body;

    // Find Owner document by user reference
    let owner = await Owner.findOne({ user: userId });

    // If not exists, create it
    if (!owner) {
      owner = new Owner({ user: userId });
    }

    // Upload files if provided
    if (req.files?.companyImage?.[0]) {
      owner.companyImage = await uploadToImageKit(req.files.companyImage[0]);
    }
    if (req.files?.tradingLicense?.[0]) {
      owner.tradingLicense = await uploadToImageKit(req.files.tradingLicense[0]);
    }

    // Update fields
    owner.branches = branches ? Number(branches) : owner.branches;
    owner.location = location || owner.location;
    owner.address = address || owner.address;
    owner.companyName = companyName || owner.companyName;
    owner.completed = true;
    owner.firstLogin = false;

    await owner.save();

    return res.status(200).json({
      success: true,
      message: "Owner additional info updated",
      owner,
    });
  } catch (err) {
    console.error("updateOwnerAdditionalInfo error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
