import mongoose from "mongoose";
import User from "./Users.js"; // base User model

const ownerSchema = new mongoose.Schema({
  companyName: { type: String },
  companyImage: { type: String }, // logo or company photo
  branches: [{ type: String }],   // list of branches
  location: { type: String },
  address: { type: String },
  tradingLicense: { type: String }, // file path /  URL
  companyVerified: { type: Boolean, default: false },
  completed: { type: Boolean, default: false },
});

const Owner = User.discriminator("Owner", ownerSchema);
export default Owner;
