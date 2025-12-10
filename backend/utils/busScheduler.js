const BusRoute = require("../models/BusRoute");
const CarpoolRequest = require("../models/CarpoolRequest");

module.exports = async function runBusScheduler() {
  const buses = await BusRoute.find();
  const pendingUsers = await CarpoolRequest.find({ status: "pending" });

  for (let bus of buses) {
    for (let req of pendingUsers) {

      // Must match route
      if (bus.start !== req.start) continue;
      if (bus.end !== req.end) continue;

      // Time difference must be < 20 minutes
      if (Math.abs(parseInt(bus.time) - parseInt(req.time)) > 20) continue;

      // Must have seats
      if (bus.passengers.length >= bus.capacity) continue;

      // Assign user
      bus.passengers.push(req.userId);
      req.status = "assigned";

      await req.save();
      await bus.save();

      console.log(`Assigned ${req.name} to Bus ${bus.routeName}`);
    }
  }
};
