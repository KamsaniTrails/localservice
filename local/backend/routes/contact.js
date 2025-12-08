const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// Create a contact
router.post("/", async (req, res) => {
  try {
    const { name, email, message, serviceUsed } = req.body;
    const newContact = new Contact({ name, email, message, serviceUsed });
    await newContact.save();
    res.status(201).json({ success: true, message: "Contact saved successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get all contacts (for admin)
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: contacts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get a single contact by ID
router.get("/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: "Contact not found." });
    }
    res.status(200).json({ success: true, data: contact });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
