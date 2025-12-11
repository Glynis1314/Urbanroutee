const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware");
const nodemailer = require("nodemailer");

// -------------------------------------------------
// REGISTER
// -------------------------------------------------
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: "Email already in use" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "passenger"
    });

    res.json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    console.error("REGISTER ERROR:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// -------------------------------------------------
// LOGIN
// -------------------------------------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ error: "Email and password are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Email not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Incorrect password" });

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// -------------------------------------------------
// GET LOGGED-IN USER DETAILS
// -------------------------------------------------
router.get("/me", authMiddleware, (req, res) => {
  res.json(req.user);
});

// -------------------------------------------------
// SEND OTP (Forgot Password Step 1)
// -------------------------------------------------
router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return res.status(400).json({ error: "Email is required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "Email not found" });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP with expiry (5 minutes)
    user.resetOtp = otp;
    user.resetOtpExpiry = Date.now() + 5 * 60 * 1000;
    await user.save();

    // Nodemailer Setup
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD
      }
    });

    const mailOptions = {
      from: "UrbanRoute <no-reply@urbanroute.com>",
      to: email,
      subject: "Your UrbanRoute Password Reset OTP",
      html: `
        <h2>Your OTP Code</h2>
        <p style="font-size: 20px; font-weight: bold;">${otp}</p>
        <p>This OTP expires in <b>5 minutes</b>.</p>
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "OTP sent successfully!" });

  } catch (err) {
    console.error("OTP SEND ERROR:", err);
    res.status(500).json({ error: "Failed to send OTP" });
  }
});

// -------------------------------------------------
// VERIFY OTP (Forgot Password Step 2)
// -------------------------------------------------
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ error: "Email and OTP are required" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (!user.resetOtp) {
      return res.status(400).json({ error: "OTP not generated" });
    }

    if (Date.now() > user.resetOtpExpiry) {
      return res.status(400).json({ error: "OTP expired" });
    }

    if (otp !== user.resetOtp) {
      return res.status(400).json({ error: "Incorrect OTP" });
    }

    res.json({ message: "OTP verified successfully!" });

  } catch (err) {
    console.error("VERIFY OTP ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// -------------------------------------------------
// RESET PASSWORD (Forgot Password Step 3)
// -------------------------------------------------
router.post("/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({ error: "Email and new password required" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const hashed = await bcrypt.hash(newPassword, 10);

    // Update password
    user.password = hashed;

    // Clear OTP
    user.resetOtp = null;
    user.resetOtpExpiry = null;

    await user.save();

    res.json({ message: "Password reset successfully!" });

  } catch (err) {
    console.error("RESET PASSWORD ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
