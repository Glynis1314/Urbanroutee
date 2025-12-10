const mongoose = require("mongoose");

const BusRouteSchema = new mongoose.Schema({

  routeName: String,
  start: String,
  end: String,
  time: String,

  capacity: Number,
  passengers: [String],  // Array of user IDs

  assigned: {
    type: Boolean,
    default: false,
  }
});

module.exports = mongoose.model("BusRoute", BusRouteSchema);
