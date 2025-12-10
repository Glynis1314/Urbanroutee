const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },

  email: { type: String, required: true, unique: true },

  password: { type: String, required: true },

  homeLocation: {
    lat: Number,
    lng: Number,
  },

  officeLocation: {
    lat: Number,
    lng: Number,
  },

  preferredTime: String, // ex: "09:00"
});

module.exports = mongoose.model("User", UserSchema);
