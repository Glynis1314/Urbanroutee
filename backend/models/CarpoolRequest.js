const mongoose = require("mongoose");

const CarpoolRequestSchema = new mongoose.Schema({

  userId: {
    type: String,
    required: true
  },

  name: {
    type: String,
    required: true
  },

  // User-entered locations
  start: {
    type: String,
    required: true
  },

  end: {
    type: String,
    required: true
  },

  time: {
    type: String,
    required: true
  },

  // -------------------------------------
  // OSM GEOCODED COORDINATES
  // -------------------------------------
  startCoords: {
    lat: Number,
    lng: Number
  },

  endCoords: {
    lat: Number,
    lng: Number
  },

  // For matching
  matchedWith: {
    type: String,
    default: null
  },

  // If a driver accepts the ride
  driverId: {
    type: String,
    default: null
  },

  status: {
    type: String,
    enum: ["pending", "matched", "assigned", "completed"],
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("CarpoolRequest", CarpoolRequestSchema);
