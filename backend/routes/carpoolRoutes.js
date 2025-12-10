const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const Carpool = require("../models/Carpool");

// Create a carpool request
router.post("/request", authMiddleware, async (req, res) => {
  try {
    const { start, end, time } = req.body;

    // Save request to DB
    await Carpool.create({
      userId: req.user.id,
      name: req.user.name,
      start,
      end,
      time,
    });

    res.json({ message: "Carpool request created!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to create carpool request" });
  }
});

// Get matches for logged-in user
router.get("/matches", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    const allRequests = await Carpool.find({ userId: { $ne: userId } });
    const myRequests = await Carpool.findOne({ userId });

    if (!myRequests) return res.json([]);

    const matches = allRequests.map((req) => {
      return {
        name: req.name,
        start: req.start,
        end: req.end,
        time: req.time,
        distance: Math.floor(Math.random() * 6) + 1, // Fake distance for now
      };
    });

    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: "Failed to load matches" });
  }
});

module.exports = router;
