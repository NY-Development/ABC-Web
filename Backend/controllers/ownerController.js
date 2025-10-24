// import Owner from "../models/Owner.js";
// import imagekit from "../configs/imagekit.js";

// // Helper: upload to ImageKit
// const uploadToImageKit = async (file) => {
//   if (!file) return null;
//   const uploadResponse = await imagekit.upload({
//     file: file.buffer,
//     fileName: `${Date.now()}-${file.originalname}`,
//   });
//   return uploadResponse.url;
// };

// // ================== Create Owner ==================
// export const createOwner = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       phone,
//       companyName,
//       branches,
//       location,
//       address,
//     } = req.body;

//     // Upload files
//     const companyImageFile = req.files?.companyImage?.[0];
//     const tradingLicenseFile = req.files?.tradingLicense?.[0];

//     const companyImageUrl = await uploadToImageKit(companyImageFile);
//     const tradingLicenseUrl = await uploadToImageKit(tradingLicenseFile);

//     //  Create Owner (inherits name, email, phone from User schema)
//     const owner = new Owner({
//       name,
//       email,
//       phone,
//       role: "owner", // from User schema
//       companyName,
//       branches: branches ? JSON.parse(branches) : [],
//       location,
//       address,
//       companyImage: companyImageUrl || "",
//       tradingLicense: tradingLicenseUrl || "",
//     });

//     await owner.save();

//     return res.status(201).json({ message: "Owner created successfully", owner });
//   } catch (err) {
//     console.error("createOwner error:", err);
//     return res.status(500).json({ message: err.message || "Server error" });
//   }
// };

// // ================== Update Owner ==================
// export const updateOwner = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const owner = await Owner.findById(id);
//     if (!owner) return res.status(404).json({ message: "Owner not found" });

//     // Upload new files if provided
//     const companyImageFile = req.files?.companyImage?.[0];
//     const tradingLicenseFile = req.files?.tradingLicense?.[0];

//     if (companyImageFile) {
//       owner.companyImage = await uploadToImageKit(companyImageFile);
//     }
//     if (tradingLicenseFile) {
//       owner.tradingLicense = await uploadToImageKit(tradingLicenseFile);
//     }

//     //  Update User-inherited fields (name, email, phone)
//     if (req.body.name) owner.name = req.body.name;
//     if (req.body.email) owner.email = req.body.email;
//     if (req.body.phone) owner.phone = req.body.phone;

//     // Update Owner-specific fields
//     const updatableFields = ["companyName", "branches", "location", "address"];
//     updatableFields.forEach((field) => {
//       if (req.body[field] !== undefined) {
//         if (field === "branches") {
//           owner[field] = JSON.parse(req.body[field]);
//         } else {
//           owner[field] = req.body[field];
//         }
//       }
//     });

//     await owner.save();

//     return res.json({ message: "Owner updated successfully", owner });
//   } catch (err) {
//     console.error("updateOwner error:", err);
//     return res.status(500).json({ message: err.message || "Server error" });
//   }
// };

// export const updateOwnerAdditionalInfo = async (req, res) => {
//   try {
//     const ownerId = req.user.id; // assuming verifyToken sets req.user
//     const { branches, location, address, companyName } = req.body;

//     const owner = await Owner.findById(ownerId);
//     if (!owner) return res.status(404).json({ message: "Owner not found" });

//     // Upload files to ImageKit
//     if (req.files) {
//       if (req.files.companyImage) {
//         const image = req.files.companyImage[0];
//         const imgUpload = await imagekit.upload({
//           file: image.buffer,
//           fileName: image.originalname,
//         });
//         owner.companyImage = imgUpload.url;
//       }
//       if (req.files.tradingLicense) {
//         const file = req.files.tradingLicense[0];
//         const fileUpload = await imagekit.upload({
//           file: file.buffer,
//           fileName: file.originalname,
//         });
//         owner.tradingLicense = fileUpload.url;
//       }
//     }

//     owner.branches = branches || owner.branches;
//     owner.location = location || owner.location;
//     owner.address = address || owner.address;
//     owner.companyName = companyName || owner.companyName;
//     owner.completed = true;

//     await owner.save();

//     res.status(200).json({ message: "Owner info updated", owner });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

import Owner from "../models/Owner.js";
import User from "../models/Users.js";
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

// ================== Create Owner ==================
export const createOwner = async (req, res) => {
  try {
    const { name, email, phone, companyName, branches, location, address } =
      req.body;

    // Upload files
    const companyImageFile = req.files?.companyImage?.[0];
    const tradingLicenseFile = req.files?.tradingLicense?.[0];

    const companyImageUrl = await uploadToImageKit(companyImageFile);
    const tradingLicenseUrl = await uploadToImageKit(tradingLicenseFile);

    // Create Owner (inherits fields from User)
    const owner = new Owner({
      name,
      email,
      phone,
      role: "owner",
      companyName,
      branches: branches ? JSON.parse(branches) : [],
      location,
      address,
      companyImage: companyImageUrl || "",
      tradingLicense: tradingLicenseUrl || "",
    });

    await owner.save();
    return res
      .status(201)
      .json({ success: true, message: "Owner created successfully", owner });
  } catch (err) {
    console.error("createOwner error:", err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
};

// ================== Update Owner ==================
export const updateOwner = async (req, res) => {
  try {
    const { id } = req.params;

    const owner = await Owner.findById(id);
    if (!owner) return res.status(404).json({ message: "Owner not found" });

    // Upload new files if provided
    const companyImageFile = req.files?.companyImage?.[0];
    const tradingLicenseFile = req.files?.tradingLicense?.[0];

    if (companyImageFile)
      owner.companyImage = await uploadToImageKit(companyImageFile);
    if (tradingLicenseFile)
      owner.tradingLicense = await uploadToImageKit(tradingLicenseFile);

    // Update User-inherited fields
    if (req.body.name) owner.name = req.body.name;
    if (req.body.email) owner.email = req.body.email;
    if (req.body.phone) owner.phone = req.body.phone;

    // Update Owner-specific fields
    ["companyName", "branches", "location", "address"].forEach((field) => {
      if (req.body[field] !== undefined) {
        owner[field] =
          field === "branches" ? JSON.parse(req.body[field]) : req.body[field];
      }
    });

    await owner.save();
    return res.json({
      sucess: true,
      message: "Owner updated successfully",
      owner,
    });
  } catch (err) {
    console.error("updateOwner error:", err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
};

// ================== Update Additional Info (after registration) ==================
export const updateOwnerAdditionalInfo = async (req, res) => {
  try {
    const ownerId = req.user._id; // protect middleware sets req.user
    const { branches, location, address, companyName } = req.body;

    const owner = await User.findById(ownerId);
    if (!owner || owner.role !== "owner")
      return res.status(404).json({ message: "Owner not found" });

    // Upload files if provided
    if (req.files?.companyImage) {
      const imgUpload = await uploadToImageKit(req.files.companyImage[0]);
      owner.companyImage = imgUpload;
    }
    if (req.files?.tradingLicense) {
      const fileUpload = await uploadToImageKit(req.files.tradingLicense[0]);
      owner.tradingLicense = fileUpload;
    }

    owner.branches = branches ? JSON.parse(branches) : owner.branches;
    owner.location = location || owner.location;
    owner.address = address || owner.address;
    owner.companyName = companyName || owner.companyName;
    owner.completed = true;

    await owner.save();
    return res
      .status(200)
      .json({ success: true, message: "Owner info updated", owner });
  } catch (err) {
    console.error("updateOwnerAdditionalInfo error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ================== Get All Bakeries (for Customers) ==================
export const getAllBakeries = async (req, res) => {
  try {
    // Fetch only the fields you want customers to see
    const bakeries = await Owner.find(
      {},
      "companyName companyImage location address"
    );

    return res.status(200).json({
      success: true,
      count: bakeries.length,
      bakeries,
    });
  } catch (err) {
    console.error("getAllBakeries error:", err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
};
