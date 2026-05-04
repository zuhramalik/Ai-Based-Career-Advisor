// const OpenAI = require('openai');

// class OpenAIService {
//   constructor() {
//     this.client = new OpenAI({
//       apiKey: process.env.OPENAI_API_KEY,
//     });
//   }

//   async getCareerRecommendations(studentProfile, quizData) {
//     try {
//       const prompt = this.buildPrompt(studentProfile, quizData);
      
//       const response = await this.client.chat.completions.create({
//         model: "gpt-4.1-mini", // Best balance of cost & intelligence
//         messages: [
//           {
//             role: "system",
//             content: `You are an expert Career Advisor AI specialized in Pakistan's education system.
//             Analyze student data deeply and provide personalized career recommendations.
//             Always respond with valid JSON only. Never add extra text outside JSON.
            
//             RULES:
//             1. Analyze quiz scores AND raw answers together
//             2. If multiple categories have high scores (difference < 20), suggest HYBRID careers
//             3. Match skills and interests from profile
//             4. Use ONLY careers from the provided database
//             5. Return EXACTLY 5 recommendations`
//           },
//           {
//             role: "user",
//             content: prompt
//           }
//         ],
//         temperature: 0.7,
//         max_tokens: 3000,
//         response_format: { type: "json_object" } // Ensures JSON output
//       });

//       const aiResponse = response.choices[0].message.content;
//       const parsedResponse = JSON.parse(aiResponse);
      
//       return parsedResponse;
      
//     } catch (error) {
//       console.error('OpenAI API Error:', error.message);
//       return null;
//     }
//   }

//  //
//   buildPrompt(studentProfile, quizData) {
//     const scores = quizData.interestScores || {};
//     const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
//     const topCategory = sortedScores[0]?.[0] || 'CS';
//     const topScore = sortedScores[0]?.[1] || 0;
//     const secondCategory = sortedScores[1]?.[0];
//     const secondScore = sortedScores[1]?.[1] || 0;
//     const isHybrid = secondScore && (topScore - secondScore) < 25 && topScore > 0 && secondScore > 0;

//     const rawAnswersText = Object.entries(quizData.answers || {}).map(([qId, answers]) => {
//       return `Question ${qId}: ${answers.join(', ')}`;
//     }).join('\n');

//     const education = studentProfile.intermediateStream || 'Not specified';
//     const skills = studentProfile.skills?.join(', ') || 'None';
//     const interests = studentProfile.interests?.join(', ') || 'None';
//     const marks = studentProfile.marks || 'Not specified';

//     return `
// You are a Career Advisor AI. Analyze this student data and recommend TOP 5 careers.

// STUDENT DATA:
// - Education: ${education}
// - Marks: ${marks}%
// - City: ${studentProfile.city || 'Not specified'}
// - Skills: ${skills}
// - Interests: ${interests}

// QUIZ ANSWERS:
// ${rawAnswersText}

// QUIZ SCORES:
// ${JSON.stringify(scores, null, 2)}

// AVAILABLE CAREERS (Choose ONLY from these):
// CS: AI/ML Engineer, Data Scientist, Full Stack Developer, Cybersecurity Expert, UI/UX Designer, Data Analyst, Software Developer, Web Developer, Mobile App Developer, Cloud Architect, DevOps Engineer, Game Developer
// Engineering: Mechanical Engineer, Electrical Engineer, Civil Engineer, Chemical Engineer, Software Engineer, Computer Engineer, Aerospace Engineer, Biomedical Engineer, Mechatronics Engineer
// Medical: Doctor (MBBS), Cardiologist, Neurologist, Dentist, Pharmacist, Physiotherapist, Radiologist, Anesthesiologist, Pediatrician, Gynecologist
// Business: Digital Marketer, Financial Analyst, HR Manager, Entrepreneur, Product Manager, Business Analyst, Marketing Manager, Project Manager
// Arts: Graphic Designer, Animator, Fashion Designer, Writer, Photographer, Architect, Interior Designer, Musician

// IMPORTANT RULES:
// 1. Analyze quiz scores AND raw answers together
// 2. ${isHybrid ? `Student has interest in both ${topCategory} (${topScore}) and ${secondCategory} (${secondScore}). Suggest at least 2-3 HYBRID careers that combine these fields.` : `Focus on careers from ${topCategory} category.`}
// 3. Consider education (${education}) and skills (${skills})
// 4. Return EXACTLY 5 recommendations
// 5. For each career, provide matchScore (0-100), personalized reasoning, requiredSkills (3-5 skills), avgSalary, growthPotential

// Return ONLY valid JSON in this format:
// {
//   "recommendations": [
//     {
//       "title": "Career Title",
//       "matchScore": 85,
//       "reasoning": "Personalized explanation mentioning their scores, skills, and education",
//       "requiredSkills": ["Skill1", "Skill2", "Skill3"],
//       "avgSalary": "Rs. X - Y/month",
//       "growthPotential": "High/Medium/Low",
//       "category": "CS/Engineering/Medical/Business/Arts/Hybrid"
//     }
//   ]
// }`;
//   }
//  // 
// }

// module.exports = new OpenAIService();