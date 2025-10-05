import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePicture: String,
  isVerified: { type: Boolean, default: false },
  otp: String,
  otpExpires: Date,
  role: {
    type: String,
    enum: ["customer", "helper"],
    default: "customer"
  }
});

const User = mongoose.model("User", userSchema);
export default User;
