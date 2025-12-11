const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  role: {
    type: String,
    enum: ["driver", "passenger"],
    default: "passenger"
  },

  // ⭐ OTP fields for password reset
  resetOtp: { type: String },
  resetOtpExpiry: { type: Number }
});

module.exports = mongoose.model("User", UserSchema);
