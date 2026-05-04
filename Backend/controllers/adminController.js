const User = require("../models/User");
const StudentProfile = require("../models/StudentProfile");
const QuizResponse = require("../models/QuizResponse");
const University = require("../models/University");
const Program = require("../models/Program");
const Activity = require("../models/Activity");  // 👈 NAYA

const bcrypt = require("bcryptjs");

// ========== USER MANAGEMENT ==========
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    res.status(200).json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching users"
    });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "student"
    });
    
    user.password = undefined;
    
    // 👈 LOG ACTIVITY
    await logActivity(user._id, 'User registered', 'user', { email: user.email });
    
    res.status(201).json({
      success: true,
      message: "User created successfully",
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating user"
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body;
    
    const user = await User.findByIdAndUpdate(
      id,
      { name, email, role },
      { new: true, runValidators: true }
    ).select("-password");
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }
    
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating user"
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    await StudentProfile.deleteOne({ userId: id });
    await QuizResponse.deleteOne({ userId: id });
    
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }
    
    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting user"
    });
  }
};

// ========== DASHBOARD STATS ==========
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalAdmins = await User.countDocuments({ role: "admin" });
    const totalProfiles = await StudentProfile.countDocuments();
    const totalQuizResponses = await QuizResponse.countDocuments();
    const totalUniversities = await University.countDocuments();
    const totalPrograms = await Program.countDocuments();
    
    // 👈 NAYA - Recent activity count
    const recentActivityCount = await Activity.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    });

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalStudents,
        totalAdmins,
        totalProfiles,
        totalQuizResponses,
        totalUniversities,
        totalPrograms,
        recentActivityCount
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching stats"
    });
  }
};

// ========== UNIVERSITY MANAGEMENT ==========
exports.getAllUniversities = async (req, res) => {
  try {
    const universities = await University.find();
    res.json({ success: true, universities });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createUniversity = async (req, res) => {
  try {
    const university = await University.create(req.body);
    res.status(201).json({ success: true, university });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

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

exports.deleteUniversity = async (req, res) => {
  try {
    await University.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "University deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ========== PROGRAM MANAGEMENT ==========
exports.getAllPrograms = async (req, res) => {
  try {
    const programs = await Program.find();
    res.json({ success: true, programs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createProgram = async (req, res) => {
  try {
    const program = await Program.create(req.body);
    res.status(201).json({ success: true, program });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProgram = async (req, res) => {
  try {
    const program = await Program.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    res.json({ success: true, program });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteProgram = async (req, res) => {
  try {
    await Program.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Program deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ========== ACTIVITY MANAGEMENT (NAYA) ==========
exports.getRecentActivities = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    
    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .limit(limit);
    
    res.status(200).json({
      success: true,
      activities
    });
  } catch (error) {
    console.error('Error fetching activities:', error);
    res.status(500).json({
      success: false,
      message: "Error fetching activities"
    });
  }
};

// ========== LOG ACTIVITY HELPER FUNCTION (NAYA) ==========
const logActivity = async (userId, action, actionType, details = {}) => {
  try {
    const user = await User.findById(userId);
    if (!user) return;
    
    let icon = 'fas fa-bell';
    let iconColor = '#3498db';
    
    switch (actionType) {
      case 'user':
        if (action.includes('register')) {
          icon = 'fas fa-user-plus';
          iconColor = '#2ecc71';
        } else if (action.includes('login')) {
          icon = 'fas fa-sign-in-alt';
          iconColor = '#3498db';
        }
        break;
      case 'quiz':
        icon = 'fas fa-question-circle';
        iconColor = '#9b59b6';
        break;
      case 'career':
        icon = 'fas fa-briefcase';
        iconColor = '#e67e22';
        break;
      case 'university':
        icon = 'fas fa-university';
        iconColor = '#1abc9c';
        break;
      case 'program':
        icon = 'fas fa-graduation-cap';
        iconColor = '#f39c12';
        break;
      case 'profile':
        icon = 'fas fa-user-edit';
        iconColor = '#3498db';
        break;
      default:
        icon = 'fas fa-bell';
        iconColor = '#3498db';
    }
    
    const activity = new Activity({
      userId,
      userName: user.name,
      userEmail: user.email,
      userRole: user.role,
      action,
      actionType,
      icon,
      iconColor,
      details
    });
    
    await activity.save();
  } catch (error) {
    console.error('Error logging activity:', error);
  }
};

// Export logActivity for use in other controllers
exports.logActivity = logActivity;