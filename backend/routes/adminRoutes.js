const express = require("express");
const router = express.Router();
const BusRoute = require("../models/BusRoute");
const auth = require("../middleware/authMiddleware");

// Admin Key (simple check)
const ADMIN_EMAIL = "admin@urbanroute.com";

// Create bus route
router.post("/bus/create", auth, async (req, res) => {
  if (req.user.email !== ADMIN_EMAIL)
    return res.status(403).json({ error: "Not authorized" });

  const { routeName, start, end, time, capacity } = req.body;

  const bus = await BusRoute.create({
    routeName,
    start,
    end,
    time,
    capacity,
    passengers: [],
  });

  res.json({ message: "Bus route created", bus });
});

// Users subscribe to a bus
router.post("/bus/join/:id", auth, async (req, res) => {
  const bus = await BusRoute.findById(req.params.id);

  if (!bus) return res.status(404).json({ error: "Bus not found" });

  if (bus.passengers.length >= bus.capacity)
    return res.status(400).json({ error: "Bus is full" });

  bus.passengers.push(req.user.id);
  await bus.save();

  res.json({ message: "Joined bus route", bus });
});

// View all bus schedules
router.get("/bus/all", async (req, res) => {
  const buses = await BusRoute.find();
  res.json(buses);
});

module.exports = router;
