const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const BusSchedule = require("../models/BusSchedule");

// -----------------------------
// CREATE BUS SCHEDULE (DRIVER)
// -----------------------------
router.post("/create", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "driver") {
      return res
        .status(403)
        .json({ error: "Only drivers can create schedules" });
    }

    const { start, end, time, capacity } = req.body;

    const schedule = await BusSchedule.create({
      driver: req.user.id,
      start,
      end,
      time,
      capacity,
    });

    res.json({ message: "Bus schedule created", schedule });
  } catch (err) {
    console.log("BUS ERROR:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// -----------------------------
// GET ALL BUS SCHEDULES (PASSENGER)
// -----------------------------
router.get("/all", authMiddleware, async (req, res) => {
  try {
    const schedules = await BusSchedule.find()
      .populate("driver", "name email") // optional: show driver details
      .sort({ time: 1 });

    res.json(schedules);
  } catch (err) {
    console.log("GET BUS ERROR:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// -----------------------------
// GET PASSENGERS FOR A SCHEDULE (DRIVER)
// -----------------------------
router.get("/passengers/:id", authMiddleware, async (req, res) => {
  try {
    const schedule = await BusSchedule.findById(req.params.id).populate(
      "passengers",
      "name email"
    );

    res.json(schedule);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
