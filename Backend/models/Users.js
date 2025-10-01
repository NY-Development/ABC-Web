import mongoose from "mongoose";

const options = { discriminatorKey: "kind", timestamps: true };

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // optional for OAuth users
    phone: {
      type: String,
      unique: true,
      sparse: true, // allows multiple docs with null phone
      match: [/^\+?[1-9]\d{7,14}$/, "Please enter a valid phone number"],
    },
    role: {
      type: String,
      enum: ["customer", "owner", "admin"],
      default: "customer",
    },
    googleId: { type: String, unique: true, sparse: true },
    image: { type: String }, 

    verifyOtp: { type: String, default: "" },
    verifyOtpExpireAt: { type: Number, default: 0 },
    isAccountVerified: { type: Boolean, default: false },
    resetOtp: { type: String, default: "" },
    resetOtpExpireAt: { type: Number, default: 0 },
  },
  options
);

const User = mongoose.model("User", userSchema);
export default User;
