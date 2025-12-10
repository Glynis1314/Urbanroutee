const mongoose = require("mongoose");

const CarpoolSchema = new mongoose.Schema({
  userId: String,
  name: String,
  start: String,
  end: String,
  time: String,
});

module.exports = mongoose.model("Carpool", CarpoolSchema);
