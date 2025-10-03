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
    firstLoginDone: { type: Boolean, default: false },
    subscription: {
      plan: { type: String, enum: ["monthly", "yearly"], default: "monthly" },
      isActive: { type: Boolean, default: false },
      startDate: { type: Date },
      endDate: { type: Date },
      amountPaid: { type: Number }, // amount paid in ETB   
      paidAt: { type: Date },       // payment timestamp
      paymentScreenshot: {
        type: String,   // will hold URL (ImageKit / Cloudinary / S3)
        default: "",
      },
    },
  },

  options
);

const User = mongoose.model("User", userSchema);
export default User;
