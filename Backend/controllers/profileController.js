const StudentProfile = require("../models/StudentProfile");
const User = require("../models/User");
const { logActivity } = require("./adminController");  // 👈 ADDED

exports.saveProfile = async (req, res) => {
  try {
    const userId = req.userId;
    
    console.log("SAVE PROFILE CALLED - User ID:", userId);
    console.log("Request Body:", req.body);

    // Find user from User collection
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Prepare profile data with defaults
    const profileData = {
      userId,
      fullName: req.body.fullName || "",
      email: req.body.email || user.email || "",
      phone: req.body.phone || "",
      city: req.body.city || "",
      photo: req.body.photo || "https://cdn-icons-png.flaticon.com/512/847/847969.png",
      educationLevel: req.body.educationLevel || "Intermediate",
      intermediateStream: req.body.intermediateStream || "",
      marks: req.body.marks || "",
      skills: req.body.skills ? 
        (typeof req.body.skills === 'string' ? 
          req.body.skills.split(",").map(s => s.trim()).filter(s => s) : 
          req.body.skills) 
        : [],
      interests: req.body.interests ? 
        (typeof req.body.interests === 'string' ? 
          req.body.interests.split(",").map(i => i.trim()).filter(i => i) : 
          req.body.interests) 
        : [],
      budget: req.body.budget ? 
        (typeof req.body.budget === 'number' ? 
          req.body.budget : 
          Number(req.body.budget.toString().replace(/\D/g, "") || 0)) 
        : 0
    };

    console.log(" Profile Data Prepared:", profileData);

    // Use findOneAndUpdate instead of create to avoid duplicate error
    const profile = await StudentProfile.findOneAndUpdate(
      { userId: userId },
      profileData,
      { 
        new: true, 
        upsert: true,
        setDefaultsOnInsert: true 
      }
    );

    // 👈 ADDED - Profile update activity log
    await logActivity(userId, 'Profile updated', 'profile', { fullName: profileData.fullName });

    console.log("PROFILE SAVED:", profile);

    res.status(200).json({
      success: true,
      message: "Profile saved successfully",
      profile,
    });

  } catch (error) {
    console.error("SAVE ERROR DETAIL:");
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);
    console.error("Error Code:", error.code);
    console.error("Full Error:", error);

    res.status(500).json({
      success: false,
      message: "Error saving profile: " + error.message,
    });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId;

    const profile = await StudentProfile.findOne({ userId });

    res.status(200).json({
      success: true,
      profile: profile || null,
    });
  } catch (error) {
    console.error("FETCH ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching profile",
    });
  }
};