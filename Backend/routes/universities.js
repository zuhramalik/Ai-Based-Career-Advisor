





// const express = require("express");
// const router = express.Router();
// const University = require("../models/University");
// const isAuth = require("../middleware/auth");

// // Career to program keywords mapping - EXPANDED
// const careerToPrograms = {
//   // CS Careers
//   "AI/ML Engineer": ["Artificial Intelligence", "Machine Learning", "AI", "Deep Learning", "Data Science", "Computer Science"],
//   "Software Developer": ["Software Engineering", "Software Development", "Computer Science", "Programming"],
//   "Web Developer": ["Web Development", "Web Design", "Frontend Development", "Full Stack Development", "Computer Science", "Information Technology"],
//   "Data Scientist": ["Data Science", "Data Analytics", "Big Data", "Computer Science", "Statistics", "Business Intelligence"],
//   "Cybersecurity Expert": ["Cyber Security", "Information Security", "Network Security", "Computer Science", "Software Engineering"],
//   "Cloud Architect": ["Cloud Computing", "Cloud Architecture", "Computer Science", "Software Engineering"],
//   "DevOps Engineer": ["DevOps", "Cloud Computing", "Software Engineering", "Computer Science"],
//   "Full Stack Developer": ["Full Stack Development", "Web Development", "Software Engineering", "Computer Science"],
//   "Mobile App Developer": ["Mobile Development", "Android", "iOS", "Computer Science", "Software Engineering"],
//   "Game Developer": ["Game Development", "Game Design", "Computer Science", "Software Engineering", "Graphics"],
//   "Project Manager": ["Project Management", "Business Administration", "Management"],
//   "Marketing Manager": ["Marketing", "Business Administration", "Management"],
//   "Financial Analyst": ["Finance", "Accounting", "Economics", "Business Administration"],
  
//   // Medical Careers
//   "Doctor (MBBS)": ["MBBS", "Medicine", "Medical"],
//   "Cardiologist": ["MBBS", "Medicine", "Doctor"],
//   "Neurologist": ["MBBS", "Medicine", "Doctor"],
//   "Pediatrician": ["MBBS", "Medicine", "Doctor"],
//   "Gynecologist": ["MBBS", "Medicine", "Doctor"],
//   "Dermatologist": ["MBBS", "Medicine", "Doctor"],
//   "Dentist": ["BDS", "Dentistry", "Dental"],
//   "Pharmacist": ["Pharm-D", "Pharmacy"],
//   "Physiotherapist": ["DPT", "Physical Therapy", "Physiotherapy"],
//   "Radiologist": ["MBBS", "Medicine", "Medical Imaging"],
//   "Psychiatrist": ["MBBS", "Medicine", "Psychology"],
  
//   // Engineering Careers
//   "Mechanical Engineer": ["Mechanical Engineering", "Engineering", "Mechatronics"],
//   "Electrical Engineer": ["Electrical Engineering", "Electronics", "Power Engineering", "Engineering"],
//   "Civil Engineer": ["Civil Engineering", "Construction Engineering", "Structural Engineering", "Engineering"],
//   "Chemical Engineer": ["Chemical Engineering", "Process Engineering", "Engineering"],
//   "Aerospace Engineer": ["Aerospace Engineering", "Mechanical Engineering", "Engineering"],
//   "Biomedical Engineer": ["Biomedical Engineering", "Medical Devices", "Engineering", "Electrical Engineering"],
//   "Robotics Engineer": ["Robotics", "Mechatronics", "Mechanical Engineering", "Electrical Engineering", "Computer Engineering"],
//   "Mechatronics Engineer": ["Mechatronics", "Robotics", "Mechanical Engineering", "Electrical Engineering"],
  
//   // Arts Careers
//   "Graphic Designer": ["Graphic Design", "Visual Design", "Design", "Multimedia", "Arts"],
//   "Architect": ["Architecture", "Architectural Engineering", "Design"],
//   "Fashion Designer": ["Fashion Design", "Textile Design", "Design"],
//   "Interior Designer": ["Interior Design", "Design", "Architecture"],
//   "Animator": ["Animation", "Multimedia", "Design", "Computer Graphics"],
//   "Content Writer": ["English", "Literature", "Journalism", "Mass Communication"],
//   "Journalist": ["Journalism", "Mass Communication", "Media Studies"],
  
//   // Business Careers
//   "Digital Marketer": ["Digital Marketing", "Marketing", "Business Administration", "Media Studies"],
//   "Social Media Manager": ["Social Media", "Marketing", "Business Administration", "Media Studies"],
//   "HR Manager": ["Human Resources", "Business Administration", "Management"],
//   "Operations Manager": ["Operations Management", "Business Administration", "Management", "Supply Chain"],
//   "Supply Chain Manager": ["Supply Chain", "Logistics", "Business Administration", "Operations Management"],
//   "Business Analyst": ["Business Analytics", "Business Administration", "Computer Science", "Data Science"],
//   "Chartered Accountant": ["Accounting", "Finance", "Commerce", "Business Administration"],
//   "ACCA": ["Accounting", "Finance", "Commerce"],
//   "CMA": ["Accounting", "Finance", "Management"]
// };

// // ✅ ONLY ONE getSearchKeywords function (duplicate hataya)
// function getSearchKeywords(career) {
//   // Exact match mapping
//   if (careerToPrograms[career]) {
//     return careerToPrograms[career];
//   }
  
//   // Medical specializations - always return MBBS/Medicine keywords
//   const medicalSpecializations = [
//     "Ophthalmologist", "Cardiologist", "Neurologist", "Neurosurgeon", 
//     "Pediatrician", "Gynecologist", "Dermatologist", "Psychiatrist", 
//     "Radiologist", "Pathologist", "Anesthesiologist", "Plastic Surgeon", 
//     "Cardiac Surgeon", "Urologist", "Nephrologist", "Endocrinologist", 
//     "Oncologist", "Gastroenterologist", "Pulmonologist", "Emergency Medicine Doctor", 
//     "Family Physician", "Orthopedic Surgeon", "General Surgeon", "ENT Specialist"
//   ];
  
//   if (medicalSpecializations.includes(career)) {
//     return ["MBBS", "Medicine", "Doctor"];
//   }
  
//   // Agar kuch match nahi milta, toh career name itself search karo
//   const relatedKeywords = [];
  
//   // Career name se related generic keywords add karo
//   if (career.toLowerCase().includes("engineer")) {
//     relatedKeywords.push("Engineering");
//   }
//   if (career.toLowerCase().includes("developer") || career.toLowerCase().includes("programmer")) {
//     relatedKeywords.push("Computer Science", "Software Engineering");
//   }
//   if (career.toLowerCase().includes("manager")) {
//     relatedKeywords.push("Business Administration", "Management");
//   }
//   if (career.toLowerCase().includes("designer")) {
//     relatedKeywords.push("Design", "Arts");
//   }
//   if (career.toLowerCase().includes("doctor") || career.toLowerCase().includes("medical")) {
//     relatedKeywords.push("MBBS", "Medicine");
//   }
  
//   // Fallback: career name itself + related keywords
//   return [career, ...relatedKeywords];
// }

// // ✅ MAIN API - Get universities by career (with city filter support)
// router.get("/by-career", isAuth, async (req, res) => {
//   try {
//     const { career, studentCity } = req.query;
    
//     if (!career) {
//       return res.status(400).json({ 
//         success: false, 
//         message: "Career parameter is required" 
//       });
//     }
    
//     console.log(`🔍 Searching universities for career: "${career}"`);
    
//     const searchTerms = getSearchKeywords(career);
//     console.log(`📝 Search terms: ${searchTerms.join(', ')}`);
    
//     const orConditions = searchTerms.map(term => ({
//       programs: { $regex: term, $options: "i" }
//     }));
    
//     let universities = await University.find({ $or: orConditions });
    
//     // Calculate relevance score
//     const scoredUniversities = universities.map(uni => {
//       let relevanceScore = 0;
//       const programLower = uni.programs.map(p => p.toLowerCase());
      
//       searchTerms.forEach(term => {
//         const termLower = term.toLowerCase();
//         if (programLower.some(p => p === termLower)) {
//           relevanceScore += 100;
//         } else if (programLower.some(p => p.includes(termLower))) {
//           relevanceScore += 60;
//         } else if (programLower.some(p => termLower.includes(p) && p.length > 5)) {
//           relevanceScore += 40;
//         }
//       });
      
//       if (uni.ranking && (uni.ranking.includes("Top") || uni.ranking.includes("#1"))) {
//         relevanceScore += 20;
//       }
      
//       // Bonus for same city
//       if (studentCity && uni.city?.toLowerCase() === studentCity.toLowerCase()) {
//         relevanceScore += 50;
//       }
      
//       return { ...uni.toObject(), relevanceScore };
//     });
    
//     scoredUniversities.sort((a, b) => b.relevanceScore - a.relevanceScore);
    
//     // Top 15 most relevant
//     const topRelevant = scoredUniversities.slice(0, 15);
    
//     // Separate by city if studentCity provided
//     let sameCityUniversities = [];
//     let otherCityUniversities = topRelevant;
    
//     if (studentCity) {
//       sameCityUniversities = topRelevant.filter(
//         uni => uni.city?.toLowerCase() === studentCity.toLowerCase()
//       );
//       otherCityUniversities = topRelevant.filter(
//         uni => uni.city?.toLowerCase() !== studentCity.toLowerCase()
//       );
//     }
    
//     console.log(`✅ Found ${universities.length} total, showing top ${topRelevant.length} most relevant`);
//     console.log(`📍 Same city: ${sameCityUniversities.length}, Other cities: ${otherCityUniversities.length}`);
    
//     res.json({
//       success: true,
//       count: topRelevant.length,
//       totalFound: universities.length,
//       universities: topRelevant,
//       sameCityUniversities: sameCityUniversities,
//       otherCityUniversities: otherCityUniversities,
//       sameCityCount: sameCityUniversities.length,
//       otherCityCount: otherCityUniversities.length
//     });
    
//   } catch (error) {
//     console.error("Error fetching universities:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// router.get("/", async (req, res) => {
//   try {
//     const universities = await University.find();
//     res.json(universities);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// router.get("/:id", async (req, res) => {
//   try {
//     const university = await University.findById(req.params.id);
//     if (!university) {
//       return res.status(404).json({ message: "University not found" });
//     }
//     res.json(university);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// module.exports = router;
















const express = require("express");
const router = express.Router();
const University = require("../models/University");
const isAuth = require("../middleware/auth");

// Career to program keywords mapping - EXPANDED
const careerToPrograms = {
  // CS Careers
  "AI/ML Engineer": ["Artificial Intelligence", "Machine Learning", "AI", "Deep Learning", "Data Science", "Computer Science", "Software Engineering"],
  "Software Developer": ["Software Engineering", "Software Development", "Computer Science", "Programming"],
  "Web Developer": ["Web Development", "Web Design", "Frontend Development", "Full Stack Development", "Computer Science", "Information Technology", "Software Engineering"],
  "Data Scientist": ["Data Science", "Data Analytics", "Big Data", "Computer Science", "Statistics", "Business Intelligence"],
  "Cybersecurity Expert": ["Cyber Security", "Information Security", "Network Security", "Computer Science", "Software Engineering"],
  "Cloud Architect": ["Cloud Computing", "Cloud Architecture", "Computer Science", "Software Engineering"],
  "DevOps Engineer": ["DevOps", "Cloud Computing", "Software Engineering", "Computer Science"],
  "Full Stack Developer": ["Full Stack Development", "Web Development", "Software Engineering", "Computer Science"],
  "Mobile App Developer": ["Mobile Development", "Android", "iOS", "Computer Science", "Software Engineering"],
  "Game Developer": ["Game Development", "Game Design", "Computer Science", "Software Engineering", "Graphics"],
  "Project Manager": ["Project Management", "Business Administration", "Management"],
  "Marketing Manager": ["Marketing", "Business Administration", "Management"],
  "Financial Analyst": ["Finance", "Accounting", "Economics", "Business Administration"],
  
  // Medical Careers - ONLY MBBS/Medicine for all specializations
  "Doctor (MBBS)": ["MBBS", "Medicine", "Medical"],
  "Cardiologist": ["MBBS", "Medicine", "Medical"],
  "Neurologist": ["MBBS", "Medicine", "Medical"],
  "Pediatrician": ["MBBS", "Medicine", "Medical"],
  "Gynecologist": ["MBBS", "Medicine", "Medical"],
  "Dermatologist": ["MBBS", "Medicine", "Medical"],
  "Dentist": ["BDS", "Dentistry", "Dental"],
  "Pharmacist": ["Pharm-D", "Pharmacy"],
  "Physiotherapist": ["DPT", "Physical Therapy", "Physiotherapy"],
  "Radiologist": ["MBBS", "Medicine", "Medical"],
  "Psychiatrist": ["MBBS", "Medicine", "Medical", "Psychology"],
  "Ophthalmologist": ["MBBS", "Medicine", "Medical"],
  "ENT Specialist": ["MBBS", "Medicine", "Medical"],
  "Orthopedic Surgeon": ["MBBS", "Medicine", "Medical"],
  "General Surgeon": ["MBBS", "Medicine", "Medical"],
  "Neurosurgeon": ["MBBS", "Medicine", "Medical"],
  "Plastic Surgeon": ["MBBS", "Medicine", "Medical"],
  "Cardiac Surgeon": ["MBBS", "Medicine", "Medical"],
  "Urologist": ["MBBS", "Medicine", "Medical"],
  "Nephrologist": ["MBBS", "Medicine", "Medical"],
  "Endocrinologist": ["MBBS", "Medicine", "Medical"],
  "Oncologist": ["MBBS", "Medicine", "Medical"],
  "Gastroenterologist": ["MBBS", "Medicine", "Medical"],
  "Pulmonologist": ["MBBS", "Medicine", "Medical"],
  "Emergency Medicine Doctor": ["MBBS", "Medicine", "Medical"],
  "Family Physician": ["MBBS", "Medicine", "Medical"],
  "Anesthesiologist": ["MBBS", "Medicine", "Medical"],
  "Pathologist": ["MBBS", "Medicine", "Medical"],
  
  // Engineering Careers
  "Mechanical Engineer": ["Mechanical Engineering", "Engineering", "Mechatronics"],
  "Electrical Engineer": ["Electrical Engineering", "Electronics", "Power Engineering", "Engineering"],
  "Civil Engineer": ["Civil Engineering", "Construction Engineering", "Structural Engineering", "Engineering"],
  "Chemical Engineer": ["Chemical Engineering", "Process Engineering", "Engineering"],
  "Aerospace Engineer": ["Aerospace Engineering", "Mechanical Engineering", "Engineering"],
  "Biomedical Engineer": ["Biomedical Engineering", "Medical Devices", "Engineering", "Electrical Engineering"],
  "Robotics Engineer": ["Robotics", "Mechatronics", "Mechanical Engineering", "Electrical Engineering", "Computer Engineering"],
  "Mechatronics Engineer": ["Mechatronics", "Robotics", "Mechanical Engineering", "Electrical Engineering"],
  
  // Arts Careers
  "Graphic Designer": ["Graphic Design", "Visual Design", "Design", "Multimedia", "Arts"],
  "Architect": ["Architecture", "Architectural Engineering", "Design"],
  "Fashion Designer": ["Fashion Design", "Textile Design", "Design"],
  "Interior Designer": ["Interior Design", "Design", "Architecture"],
  "Animator": ["Animation", "Multimedia", "Design", "Computer Graphics"],
  "Content Writer": ["English", "Literature", "Journalism", "Mass Communication"],
  "Journalist": ["Journalism", "Mass Communication", "Media Studies"],
  
  // Business Careers
  "Digital Marketer": ["Digital Marketing", "Marketing", "Business Administration", "Media Studies"],
  "Social Media Manager": ["Social Media", "Marketing", "Business Administration", "Media Studies"],
  "HR Manager": ["Human Resources", "Business Administration", "Management"],
  "Operations Manager": ["Operations Management", "Business Administration", "Management", "Supply Chain"],
  "Supply Chain Manager": ["Supply Chain", "Logistics", "Business Administration", "Operations Management"],
  "Business Analyst": ["Business Analytics", "Business Administration", "Computer Science", "Data Science"],
  "Chartered Accountant": ["Accounting", "Finance", "Commerce", "Business Administration"],
  "ACCA": ["Accounting", "Finance", "Commerce"],
  "CMA": ["Accounting", "Finance", "Management"]
};

// Professional certifications ke liye message
const professionalCertifications = {
  "Chartered Accountant": {
    message: "Chartered Accountancy (CA) is a professional certification, not a university degree. You can pursue CA from ICAP Pakistan after Intermediate. For university degree, consider BBA (Finance), B.Com, or BS Accounting & Finance.",
    hasUniversities: true,
    relatedPrograms: ["Accounting", "Finance", "Commerce", "Business Administration"]
  },
  "ACCA": {
    message: "ACCA is a professional certification, not a university degree. You can pursue ACCA after Intermediate. For university degree, consider BBA, BS Accounting & Finance, or B.Com.",
    hasUniversities: true,
    relatedPrograms: ["Accounting", "Finance", "Commerce", "Business Administration"]
  },
  "CMA": {
    message: "CMA is a professional certification. For university degree, consider BBA, BS Accounting & Finance, or B.Com.",
    hasUniversities: true,
    relatedPrograms: ["Accounting", "Finance", "Commerce", "Business Administration"]
  }
};

function getSearchKeywords(career) {
  // Check if it's a professional certification
  if (professionalCertifications[career]) {
    return professionalCertifications[career].relatedPrograms;
  }
  
  // Exact match mapping
  if (careerToPrograms[career]) {
    return careerToPrograms[career];
  }
  
  // Medical specializations - ONLY MBBS
  const medicalSpecializations = [
    "Ophthalmologist", "Cardiologist", "Neurologist", "Neurosurgeon", 
    "Pediatrician", "Gynecologist", "Dermatologist", "Psychiatrist", 
    "Radiologist", "Pathologist", "Anesthesiologist", "Plastic Surgeon", 
    "Cardiac Surgeon", "Urologist", "Nephrologist", "Endocrinologist", 
    "Oncologist", "Gastroenterologist", "Pulmonologist", "Emergency Medicine Doctor", 
    "Family Physician", "Orthopedic Surgeon", "General Surgeon", "ENT Specialist"
  ];
  
  if (medicalSpecializations.includes(career)) {
    return ["MBBS", "Medicine"];
  }
  
  // Generic keywords
  const relatedKeywords = [];
  if (career.toLowerCase().includes("engineer")) {
    relatedKeywords.push("Engineering");
  }
  if (career.toLowerCase().includes("developer") || career.toLowerCase().includes("programmer")) {
    relatedKeywords.push("Computer Science", "Software Engineering");
  }
  if (career.toLowerCase().includes("manager")) {
    relatedKeywords.push("Business Administration", "Management");
  }
  if (career.toLowerCase().includes("designer")) {
    relatedKeywords.push("Design", "Arts");
  }
  if (career.toLowerCase().includes("doctor") || career.toLowerCase().includes("medical")) {
    relatedKeywords.push("MBBS", "Medicine");
  }
  
  return [career, ...relatedKeywords];
}

// ✅ MAIN API - Get universities by career (with flexible city matching)
router.get("/by-career", isAuth, async (req, res) => {
  try {
    const { career, studentCity } = req.query;
    
    if (!career) {
      return res.status(400).json({ 
        success: false, 
        message: "Career parameter is required" 
      });
    }
    
    console.log(`🔍 Searching universities for career: "${career}"`);
    
    const searchTerms = getSearchKeywords(career);
    console.log(`📝 Search terms: ${searchTerms.join(', ')}`);
    
    const orConditions = searchTerms.map(term => ({
      programs: { $regex: term, $options: "i" }
    }));
    
    let universities = await University.find({ $or: orConditions });
    
    // Filter OUT Veterinary/Animal universities for medical careers
    const isMedicalCareer = careerToPrograms[career]?.some(term => 
      ["MBBS", "Medicine", "Medical"].includes(term)
    ) || ["Ophthalmologist", "Cardiologist", "Neurologist", "Pediatrician", "Gynecologist", "Dermatologist", "Psychiatrist", "Radiologist", "Anesthesiologist", "Plastic Surgeon", "Cardiac Surgeon", "Urologist", "Nephrologist", "Endocrinologist", "Oncologist", "Gastroenterologist", "Pulmonologist", "Emergency Medicine Doctor", "Family Physician", "Orthopedic Surgeon", "General Surgeon", "ENT Specialist"].includes(career);
    
    if (isMedicalCareer) {
      universities = universities.filter(uni => 
        !uni.name.toLowerCase().includes("veterinary") && 
        !uni.name.toLowerCase().includes("animal") &&
        !uni.name.toLowerCase().includes("vet")
      );
    }
    
    // Calculate relevance score
    const scoredUniversities = universities.map(uni => {
      let relevanceScore = 0;
      const programLower = uni.programs.map(p => p.toLowerCase());
      
      searchTerms.forEach(term => {
        const termLower = term.toLowerCase();
        if (programLower.some(p => p === termLower)) {
          relevanceScore += 100;
        } else if (programLower.some(p => p.includes(termLower))) {
          relevanceScore += 60;
        } else if (programLower.some(p => termLower.includes(p) && p.length > 5)) {
          relevanceScore += 40;
        }
      });
      
      if (uni.ranking && (uni.ranking.includes("Top") || uni.ranking.includes("#1"))) {
        relevanceScore += 20;
      }
      
      // Flexible city matching (check if studentCity is part of uni.city OR vice versa)
      if (studentCity) {
        const uniCityLower = uni.city?.toLowerCase() || "";
        const studentCityLower = studentCity.toLowerCase();
        if (uniCityLower === studentCityLower || 
            uniCityLower.includes(studentCityLower) || 
            studentCityLower.includes(uniCityLower)) {
          relevanceScore += 50;
        }
      }
      
      return { ...uni.toObject(), relevanceScore };
    });
    
    scoredUniversities.sort((a, b) => b.relevanceScore - a.relevanceScore);
    
    // Top 20 most relevant (increase from 15)
    const topRelevant = scoredUniversities.slice(0, 20);
    
    // Separate by city (flexible matching)
    let sameCityUniversities = [];
    let otherCityUniversities = topRelevant;
    
    if (studentCity) {
      const studentCityLower = studentCity.toLowerCase();
      sameCityUniversities = topRelevant.filter(uni => {
        const uniCityLower = uni.city?.toLowerCase() || "";
        return uniCityLower === studentCityLower || 
               uniCityLower.includes(studentCityLower) || 
               studentCityLower.includes(uniCityLower);
      });
      otherCityUniversities = topRelevant.filter(uni => {
        const uniCityLower = uni.city?.toLowerCase() || "";
        return !(uniCityLower === studentCityLower || 
                 uniCityLower.includes(studentCityLower) || 
                 studentCityLower.includes(uniCityLower));
      });
    }
    
    // Check if this career is a professional certification
    const certInfo = professionalCertifications[career];
    let certMessage = null;
    if (certInfo) {
      certMessage = certInfo.message;
    }
    
    console.log(`✅ Found ${universities.length} total, showing top ${topRelevant.length} most relevant`);
    console.log(`📍 Same city: ${sameCityUniversities.length}, Other cities: ${otherCityUniversities.length}`);
    
    res.json({
      success: true,
      count: topRelevant.length,
      totalFound: universities.length,
      universities: topRelevant,
      sameCityUniversities: sameCityUniversities,
      otherCityUniversities: otherCityUniversities,
      sameCityCount: sameCityUniversities.length,
      otherCityCount: otherCityUniversities.length,
      professionalCertMessage: certMessage  // Add certification message
    });
    
  } catch (error) {
    console.error("Error fetching universities:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const universities = await University.find();
    res.json(universities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const university = await University.findById(req.params.id);
    if (!university) {
      return res.status(404).json({ message: "University not found" });
    }
    res.json(university);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

