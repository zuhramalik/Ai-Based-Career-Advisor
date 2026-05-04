const User = require("../models/User");
const StudentProfile = require("../models/StudentProfile");
const QuizResponse = require("../models/QuizResponse");
const University = require("../models/University");
const Program = require("../models/Program");
const Shortlist = require("../models/Shortlist");
const Activity = require("../models/Activity");
const PDFDocument = require('pdfkit');

// Get analytics data
exports.getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalAdmins = await User.countDocuments({ role: "admin" });
    
    const userGrowth = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);
      
      const count = await User.countDocuments({
        createdAt: { $gte: date, $lt: nextDate }
      });
      
      userGrowth.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        count
      });
    }
    
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const newUsersLast30Days = await User.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    });
    
    const totalProfiles = await StudentProfile.countDocuments();
    const profileCompletionRate = totalUsers > 0 ? ((totalProfiles / totalUsers) * 100).toFixed(1) : 0;
    
    const educationLevels = await StudentProfile.aggregate([
      { $group: { _id: "$educationLevel", count: { $sum: 1 } } }
    ]);
    
    const totalQuizResponses = await QuizResponse.countDocuments();
    const quizCompletionRate = totalUsers > 0 ? ((totalQuizResponses / totalUsers) * 100).toFixed(1) : 0;
    
    const quizResults = await QuizResponse.find();
    const categoryScores = { CS: 0, Engineering: 0, Medical: 0, Business: 0, Arts: 0 };
    let quizCount = 0;
    
    quizResults.forEach(quiz => {
      if (quiz.interestScores) {
        quizCount++;
        Object.keys(categoryScores).forEach(cat => {
          if (quiz.interestScores[cat]) {
            categoryScores[cat] += quiz.interestScores[cat];
          }
        });
      }
    });
    
    if (quizCount > 0) {
      Object.keys(categoryScores).forEach(cat => {
        categoryScores[cat] = Math.round(categoryScores[cat] / quizCount);
      });
    }
    
    const totalUniversities = await University.countDocuments();
    const totalPrograms = await Program.countDocuments();
    
    const programsByCategory = await Program.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);
    
    const shortlists = await Shortlist.find();
    let totalCareerShortlists = 0;
    let totalUniversityShortlists = 0;
    let totalProgramShortlists = 0;
    
    shortlists.forEach(s => {
      totalCareerShortlists += (s.careers || []).length;
      totalUniversityShortlists += (s.universities || []).length;
      totalProgramShortlists += (s.programs || []).length;
    });
    
    const careerShortlistCount = {};
    shortlists.forEach(s => {
      (s.careers || []).forEach(c => {
        const name = c.careerName;
        careerShortlistCount[name] = (careerShortlistCount[name] || 0) + 1;
      });
    });
    
    const topCareers = Object.entries(careerShortlistCount)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    const recentActivities = await Activity.find()
      .sort({ createdAt: -1 })
      .limit(10);
    
    const activityCount = await Activity.countDocuments();
    const lastWeekActivities = await Activity.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    });
    
    const activityByType = await Activity.aggregate([
      { $group: { _id: "$actionType", count: { $sum: 1 } } }
    ]);
    
    res.json({
      success: true,
      analytics: {
        users: {
          total: totalUsers,
          students: totalStudents,
          admins: totalAdmins,
          newLast30Days: newUsersLast30Days,
          growth: userGrowth
        },
        profiles: {
          total: totalProfiles,
          completionRate: profileCompletionRate,
          educationLevels: educationLevels.map(e => ({ level: e._id || 'Not Specified', count: e.count }))
        },
        quiz: {
          total: totalQuizResponses,
          completionRate: quizCompletionRate,
          categoryScores,
          totalParticipants: quizCount
        },
        universities: {
          total: totalUniversities,
          totalPrograms: totalPrograms,
          programsByCategory: programsByCategory.map(p => ({ category: p._id || 'Other', count: p.count }))
        },
        shortlists: {
          careers: totalCareerShortlists,
          universities: totalUniversityShortlists,
          programs: totalProgramShortlists,
          topCareers
        },
        activities: {
          total: activityCount,
          lastWeek: lastWeekActivities,
          recent: recentActivities,
          byType: activityByType.map(a => ({ type: a._id, count: a.count }))
        }
      }
    });
    
  } catch (error) {
    console.error('Analytics Error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Export PDF Report - FIXED (bars properly aligned)
exports.exportReportPDF = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalAdmins = await User.countDocuments({ role: "admin" });
    const totalProfiles = await StudentProfile.countDocuments();
    const totalQuizResponses = await QuizResponse.countDocuments();
    const totalUniversities = await University.countDocuments();
    const totalPrograms = await Program.countDocuments();
    
    const shortlists = await Shortlist.find();
    let totalCareerShortlists = 0;
    let totalUniversityShortlists = 0;
    let totalProgramShortlists = 0;
    
    shortlists.forEach(s => {
      totalCareerShortlists += (s.careers || []).length;
      totalUniversityShortlists += (s.universities || []).length;
      totalProgramShortlists += (s.programs || []).length;
    });
    
    const quizResults = await QuizResponse.find();
    const categoryScores = { CS: 0, Engineering: 0, Medical: 0, Business: 0, Arts: 0 };
    let quizCount = 0;
    
    quizResults.forEach(quiz => {
      if (quiz.interestScores) {
        quizCount++;
        Object.keys(categoryScores).forEach(cat => {
          if (quiz.interestScores[cat]) {
            categoryScores[cat] += quiz.interestScores[cat];
          }
        });
      }
    });
    
    if (quizCount > 0) {
      Object.keys(categoryScores).forEach(cat => {
        categoryScores[cat] = Math.round(categoryScores[cat] / quizCount);
      });
    }
    
    const doc = new PDFDocument({ margin: 50, size: 'A4' });
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=admin_report_${Date.now()}.pdf`);
    
    doc.pipe(res);
    
    // Header
    doc.fontSize(28).fillColor('#1e3a8a').text('CareerPath Pakistan', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(16).fillColor('#374151').text('Admin Analytics Report', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(10).fillColor('#6b7280').text(`Generated on: ${new Date().toLocaleString()}`, { align: 'center' });
    doc.moveDown(1);
    
    doc.strokeColor('#cbd5e1').lineWidth(1).moveTo(50, doc.y).lineTo(545, doc.y).stroke();
    doc.moveDown(1);
    
    // Summary
    doc.fontSize(16).fillColor('#1f2937').text(' Summary', { underline: true });
    doc.moveDown(0.5);
    
    doc.fontSize(11).fillColor('#374151')
      .text(`• Total Users: ${totalUsers}`)
      .text(`• Students: ${totalStudents}`)
      .text(`• Admins: ${totalAdmins}`)
      .text(`• Profiles Completed: ${totalProfiles}`)
      .text(`• Quiz Submissions: ${totalQuizResponses}`)
      .text(`• Universities: ${totalUniversities}`)
      .text(`• Programs: ${totalPrograms}`)
      .text(`• Total Shortlists: ${totalCareerShortlists + totalUniversityShortlists + totalProgramShortlists}`);
    
    doc.moveDown(1);
    
    // Shortlist
    doc.fontSize(16).fillColor('#1f2937').text(' Shortlist Analytics', { underline: true });
    doc.moveDown(0.5);
    
    doc.fontSize(11).fillColor('#374151')
      .text(`• Career Shortlists: ${totalCareerShortlists}`)
      .text(`• University Shortlists: ${totalUniversityShortlists}`)
      .text(`• Program Shortlists: ${totalProgramShortlists}`);
    
    doc.moveDown(1);
    
    // Category Scores with proper bars
    doc.fontSize(16).fillColor('#1f2937').text(' Average Interest Scores', { underline: true });
    doc.moveDown(0.8);
    
    const categories = [
      { name: 'Computer Science (CS)', key: 'CS', color: '#3b82f6' },
      { name: 'Engineering', key: 'Engineering', color: '#f59e0b' },
      { name: 'Medical', key: 'Medical', color: '#ef4444' },
      { name: 'Business', key: 'Business', color: '#10b981' },
      { name: 'Arts', key: 'Arts', color: '#8b5cf6' }
    ];
    
    categories.forEach(cat => {
      const score = categoryScores[cat.key] || 0;
      
      doc.fontSize(11).fillColor('#374151').text(`${cat.name}: ${score}%`);
      
      const barY = doc.y - 5;
      const barWidth = 400;
      const fillWidth = (score / 100) * barWidth;
      
      doc.rect(50, barY, barWidth, 10).fill('#e5e7eb');
      doc.rect(50, barY, fillWidth, 10).fill(cat.color);
      
      doc.moveDown(1);
    });
    
    doc.moveDown(1);
    
    // Footer
    doc.fontSize(8).fillColor('#9ca3af')
      .text('This report is generated by CareerPath Pakistan - Admin Dashboard', { align: 'center' })
      .text(`Report ID: ${Date.now()}`, { align: 'center' });
    
    doc.end();
    
  } catch (error) {
    console.error('PDF Export Error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Export JSON Report
exports.exportReportJSON = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalAdmins = await User.countDocuments({ role: "admin" });
    const totalProfiles = await StudentProfile.countDocuments();
    const totalQuizResponses = await QuizResponse.countDocuments();
    const totalUniversities = await University.countDocuments();
    const totalPrograms = await Program.countDocuments();
    
    const shortlists = await Shortlist.find();
    let totalCareerShortlists = 0;
    let totalUniversityShortlists = 0;
    let totalProgramShortlists = 0;
    
    shortlists.forEach(s => {
      totalCareerShortlists += (s.careers || []).length;
      totalUniversityShortlists += (s.universities || []).length;
      totalProgramShortlists += (s.programs || []).length;
    });
    
    const recentActivities = await Activity.find().sort({ createdAt: -1 }).limit(20);
    
    const report = {
      generatedAt: new Date().toISOString(),
      summary: {
        totalUsers,
        totalStudents,
        totalAdmins,
        totalProfiles,
        totalQuizResponses,
        totalUniversities,
        totalPrograms,
        totalShortlists: totalCareerShortlists + totalUniversityShortlists + totalProgramShortlists
      },
      shortlists: {
        careers: totalCareerShortlists,
        universities: totalUniversityShortlists,
        programs: totalProgramShortlists
      },
      recentActivities: recentActivities.map(a => ({
        userName: a.userName,
        action: a.action,
        createdAt: a.createdAt
      }))
    };
    
    res.json({
      success: true,
      report
    });
    
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


