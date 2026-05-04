const express = require("express");
const router = express.Router();
const isAdmin = require("../middleware/isAdmin");
const {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  getDashboardStats,
  getAllUniversities,
  createUniversity,
  updateUniversity,
  deleteUniversity,
  getAllPrograms,
  createProgram,
  updateProgram,
  deleteProgram,
  getRecentActivities  // 👈 NAYA
} = require("../controllers/adminController");

// User routes
router.get("/dashboard/stats", isAdmin, getDashboardStats);
router.get("/users", isAdmin, getAllUsers);
router.post("/users", isAdmin, createUser);
router.put("/users/:id", isAdmin, updateUser);
router.delete("/users/:id", isAdmin, deleteUser);

// University routes
router.get("/universities", isAdmin, getAllUniversities);
router.post("/universities", isAdmin, createUniversity);
router.put("/universities/:id", isAdmin, updateUniversity);
router.delete("/universities/:id", isAdmin, deleteUniversity);

// Program routes
router.get("/programs", isAdmin, getAllPrograms);
router.post("/programs", isAdmin, createProgram);
router.put("/programs/:id", isAdmin, updateProgram);
router.delete("/programs/:id", isAdmin, deleteProgram);

// 👈 NAYA - Activity routes
router.get("/activities", isAdmin, getRecentActivities);

module.exports = router;