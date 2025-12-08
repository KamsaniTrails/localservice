const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  desc: { type: String, required: true },
  price: { type: String, required: true },
  rating: { type: String, required: true },
  time: { type: String, required: true },
  location: { type: String, required: true },
  img: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Service", serviceSchema);
