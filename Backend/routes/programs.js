


const express = require("express");
const router = express.Router();
const Program = require("../models/Program");

// GET programs by university ID
router.get("/university/:universityId", async (req, res) => {
  try {
    const { universityId } = req.params;
    const programs = await Program.find({ universityId });
    res.json({ success: true, programs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET all programs
router.get("/", async (req, res) => {
  try {
    const programs = await Program.find();
    res.json(programs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;