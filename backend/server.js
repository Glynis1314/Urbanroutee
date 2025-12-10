const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cron = require("node-cron");
require("dotenv").config();

const app = express();

// -------------------- MIDDLEWARE --------------------
app.use(express.json());
app.use(cors());

// -------------------- ROUTES --------------------
const authRoutes = require("./routes/authRoutes");
const carpoolRoutes = require("./routes/carpoolRoutes");
const adminRoutes = require("./routes/adminRoutes");
const busRoutes = require("./routes/busRoutes");

// Register all routes
app.use("/api/auth", authRoutes);
app.use("/api/carpool", carpoolRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/bus", busRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("UrbanRoute Smart Transport System Backend Running...");
});

// -------------------- DATABASE CONNECTION --------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));


// -------------------- AUTOMATED SCHEDULERS --------------------

// Carpool Auto-Scheduler
const runCarpoolScheduler = require("./utils/carpoolScheduler");
cron.schedule("* * * * *", () => {
  console.log("⚡ Running Carpool Auto-Scheduler...");
  runCarpoolScheduler();
});

// Bus Auto-Scheduler
const runBusScheduler = require("./utils/busScheduler");
cron.schedule("*/2 * * * *", () => {
  console.log("🚌 Running Bus Auto-Scheduler...");
  runBusScheduler();
});


// -------------------- START SERVER --------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
