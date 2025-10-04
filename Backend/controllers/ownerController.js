import Owner from "../models/Owner.js";
import imagekit from "../configs/imagekit.js";

// Helper: upload to ImageKit
const uploadToImageKit = async (file) => {
  if (!file) return null;
  const uploadResponse = await imagekit.upload({
    file: file.buffer,
    fileName: `${Date.now()}-${file.originalname}`,
  });
  return uploadResponse.url;
};

// ================== Create Owner ==================
export const createOwner = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      companyName,
      branches,
      location,
      address,
    } = req.body;

    // Upload files
    const companyImageFile = req.files?.companyImage?.[0];
    const tradingLicenseFile = req.files?.tradingLicense?.[0];

    const companyImageUrl = await uploadToImageKit(companyImageFile);
    const tradingLicenseUrl = await uploadToImageKit(tradingLicenseFile);

    //  Create Owner (inherits name, email, phone from User schema)
    const owner = new Owner({
      name,
      email,
      phone,
      role: "owner", // from User schema
      companyName,
      branches: branches ? JSON.parse(branches) : [],
      location,
      address,
      companyImage: companyImageUrl || "",
      tradingLicense: tradingLicenseUrl || "",
    });

    await owner.save();

    return res.status(201).json({ message: "Owner created successfully", owner });
  } catch (err) {
    console.error("createOwner error:", err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
};