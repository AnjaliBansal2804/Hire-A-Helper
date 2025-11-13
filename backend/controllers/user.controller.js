import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/email.js";

const pendingUsers = {};
const passwordResetRequests = {};

export const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, phoneNumber, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    if (pendingUsers[email]) {
      return res
        .status(400)
        .json({ message: "OTP already sent. Please verify." });
    }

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

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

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

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;

    const {
      firstName,
      lastName,
      phoneNumber,
      profession,
      address,
      intro,
      workExperience,
      skills,
      linkedin,
    } = req.body;

    const update = {};
    if (firstName !== undefined) update.firstName = firstName;
    if (lastName !== undefined) update.lastName = lastName;
    if (phoneNumber !== undefined) update.phoneNumber = phoneNumber;
    if (profession !== undefined) update.profession = profession;
    if (address !== undefined) update.address = address;
    if (intro !== undefined) update.intro = intro;
    if (workExperience !== undefined)
      update.workExperience = Array.isArray(workExperience)
        ? workExperience
        : workExperience
        ? workExperience.split(",").map((s) => s.trim())
        : [];
    if (skills !== undefined)
      update.skills = Array.isArray(skills)
        ? skills
        : skills
        ? skills.split(",").map((s) => s.trim())
        : [];
    if (linkedin !== undefined) update.linkedin = linkedin;

    const updatedUser = await User.findByIdAndUpdate(userId, update, {
      new: true,
      select: "-password",
    });

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "Profile updated", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "No account found with this email" });
    }

    if (passwordResetRequests[email]) {
      return res.status(400).json({
        message: "Password reset OTP already sent. Please check your email.",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    passwordResetRequests[email] = {
      otp,
      otpExpiry: Date.now() + 10 * 60 * 1000,
      userId: user._id,
    };

    const emailSent = await sendEmail(
      email,
      "Password Reset OTP - HireHelper",
      `Hello ${user.firstName},\n\nYour password reset OTP code is: ${otp}\nIt will expire in 10 minutes.\n\nIf you didn't request this, please ignore this email.`
    );

    if (!emailSent) {
      delete passwordResetRequests[email];
      return res.status(500).json({ message: "Failed to send OTP email" });
    }

    res.status(200).json({
      message:
        "Password reset OTP sent to your email. Please check your inbox.",
      email: email,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const verifyPasswordResetOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const resetRequest = passwordResetRequests[email];
    if (!resetRequest) {
      return res
        .status(400)
        .json({ message: "No password reset request found for this email" });
    }

    if (Date.now() > resetRequest.otpExpiry) {
      delete passwordResetRequests[email];
      return res
        .status(400)
        .json({ message: "OTP expired. Please request a new password reset." });
    }

    if (parseInt(otp) !== resetRequest.otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    const resetToken = jwt.sign(
      { email, userId: resetRequest.userId, type: "password_reset" },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    passwordResetRequests[email].otpVerified = true;
    passwordResetRequests[email].resetToken = resetToken;

    res.status(200).json({
      message: "OTP verified successfully. You can now set your new password.",
      resetToken: resetToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword, confirmPassword } = req.body;

    if (!resetToken || !newPassword || !confirmPassword) {
      return res.status(400).json({
        message: "Reset token, new password, and confirm password are required",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    if (newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    let decoded;
    try {
      decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
    } catch (error) {
      return res
        .status(400)
        .json({ message: "Invalid or expired reset token" });
    }

    if (decoded.type !== "password_reset") {
      return res.status(400).json({ message: "Invalid reset token" });
    }

    const resetRequest = passwordResetRequests[decoded.email];
    if (!resetRequest || !resetRequest.otpVerified) {
      return res.status(400).json({
        message: "Password reset session expired. Please start over.",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await User.findByIdAndUpdate(decoded.userId, {
      password: hashedPassword,
    });

    delete passwordResetRequests[decoded.email];

    res.status(200).json({
      message:
        "Password reset successful. You can now login with your new password.",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
