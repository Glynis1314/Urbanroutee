const mongoose = require("mongoose");

const BusScheduleSchema = new mongoose.Schema({
  driver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  start: { type: String, required: true },
  end: { type: String, required: true },
  time: { type: String, required: true },
  capacity: { type: Number, required: true },
  passengers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

module.exports = mongoose.model("BusSchedule", BusScheduleSchema);
