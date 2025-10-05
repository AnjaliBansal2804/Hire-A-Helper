import bcrypt from "bcrypt";
import User from "../models/user.model.js"; 
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/email.js";
import otpGenerator from "otp-generator";

const pendingUsers = {};

export const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, phoneNumber, email, password } = req.body;

    // Check if user already exists in DB
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Check if user already requested OTP
    if (pendingUsers[email]) {
      return res
        .status(400)
        .json({ message: "OTP already sent. Please verify." });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const otp = Math.floor(100000 + Math.random() * 900000);

    pendingUsers[email] = {
      firstName,
      lastName,
      phoneNumber,
      passwordHash: hashedPassword,
      otp,
      otpExpiry: Date.now() + 10 * 60 * 1000, 
    };
  
    const emailSent = await sendEmail(
      email,
      "Your HireHelper OTP Code",
      `Hello ${firstName},\n\nYour OTP code is: ${otp}\nIt will expire in 10 minutes.`
    );

    if (!emailSent) {
      delete pendingUsers[email]; 
      return res.status(500).json({ message: "Failed to send OTP email" });
    }

    res.status(201).json({
      message: "OTP sent to your email. Please verify to complete signup.",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const pending = pendingUsers[email];
    if (!pending) {
      return res
        .status(400)
        .json({ message: "No OTP request found for this email" });
    }

    if (Date.now() > pending.otpExpiry) {
      delete pendingUsers[email];
      return res
        .status(400)
        .json({ message: "OTP expired. Please signup again." });
    }

    if (parseInt(otp) !== pending.otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    const user = await User.create({
      firstName: pending.firstName,
      lastName: pending.lastName,
      phoneNumber: pending.phoneNumber,
      email,
      password: pending.passwordHash,
      isVerified: true,
    });

    delete pendingUsers[email];

    res.status(201).json({
      message: "Signup successful. You can now login.",
      userId: user._id,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,  
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};