const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// Create a booking
router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ success: true, message: "Booking confirmed!" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all bookings (for admin)
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
