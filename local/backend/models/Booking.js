const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  username: { type: String, required: true },
  mobile: { type: String, required: true },
  address: { type: String, required: true },
  serviceName: { type: String, required: true },
  location: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);
