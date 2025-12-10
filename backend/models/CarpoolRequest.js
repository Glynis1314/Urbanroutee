const mongoose = require("mongoose");

const CarpoolRequestSchema = new mongoose.Schema({
  userId: String,
  name: String,

  start: String,  // e.g., "Panjim"
  end: String,    // e.g., "Madgaon"

  time: String,   // "09:00"

  matchedWith: {
    type: String, // ID of matched user
    default: null,
  },

  status: {
    type: String,
    default: "pending", // pending / matched / assigned
  }
});

module.exports = mongoose.model("CarpoolRequest", CarpoolRequestSchema);
