import mongoose from "mongoose";
import User from "./Users.js"; // base User model

const ownerSchema = new mongoose.Schema(
  {
    companyName: { type: String },
    companyImage: { type: String }, // logo or company photo (ImageKit URL)
    branches: [{ type: String }],   // list of branches
    location: { type: String },
    address: { type: String },
    tradingLicense: { type: String }, // file URL from ImageKit
    companyVerified: { type: Boolean, default: false },
    completed: { type: Boolean, default: false }, // true after additional info added
    firstLogin: { type: Boolean, default: true }, // true on first login, can be set to false later
  },
  { timestamps: true }
);

const Owner = User.discriminator("Owner", ownerSchema);
export default Owner;
