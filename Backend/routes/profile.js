




const express = require("express");
const router = express.Router();
const isAuth = require("../middleware/auth");
const {
  saveProfile,
  getProfile,
} = require("../controllers/profileController");

router.post("/profile", isAuth, saveProfile);
router.get("/profile", isAuth, getProfile);

module.exports = router;














