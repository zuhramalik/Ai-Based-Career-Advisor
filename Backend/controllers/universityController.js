const University = require("../models/University");

// GET all universities
exports.getAllUniversities = async (req, res) => {
  try {
    const universities = await University.find();
    res.json(universities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET universities by career field
exports.getUniversitiesByField = async (req, res) => {
  try {
    const { field } = req.query;
    // field = "Computer Science", "Medicine" etc
    const universities = await University.find({
      programs: { $regex: field, $options: "i" }
    });
    res.json(universities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADMIN: Create university
exports.createUniversity = async (req, res) => {
  try {
    const university = await University.create(req.body);
    res.status(201).json({ success: true, university });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ADMIN: Update university
exports.updateUniversity = async (req, res) => {
  try {
    const university = await University.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    res.json({ success: true, university });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ADMIN: Delete university
exports.deleteUniversity = async (req, res) => {
  try {
    await University.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "University deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};