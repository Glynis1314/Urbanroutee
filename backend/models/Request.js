const mongoose = require("mongoose");

const RequestSchema = new mongoose.Schema({
  userId: { type: String, required: true },

  startLocation: {
    lat: Number,
    lng: Number,
  },

  endLocation: {
    lat: Number,
    lng: Number,
  },

  time: { type: String, required: true } // e.g. "09:00"
});

module.exports = mongoose.model("Request", RequestSchema);
