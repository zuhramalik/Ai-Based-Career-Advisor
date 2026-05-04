const StudentProfile = require('../models/StudentProfile');
const QuizResponse = require('../models/QuizResponse');
const Recommendation = require('../models/Recommendation');


const cloudflareService = require('../services/cloudflareService');
const { 
  careersDatabase, 
  hybridCareers, 
  getSkillsForCareer, 
  getSalaryForCareer, 
  getGrowthPotential 
} = require('../data/careersDatabase');

function normalizeArrayField(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') {
    if (value.includes(',')) {
      return value.split(',').map(s => s.trim()).filter(s => s);
    } else {
      return value.split(' ').filter(s => s.trim());
    }
  }
  return [];
}

function analyzeRawAnswers(answers) {
  const categoryWeights = {
    CS: 0,
    Engineering: 0,
    Medical: 0,
    Business: 0,
    Arts: 0
  };
  
  const specificCareerMap = {
    // Medical
    'general_surgeon': { career: 'General Surgeon', category: 'Medical', weight: 45 },
    'doctor': { career: 'Doctor (MBBS)', category: 'Medical', weight: 40 },
    'cardiologist': { career: 'Cardiologist', category: 'Medical', weight: 45 },
    'neurologist': { career: 'Neurologist', category: 'Medical', weight: 45 },
    'pediatrician': { career: 'Pediatrician', category: 'Medical', weight: 35 },
    'surgeon': { career: 'General Surgeon', category: 'Medical', weight: 45 },
    'surgery': { career: 'General Surgeon', category: 'Medical', weight: 45 },
    'pharmacist': { career: 'Pharmacist', category: 'Medical', weight: 30 },
    'dentist': { career: 'Dentist', category: 'Medical', weight: 30 },
    'nurse': { career: 'Nurse', category: 'Medical', weight: 25 },
    'physiotherapist': { career: 'Physiotherapist', category: 'Medical', weight: 25 },
    'eye': { career: 'Ophthalmologist', category: 'Medical', weight: 45 },
    'heart': { career: 'Cardiologist', category: 'Medical', weight: 45 },
    'brain': { career: 'Neurologist', category: 'Medical', weight: 45 },
    'skin': { career: 'Dermatologist', category: 'Medical', weight: 40 },
    'child': { career: 'Pediatrician', category: 'Medical', weight: 35 },
    'women': { career: 'Gynecologist', category: 'Medical', weight: 35 },
    
    // Business
    'project_manager': { career: 'Project Manager', category: 'Business', weight: 40 },
    'chartered_accountant': { career: 'Chartered Accountant', category: 'Business', weight: 35 },
    'accounting': { career: 'Chartered Accountant', category: 'Business', weight: 35 },
    'management': { career: 'Project Manager', category: 'Business', weight: 40 },
    'marketing': { career: 'Marketing Manager', category: 'Business', weight: 35 },
    'finance': { career: 'Financial Analyst', category: 'Business', weight: 35 },
    'entrepreneur': { career: 'Entrepreneur', category: 'Business', weight: 40 },
    'startup': { career: 'Entrepreneur', category: 'Business', weight: 40 },
    'hr': { career: 'HR Manager', category: 'Business', weight: 35 },
    'sales': { career: 'Sales Manager', category: 'Business', weight: 35 },
    'business_analyst': { career: 'Business Analyst', category: 'Business', weight: 35 },
    'operations_manager': { career: 'Operations Manager', category: 'Business', weight: 35 },
    
    // CS
    'software_developer': { career: 'Software Developer', category: 'CS', weight: 40 },
    'coding': { career: 'Software Developer', category: 'CS', weight: 35 },
    'ai': { career: 'AI/ML Engineer', category: 'CS', weight: 45 },
    'machine_learning': { career: 'AI/ML Engineer', category: 'CS', weight: 45 },
    'data_science': { career: 'Data Scientist', category: 'CS', weight: 40 },
    'cybersecurity': { career: 'Cybersecurity Expert', category: 'CS', weight: 40 },
    'web_developer': { career: 'Web Developer', category: 'CS', weight: 35 },
    'game_developer': { career: 'Game Developer', category: 'CS', weight: 35 },
    'cloud': { career: 'Cloud Architect', category: 'CS', weight: 40 },
    'devops': { career: 'DevOps Engineer', category: 'CS', weight: 35 },
    
    // Arts
    'graphic_designer': { career: 'Graphic Designer', category: 'Arts', weight: 35 },
    'fashion_designer': { career: 'Fashion Designer', category: 'Arts', weight: 35 },
    'interior_designer': { career: 'Interior Designer', category: 'Arts', weight: 35 },
    'animator': { career: 'Animator', category: 'Arts', weight: 35 },
    'photographer': { career: 'Photographer', category: 'Arts', weight: 30 },
    'writer': { career: 'Writer', category: 'Arts', weight: 30 },
    'architect': { career: 'Architect', category: 'Arts', weight: 35 },
    'painter': { career: 'Painter', category: 'Arts', weight: 25 },
    'musician': { career: 'Musician', category: 'Arts', weight: 30 },
    'actor': { career: 'Actor', category: 'Arts', weight: 30 },
    
    // Engineering
    'mechanical_engineer': { career: 'Mechanical Engineer', category: 'Engineering', weight: 40 },
    'electrical_engineer': { career: 'Electrical Engineer', category: 'Engineering', weight: 40 },
    'civil_engineer': { career: 'Civil Engineer', category: 'Engineering', weight: 40 },
    'software_engineer': { career: 'Software Engineer', category: 'Engineering', weight: 35 },
    'robotics': { career: 'Robotics Engineer', category: 'Engineering', weight: 35 },
    'chemical_engineer': { career: 'Chemical Engineer', category: 'Engineering', weight: 40 },
    'industrial_engineer': { career: 'Industrial Engineer', category: 'Engineering', weight: 35 },
    'petroleum_engineer': { career: 'Petroleum Engineer', category: 'Engineering', weight: 35 }
  };

  const categoryKeywords = {
  Medical: ['doctor', 'surgeon', 'physician', 'clinical', 'health', 'medicine', 
            'hospital', 'patient', 'care', 'treatment', 'diagnosis', 'biology', 
            'anatomy', 'disease', 'pharmacy', 'surgery', 'cardio', 'neuro', 
            'pediatric', 'gynecology', 'ophthalmology', 'dermatology', 'psychiatry',
            'mbbs', 'dentist', 'nurse', 'physio', 'mental', 'radiology', 'xray',
            'anesthesia', 'emergency', 'family physician', 'gastro', 'pulmo',
            'nephro', 'endocrine', 'rheuma', 'urology', 'plastic surgery',
            'cardiac surgery', 'pediatric surgery', 'vascular surgery', 'neonatal',
            'oncology', 'hematology', 'infectious disease', 'forensic', 
            'public health', 'epidemiology', 'clinical psychology', 'medical lab',
            'radiology tech'],

  CS: ['software', 'developer', 'engineer', 'programmer', 'ai', 'data', 'web', 
       'app', 'game', 'security', 'cloud', 'devops', 'analyst', 'coding', 
       'python', 'java', 'javascript', 'react', 'node', 'database', 'sql',
       'machine learning', 'deep learning', 'computer vision', 'nlp', 'robotics',
       'cybersecurity', 'ethical hacking', 'network', 'system admin', 'it consultant',
       'frontend', 'backend', 'fullstack', 'blockchain', 'iot', 'embedded',
       'quality assurance', 'technical writer', 'business intelligence', 'sap',
       'salesforce', 'wordpress', 'ui/ux', 'mobile app', 'android', 'ios'],

  Engineering: ['mechanical', 'electrical', 'civil', 'chemical', 'engineer', 
                'design', 'construction', 'robotics', 'manufacturing', 'circuit', 
                'machine', 'automation', 'petroleum', 'aerospace', 'biomedical',
                'environmental', 'industrial', 'mining', 'metallurgical', 'materials',
                'automotive', 'marine', 'nuclear', 'agricultural', 'textile',
                'polymer', 'ceramic', 'mechatronics', 'electronics', 'telecom',
                'power', 'control systems', 'instrumentation', 'structural',
                'geotechnical', 'transportation', 'water resources', 'hvac',
                'production', 'quality', 'maintenance', 'safety', 'project',
                'process', 'operations', 'supply chain', 'energy', 'renewable',
                'solar', 'wind', 'hydropower'],

  Business: ['marketing', 'finance', 'management', 'sales', 'account', 'business', 
             'analyst', 'consultant', 'manager', 'entrepreneur', 'startup', 
             'hr', 'logistics', 'supply chain', 'economics', 'digital marketing',
             'social media', 'brand', 'content', 'seo', 'investment', 'banking',
             'stock', 'portfolio', 'chartered accountant', 'acca', 'cma', 'audit',
             'tax', 'recruitment', 'training', 'compensation', 'operations',
             'product', 'business development', 'ecommerce', 'retail',
             'international business', 'export', 'import', 'real estate',
             'insurance', 'actuary', 'risk', 'corporate lawyer', 'strategic planner',
             'market research', 'advertising', 'public relations', 'event'],

  Arts: ['design', 'artist', 'creative', 'writer', 'photographer', 'animator', 
         'fashion', 'interior', 'graphic', 'music', 'film', 'drawing', 'painting', 
         'drama', 'acting', 'dance', 'sculpture', 'calligraphy', 'illustration',
         'textile', 'jewelry', 'product design', 'music producer', 'vfx',
         'motion graphics', 'editor', 'copywriter', 'screenwriter', 'playwright',
         'novelist', 'poet', 'counselor', 'sociologist', 'social worker',
         'anthropologist', 'historian', 'archaeologist', 'political scientist',
         'lawyer', 'judge', 'legal advisor', 'teacher', 'professor', 'educationist',
         'librarian', 'translator', 'linguist', 'philosopher', 'religious scholar',
         'diplomat', 'civil servant', 'css', 'development worker', 'ngo',
         'international relations', 'public policy', 'urban planner', 'architect']
};

  const specificCareersFound = [];
  
  if (answers) {
    for (const [qId, answerIds] of Object.entries(answers)) {
      const answersList = Array.isArray(answerIds) ? answerIds : [answerIds];
      for (const ans of answersList) {
        if (!ans || typeof ans !== 'string') continue;
        const lowerAns = ans.toLowerCase();
        
        for (const [keyword, careerInfo] of Object.entries(specificCareerMap)) {
          if (lowerAns.includes(keyword)) {
            specificCareersFound.push(careerInfo);
          }
        }
        
        for (const [category, keywords] of Object.entries(categoryKeywords)) {
          for (const keyword of keywords) {
            if (lowerAns.includes(keyword)) {
              categoryWeights[category] += 2;
              break;
            }
          }
        }
      }
    }
  }
  
  const uniqueCareers = [];
  const seenCareers = new Set();
  for (const career of specificCareersFound) {
    if (!seenCareers.has(career.career)) {
      seenCareers.add(career.career);
      uniqueCareers.push(career);
    }
  }
  
  const maxWeight = Math.max(...Object.values(categoryWeights), 1);
  for (const cat of Object.keys(categoryWeights)) {
    categoryWeights[cat] = Math.min(100, Math.round((categoryWeights[cat] / maxWeight) * 100));
  }
  
  return { categoryWeights, specificCareersFound: uniqueCareers };
}

function calculateSmartScores(quizScores, rawAnswerWeights, specificCareersFound, profile) {
  const categories = ['CS', 'Engineering', 'Medical', 'Business', 'Arts'];
  
  let finalScores = {};
  for (const cat of categories) {
    finalScores[cat] = 0;
  }
  

  if (quizScores) {
    let scores = {};
    if (quizScores instanceof Map) {
      for (const [key, value] of quizScores) {
        if (categories.includes(key) && typeof value === 'number' && !isNaN(value)) {
          scores[key] = value;
        }
      }
    } else if (typeof quizScores === 'object') {
      for (const cat of categories) {
        const val = quizScores[cat];
        if (typeof val === 'number' && !isNaN(val)) {
          scores[cat] = val;
        }
      }
    }
    
    const maxQuizScore = Math.max(...Object.values(scores), 1);
    for (const cat of categories) {
      finalScores[cat] += ((scores[cat] || 0) / maxQuizScore) * 30;
    }
  }
  

  for (const cat of categories) {
    finalScores[cat] += (rawAnswerWeights[cat] || 0) * 0.20;
  }
  

  for (const careerInfo of specificCareersFound) {
    const category = careerInfo.category;
    if (finalScores[category] !== undefined) {
      finalScores[category] += careerInfo.weight || 30;
    }
  }
  

  const edu = (profile.intermediateStream || '').toLowerCase();
  
  if (edu.includes('pre-medical') || edu.includes('pre medical')) {
    finalScores.Medical += 12;
  }
  else if (edu.includes('pre-engineering') || edu.includes('pre engineering')) {
    finalScores.Engineering += 12;
  }
  else if (edu.includes('ics')) {
    finalScores.CS += 12;
  }
  else if (edu.includes('icom') || edu.includes('i.com') || edu.includes('commerce')) {
    finalScores.Business += 12;
  }
  else if (edu.includes('fa') || edu.includes('arts') || edu.includes('humanities')) {
    finalScores.Arts += 12;
  }
  

  const skills = normalizeArrayField(profile.skills);
  if (skills.length > 0) {
    for (const skill of skills) {
      const skillLower = skill.toLowerCase();
      if (skillLower.includes('code') || skillLower.includes('program') || skillLower.includes('python')) {
        finalScores.CS += 8;
      }
      if (skillLower.includes('design') || skillLower.includes('draw') || skillLower.includes('art')) {
        finalScores.Arts += 8;
      }
      if (skillLower.includes('communicate') || skillLower.includes('lead') || skillLower.includes('manage')) {
        finalScores.Business += 8;
      }
      if (skillLower.includes('doctor') || skillLower.includes('health') || skillLower.includes('medical')) {
        finalScores.Medical += 12;
      }
      if (skillLower.includes('math') || skillLower.includes('physics') || skillLower.includes('mechanical')) {
        finalScores.Engineering += 8;
      }
    }
  }
  
  const interests = normalizeArrayField(profile.interests);
  if (interests.length > 0) {
    for (const interest of interests) {
      const interestLower = interest.toLowerCase();
      if (interestLower.includes('tech') || interestLower.includes('computer')) {
        finalScores.CS += 10;
      }
      if (interestLower.includes('health') || interestLower.includes('medicine')) {
        finalScores.Medical += 12;
      }
      if (interestLower.includes('business') || interestLower.includes('money') || interestLower.includes('finance')) {
        finalScores.Business += 10;
      }
      if (interestLower.includes('art') || interestLower.includes('creative')) {
        finalScores.Arts += 10;
      }
      if (interestLower.includes('engineering') || interestLower.includes('building')) {
        finalScores.Engineering += 10;
      }
    }
  }
  

  for (const cat of categories) {
    let score = finalScores[cat] || 0;
    if (isNaN(score)) score = 0;
    finalScores[cat] = Math.min(100, Math.max(0, Math.round(score)));
  }
  
  console.log('📊 LOCAL AI FINAL SMART SCORES:', finalScores);
  
  return { finalScores, specificCareersFound };
}

function isCareerMatching(career, category, profile, quizAnswers) {
  const careerLower = career.toLowerCase();
  
  if (quizAnswers) {
    for (const [qId, answerIds] of Object.entries(quizAnswers)) {
      const answersList = Array.isArray(answerIds) ? answerIds : [answerIds];
      for (const ans of answersList) {
        if (typeof ans === 'string' && careerLower.includes(ans.toLowerCase())) {
          return true;
        }
        if (typeof ans === 'string' && ans.toLowerCase().includes(careerLower.split(' ')[0])) {
          return true;
        }
      }
    }
  }
  

  const skills = normalizeArrayField(profile.skills);
  for (const skill of skills) {
    const skillLower = skill.toLowerCase();
    if (careerLower.includes(skillLower) || skillLower.includes(careerLower.split(' ')[0])) {
      return true;
    }
  }

  const interests = normalizeArrayField(profile.interests);
  for (const interest of interests) {
    const interestLower = interest.toLowerCase();
    if (careerLower.includes(interestLower) || interestLower.includes(careerLower.split(' ')[0])) {
      return true;
    }
  }
  
  // 4. Category-specific keyword matching
  const categoryKeywords = {
    Medical: ['doctor', 'surgeon', 'physician', 'clinical', 'health', 'medicine', 'hospital', 'patient', 'care', 'treatment', 'diagnosis'],
    CS: ['software', 'developer', 'engineer', 'programmer', 'ai', 'data', 'web', 'app', 'game', 'security', 'cloud', 'devops', 'analyst'],
    Engineering: ['mechanical', 'electrical', 'civil', 'chemical', 'engineer', 'design', 'construction', 'robotics', 'manufacturing'],
    Business: ['marketing', 'finance', 'management', 'sales', 'account', 'business', 'analyst', 'consultant', 'manager', 'entrepreneur'],
    Arts: ['design', 'artist', 'creative', 'writer', 'photographer', 'animator', 'fashion', 'interior', 'graphic', 'music', 'film']
  };
  
  const keywords = categoryKeywords[category] || [];
  for (const keyword of keywords) {
    if (careerLower.includes(keyword)) {
      return true;
    }
  }
  
  return false;
}

function getBestMatchingCareers(smartScores, specificCareersFound, profile, quizAnswers) {
  const categories = ['Medical', 'CS', 'Engineering', 'Business', 'Arts'];
  
  for (const cat of categories) {
    if (typeof smartScores[cat] !== 'number' || isNaN(smartScores[cat])) {
      smartScores[cat] = 0;
    }
  }
  
  const matchingCareers = [];
  
  for (const careerInfo of specificCareersFound) {
    let careerScore = smartScores[careerInfo.category] + (careerInfo.weight || 30);
    careerScore = Math.min(100, careerScore);
    
    matchingCareers.push({
      career: careerInfo.career,
      category: careerInfo.category,
      score: careerScore,
      isSpecific: true
    });
    console.log(` Specific match: ${careerInfo.career} (${careerScore}%)`);
  }
  
  for (const category of categories) {
    const categoryScore = smartScores[category] || 0;
    if (categoryScore < 20) continue;
    
    const careersList = careersDatabase[category] || [];
    
    for (const career of careersList) {
      
      if (matchingCareers.some(c => c.career === career)) continue;
      
      
      if (!isCareerMatching(career, category, profile, quizAnswers)) {
        continue; 
      }
      
      let careerScore = categoryScore;
      
   
      const edu = (profile.intermediateStream || '').toLowerCase();
      if ((edu.includes('medical') && category === 'Medical') ||
          (edu.includes('engineering') && category === 'Engineering') ||
          (edu.includes('ics') && category === 'CS') ||
          (edu.includes('icom') && category === 'Business') ||
          (edu.includes('fa') && category === 'Arts')) {
        careerScore += 5;
      }
      
      careerScore = Math.min(100, Math.max(0, Math.round(careerScore)));
      
      if (careerScore >= 30) {
        matchingCareers.push({
          career: career,
          category: category,
          score: careerScore,
          isSpecific: false
        });
        console.log(` Matching career: ${career} (${careerScore}%)`);
      }
    }
  }
  

  matchingCareers.sort((a, b) => b.score - a.score);
  
  
  const totalScore = Object.values(smartScores).reduce((a, b) => a + b, 0);
  
  let categoriesWithScores = Object.entries(smartScores)
    .filter(([_, score]) => score > 25)
    .sort((a, b) => b[1] - a[1]);
  
  if (categoriesWithScores.length === 0) {
    categoriesWithScores = Object.entries(smartScores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 1);
  }
  
  const allocation = {};
  let remaining = 5;
  
  for (let i = 0; i < categoriesWithScores.length && remaining > 0; i++) {
    const [category, score] = categoriesWithScores[i];
    let numCareers = Math.round((score / totalScore) * 5);
    
    if (i === 0 && numCareers === 0) numCareers = 1;
    if (i === 1 && score > 35 && remaining > 1 && numCareers === 0) numCareers = 1;
    
    numCareers = Math.min(numCareers, remaining);
    if (numCareers > 0) {
      allocation[category] = numCareers;
      remaining -= numCareers;
    }
  }
  
  if (remaining > 0 && categoriesWithScores.length > 0) {
    const topCat = categoriesWithScores[0][0];
    allocation[topCat] = (allocation[topCat] || 0) + remaining;
  }
  

  const selectedCareers = [];
  const seenCareers = new Set();
  
  for (const [category, count] of Object.entries(allocation)) {
    const categoryCareers = matchingCareers
      .filter(c => c.category === category)
      .sort((a, b) => b.score - a.score);
    
    let added = 0;
    for (const careerItem of categoryCareers) {
      if (!seenCareers.has(careerItem.career) && added < count) {
        seenCareers.add(careerItem.career);
        selectedCareers.push(careerItem);
        added++;
        console.log(` Selected: ${careerItem.career} (${careerItem.category})`);
      }
    }
  }
  
  if (selectedCareers.length < 5) {
    for (const careerItem of matchingCareers) {
      if (!seenCareers.has(careerItem.career) && selectedCareers.length < 5) {
        seenCareers.add(careerItem.career);
        selectedCareers.push(careerItem);
        console.log(` Fallback selected: ${careerItem.career} (${careerItem.category})`);
      }
    }
  }
  
  const topCategory = categoriesWithScores[0]?.[0] || 'CS';
  const topScore = categoriesWithScores[0]?.[1] || 0;
  const secondCategory = categoriesWithScores[1]?.[0];
  const secondScore = categoriesWithScores[1]?.[1] || 0;
  const isHybrid = (topScore > 45 && secondScore > 40 && (topScore - secondScore) < 25);
  
  console.log(`\n Top Category: ${topCategory} (${topScore}%)`);
  console.log(` Second Category: ${secondCategory} (${secondScore}%)`);
  console.log(` Allocation:`, allocation);
  console.log(` Selected ${selectedCareers.length} Careers`);
  
  return { 
    careers: selectedCareers.slice(0, 5), 
    topCategory, 
    topScore, 
    secondCategory, 
    secondScore, 
    isHybrid 
  };
}

function generateLocalReasoning(career, category, score, profile, isSpecificMatch) {
  let reasoning = '';
  
  if (isSpecificMatch) {
    reasoning = `Based on your quiz responses showing specific interest in ${career}, this is an excellent career path for you.`;
  } 
  else if (profile.intermediateStream && profile.intermediateStream !== "") {
    reasoning = `Your ${profile.intermediateStream} background`;
    if (category === 'Medical') {
      reasoning += ` provides a good foundation for ${career} in healthcare.`;
    } else if (category === 'CS') {
      reasoning += `, combined with your analytical skills, makes ${career} a great fit.`;
    } else if (category === 'Engineering') {
      reasoning += ` aligns well with the technical demands of ${career}.`;
    } else if (category === 'Business') {
      reasoning += ` gives you a strong analytical base for ${career}.`;
    } else if (category === 'Arts') {
      reasoning += ` provides creative thinking skills valuable for ${career}.`;
    } else {
      reasoning += ` gives you a strong base for pursuing ${career}.`;
    }
  } 
  else {
    reasoning = `Your ${score}% interest in ${category} shows strong alignment with ${career}.`;
  }
  
  const skills = normalizeArrayField(profile.skills);
  if (!isSpecificMatch && skills.length > 0) {
    reasoning += ` Your skills in ${skills.slice(0, 2).join(' and ')} are valuable in this field.`;
  }
  
  const interests = normalizeArrayField(profile.interests);
  if (!isSpecificMatch && interests.length > 0) {
    reasoning += ` Your passion for ${interests.slice(0, 2).join(' and ')} aligns with ${career}.`;
  }
  
  const marks = parseInt(profile.marks);
  if (!isNaN(marks) && marks > 70) {
    reasoning += ` Your ${marks}% academic record shows strong potential.`;
  }
  
  if (category === 'Medical') {
    reasoning += ` The healthcare sector in Pakistan is rapidly growing, offering excellent career opportunities.`;
  } else if (category === 'CS') {
    reasoning += ` The IT industry in Pakistan has immense growth potential and high demand for skilled professionals.`;
  } else if (category === 'Engineering') {
    reasoning += ` Engineering fields offer stable careers with good growth in Pakistan's developing infrastructure.`;
  } else if (category === 'Business') {
    reasoning += ` Business professionals are highly valued in Pakistan's expanding corporate sector.`;
  } else if (category === 'Arts') {
    reasoning += ` Creative fields are expanding rapidly with digital media growth in Pakistan.`;
  }
  
  return reasoning;
}

async function getLocalRecommendations(profile, quizData) {
  console.log('\n FALLBACK: Using Local AI...');
  
  const { categoryWeights, specificCareersFound } = analyzeRawAnswers(quizData.answers || {});
  const { finalScores, specificCareersFound: matchedSpecifics } = calculateSmartScores(
    quizData.interestScores || {}, 
    categoryWeights, 
    specificCareersFound, 
    profile
  );
  
  const { careers, topCategory, topScore, secondCategory, secondScore, isHybrid } = getBestMatchingCareers(
    finalScores, 
    matchedSpecifics, 
    profile,
    quizData.answers  
  );
  
  const recommendations = careers.map(careerItem => ({
    title: careerItem.career,
    matchScore: careerItem.score,
    reasoning: generateLocalReasoning(
      careerItem.career, 
      careerItem.category, 
      careerItem.score, 
      profile, 
      careerItem.isSpecific
    ),
    requiredSkills: getSkillsForCareer(careerItem.career),
    avgSalary: getSalaryForCareer(careerItem.career),
    growthPotential: getGrowthPotential(careerItem.career),
    category: careerItem.category
  }));
  
  return { recommendations, finalScores, topCategory, secondCategory, isHybrid };
}


exports.getAIRecommendations = async (req, res) => {
  try {
    const userId = req.userId;
    
    const profile = await StudentProfile.findOne({ userId });
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Please complete your profile first"
      });
    }
    
    const quizData = await QuizResponse.findOne({ userId });
    if (!quizData) {
      return res.status(404).json({
        success: false,
        message: "Please complete the career quiz first"
      });
    }
    if (profile.skills && typeof profile.skills === 'string') {
      profile.skills = normalizeArrayField(profile.skills);
    }
    if (profile.interests && typeof profile.interests === 'string') {
      profile.interests = normalizeArrayField(profile.interests);
    }
    
    console.log('\n' + '='.repeat(60));
    console.log(' STARTING AI RECOMMENDATION ANALYSIS');
    console.log('='.repeat(60));
    
    console.log('\n PROFILE DATA:');
    console.log(`   Stream: ${profile.intermediateStream || 'Not specified'}`);
    console.log(`   Skills: ${profile.skills?.join(', ') || 'None'}`);
    console.log(`   Interests: ${profile.interests?.join(', ') || 'None'}`);
    console.log(`   Marks: ${profile.marks || 'Not specified'}%`);
    console.log(`   Budget: Rs. ${profile.budget || 'Not specified'}`);
    
    console.log('\n QUIZ DATA:');
    console.log(`   Scores:`, quizData.interestScores);
    
    let recommendations = null;
    let finalScores = null;
    let topCategory = null;
    let secondCategory = null;
    let isHybrid = false;
    let usedGemini = false;
 
    try {
      console.log('\n  TRYING CLOUDFLARE AI...');
      
      const cloudflareResult = await cloudflareService.getCareerRecommendations(profile, quizData);
      
      if (cloudflareResult && cloudflareResult.recommendations && cloudflareResult.recommendations.length >= 3) {
        recommendations = cloudflareResult.recommendations.map(rec => ({
          title: rec.title,
          matchScore: rec.matchScore || 75,
          reasoning: rec.reasoning || "Based on Cloudflare AI analysis, this career matches your profile.",
          requiredSkills: rec.requiredSkills || ["Communication", "Problem Solving"],
          avgSalary: rec.avgSalary || "Rs. 80,000 - 200,000/month",
          growthPotential: rec.growthPotential || "Medium",
          category: rec.category || "General"
        }));
        
        finalScores = quizData.interestScores;
        topCategory = Object.entries(quizData.interestScores || {}).sort((a,b) => b[1] - a[1])[0]?.[0] || 'CS';
        usedCloudflare = true;
        
        console.log('  CLOUDFLARE AI Success!');
      } else {
        throw new Error('Cloudflare returned insufficient recommendations');
      }
    } catch (cloudflareError) {
      console.log('  CLOUDFLARE AI Failed:', cloudflareError.message);
      console.log('  Falling back to Local AI...');
      
      // ========== FALLBACK TO LOCAL AI ==========
      const localResult = await getLocalRecommendations(profile, quizData);
      recommendations = localResult.recommendations;
      finalScores = localResult.finalScores;
      topCategory = localResult.topCategory;
      secondCategory = localResult.secondCategory;
      isHybrid = localResult.isHybrid;
      usedCloudflare = false;
    }
    
    // Ensure we have exactly 5 recommendations
    while (recommendations.length < 5) {
      recommendations.push({
        title: "Career Counselor",
        matchScore: 50,
        reasoning: "Based on your profile, consider speaking with a career counselor for personalized guidance.",
        requiredSkills: ["Self-assessment", "Goal setting", "Research"],
        avgSalary: "Varies by field",
        growthPotential: "Medium",
        category: "General"
      });
    }
    
    // Save to database
    await Recommendation.findOneAndUpdate(
      { userId },
      { recommendations: recommendations.slice(0, 5), updatedAt: new Date() },
      { upsert: true }
    );
    
    console.log('\n' + '='.repeat(60));
    console.log(usedCloudflare ? ' CLOUDFLARE AI FINAL RECOMMENDATIONS:' : '  LOCAL AI FINAL RECOMMENDATIONS:');
    console.log('='.repeat(60));
    recommendations.slice(0, 5).forEach((rec, i) => {
      console.log(`${i+1}. ${rec.title} - ${rec.matchScore}% (${rec.category})`);
    });
    console.log('='.repeat(60) + '\n');
    
    res.json({
      success: true,
      recommendations: recommendations.slice(0, 5),
      analysis: {
        primaryInterest: topCategory,
        secondaryInterest: secondCategory || 'none',
        isHybrid: isHybrid,
        scores: finalScores,
        usedCloudflare: usedCloudflare
      }
    });
    
  } catch (error) {
    console.error('AI Controller Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate recommendations"
    });
  }
};



























