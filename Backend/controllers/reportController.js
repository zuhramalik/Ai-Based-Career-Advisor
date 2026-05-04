const PDFDocument = require('pdfkit');
const Shortlist = require('../models/Shortlist');
const User = require('../models/User');


const generatePDFReport = async (req, res) => {
  try {
    const userId = req.userId;
    
   
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    
    const shortlist = await Shortlist.findOne({ userId });
    
    const universities = shortlist?.universities || [];
    const programs = shortlist?.programs || [];
    const careers = shortlist?.careers || [];
    

    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: 50, bottom: 50, left: 50, right: 50 }
    });
    
  
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=career_report_${Date.now()}.pdf`);
    
    // Pipe PDF to response
    doc.pipe(res);
    
    doc.fontSize(28)
       .fillColor('#1e3a8a')
       .text('CareerPath Pakistan', { align: 'center' })
       .moveDown(0.5);
    
    doc.fontSize(14)
       .fillColor('#4b5563')
       .text('Your Personalized Career Report', { align: 'center' })
       .moveDown(1);
    
    // Horizontal Line
    doc.strokeColor('#cbd5e1')
       .lineWidth(1)
       .moveTo(50, doc.y)
       .lineTo(545, doc.y)
       .stroke();
    
    doc.moveDown(1);
    
    // ========== USER INFORMATION ==========
    doc.fontSize(16)
       .fillColor('#1f2937')
       .text('Student Information', { underline: true })
       .moveDown(0.5);
    
    doc.fontSize(12)
       .fillColor('#374151')
       .text(`Name: ${user.name || 'Not Provided'}`)
       .text(`Email: ${user.email || 'Not Provided'}`)
       .text(`Report Generated: ${new Date().toLocaleDateString('en-PK')}`)
       .text(`Report Time: ${new Date().toLocaleTimeString('en-PK')}`);
    
    doc.moveDown(1);
    
    // ========== CAREERS SECTION ==========
    if (careers.length > 0) {
      doc.fontSize(16)
         .fillColor('#1f2937')
         .text('Shortlisted Careers', { underline: true })
         .moveDown(0.5);
      
      careers.forEach((career, index) => {
        doc.fontSize(12)
           .fillColor('#374151')
           .text(`${index + 1}. ${career.careerName}`)
           .fontSize(10)
           .fillColor('#6b7280')
           .text(`   Match Score: ${career.matchScore}%`, { indent: 10 })
           .text(`   Category: ${career.category || 'General'}`, { indent: 10 });
        
        if (career.reasoning && career.reasoning !== '$__parent') {
          const reasoningText = career.reasoning.length > 100 
            ? career.reasoning.substring(0, 100) + '...' 
            : career.reasoning;
          doc.text(`   Reasoning: ${reasoningText}`, { indent: 10 });
        }
        doc.moveDown(0.3);
      });
      doc.moveDown(0.5);
    }
    
    // ========== UNIVERSITIES SECTION ==========
    if (universities.length > 0) {
      doc.fontSize(16)
         .fillColor('#1f2937')
         .text('Shortlisted Universities', { underline: true })
         .moveDown(0.5);
      
      universities.forEach((uni, index) => {
        doc.fontSize(12)
           .fillColor('#374151')
           .text(`${index + 1}. ${uni.name}`)
           .fontSize(10)
           .fillColor('#6b7280')
           .text(`   Location: ${uni.city || uni.location || 'Not specified'}`, { indent: 10 });
        
        if (uni.ranking) {
          doc.text(`   Ranking: ${uni.ranking}`, { indent: 10 });
        }
        doc.moveDown(0.3);
      });
      doc.moveDown(0.5);
    }
    
    // ========== PROGRAMS SECTION ==========
    if (programs.length > 0) {
      doc.fontSize(16)
         .fillColor('#1f2937')
         .text('Shortlisted Programs', { underline: true })
         .moveDown(0.5);
      
      programs.forEach((program, index) => {
        doc.fontSize(12)
           .fillColor('#374151')
           .text(`${index + 1}. ${program.name}`)
           .fontSize(10)
           .fillColor('#6b7280')
           .text(`   University: ${program.universityName}`, { indent: 10 })
           .text(`   Duration: ${program.duration || 'Not specified'}`, { indent: 10 })
           .text(`   Fee: ${program.fee || 'Not specified'}`, { indent: 10 });
        
        if (program.category) {
          doc.text(`   Category: ${program.category}`, { indent: 10 });
        }
        doc.moveDown(0.3);
      });
      doc.moveDown(0.5);
    }
    
    // ========== SUMMARY SECTION ==========
    doc.addPage();
    
    doc.fontSize(16)
       .fillColor('#1f2937')
       .text('Summary', { underline: true })
       .moveDown(0.5);
    
    doc.fontSize(12)
       .fillColor('#374151')
       .text(`Total Careers Shortlisted: ${careers.length}`)
       .text(`Total Universities Shortlisted: ${universities.length}`)
       .text(`Total Programs Shortlisted: ${programs.length}`)
       .moveDown(0.5);
    
    // ========== RECOMMENDATIONS ==========
    doc.fontSize(14)
       .fillColor('#1f2937')
       .text('Next Steps', { underline: true })
       .moveDown(0.3);
    
    const recommendations = [
      '✓ Research each career path thoroughly',
      '✓ Visit university websites for detailed program information',
      '✓ Prepare for entrance exams if required',
      '✓ Connect with professionals in your chosen field',
      '✓ Apply for scholarships and financial aid'
    ];
    
    recommendations.forEach(rec => {
      doc.fontSize(10)
         .fillColor('#6b7280')
         .text(rec, { indent: 10 });
    });
    
    doc.moveDown(1);
    
    // ========== FOOTER ==========
    doc.fontSize(8)
       .fillColor('#9ca3af')
       .text(
         'This report is generated by CareerPath Pakistan - AI Career Guidance Platform',
         { align: 'center' }
       )
       .text(
         `Report ID: ${Date.now()} | Generated on: ${new Date().toISOString()}`,
         { align: 'center' }
       );
    
    // Finalize PDF
    doc.end();
    
  } catch (error) {
    console.error('PDF Generation Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to generate PDF report',
      error: error.message 
    });
  }
};

// Get report preview data (for frontend preview)
const getReportPreview = async (req, res) => {
  try {
    const userId = req.userId;
    
    const user = await User.findById(userId).select('name email');
    const shortlist = await Shortlist.findOne({ userId });
    
    const reportData = {
      user: {
        name: user?.name || 'Not Provided',
        email: user?.email || 'Not Provided'
      },
      careers: shortlist?.careers || [],
      universities: shortlist?.universities || [],
      programs: shortlist?.programs || [],
      generatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: reportData
    });
    
  } catch (error) {
    console.error('Preview Error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

module.exports = {
  generatePDFReport,
  getReportPreview
};