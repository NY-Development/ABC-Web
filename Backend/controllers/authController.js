import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendSms } from "../utils/sendSms.js";
import { generateOtp } from "../utils/otp.js";

// ================== Register ==================
export const register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body; 

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ message: "Email or Phone already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOtp();
    const otpExpire = Date.now() + 5 * 60 * 1000; // 5 min expiry

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || "customer",  // default to "customer" if not provided
      verifyOtp: otp,
      verifyOtpExpireAt: otpExpire,
    });

    await newUser.save();

    // Send OTP SMS
    await sendSms(phone, `Your verification OTP is ${otp}`);

    res.status(201).json({ message: "User registered. OTP sent to phone." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

