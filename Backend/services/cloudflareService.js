const axios = require('axios');

class CloudflareService {
  constructor() {
    this.accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    this.apiToken = process.env.CLOUDFLARE_API_TOKEN;
    this.baseURL = `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/ai/run`;
  }

  async getCareerRecommendations(studentProfile, quizData) {
    try {
      const prompt = this.buildPrompt(studentProfile, quizData);
      
      const response = await axios.post(
        `${this.baseURL}/@cf/meta/llama-3.1-8b-instruct`,
        {
          messages: [
            {
              role: "system",
              content: `You are an expert Career Advisor AI specialized in Pakistan's education system.
              Analyze student data deeply and provide personalized career recommendations.
              Always respond with valid JSON only. Never add extra text outside JSON.
              
              RULES:
              1. Analyze quiz scores AND raw answers together
              2. If multiple categories have high scores, suggest HYBRID careers
              3. Match skills and interests from profile
              4. Use ONLY careers from the provided database
              5. Return EXACTLY 5 recommendations`
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 3000,
          stream: false
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiToken}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const aiText = response.data.result.response;
      

      console.log(' CLOUDFLARE RESPONSE:', aiText);
    
      let parsedResponse;
      try {
        parsedResponse = JSON.parse(aiText);
      } catch (e) {
    
        const jsonMatch = aiText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedResponse = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('Invalid JSON response');
        }
      }
      
      return parsedResponse;
      
    } catch (error) {
      console.error('Cloudflare AI Error:', error.message);
      if (error.response) {
        console.error('Response data:', error.response.data);
      }
      return null;
    }
  }

  
  buildPrompt(studentProfile, quizData) {
    const scores = quizData.interestScores || {};
    const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topCategory = sortedScores[0]?.[0] || 'CS';
    const topScore = sortedScores[0]?.[1] || 0;
    const secondCategory = sortedScores[1]?.[0];
    const secondScore = sortedScores[1]?.[1] || 0;
    const isHybrid = secondScore && (topScore - secondScore) < 25 && topScore > 0 && secondScore > 0;

    const rawAnswersText = Object.entries(quizData.answers || {}).map(([qId, answers]) => {
      return `Question ${qId}: ${answers.join(', ')}`;
    }).join('\n');

    const education = studentProfile.intermediateStream || 'Not specified';
    const skills = studentProfile.skills?.join(', ') || 'None';
    const interests = studentProfile.interests?.join(', ') || 'None';
    const marks = studentProfile.marks || 'Not specified';

    return `
You are a Career Advisor AI. Analyze this student data and recommend TOP 5 careers.

STUDENT DATA:
- Education: ${education}
- Marks: ${marks}%
- City: ${studentProfile.city || 'Not specified'}
- Skills: ${skills}
- Interests: ${interests}

QUIZ ANSWERS:
${rawAnswersText}

QUIZ SCORES:
${JSON.stringify(scores, null, 2)}


AVAILABLE CAREERS (Choose ONLY from these):

CS: Software Developer, Web Developer, Mobile App Developer, Game Developer, AI/ML Engineer, Data Scientist, Data Analyst, Database Administrator, Cybersecurity Expert, Ethical Hacker, Network Administrator, Cloud Architect, DevOps Engineer, UI/UX Designer, Frontend Developer, Backend Developer, Full Stack Developer, Blockchain Developer, IoT Developer, Embedded Systems Engineer, Computer Vision Engineer, NLP Engineer, Robotics Programmer, Quality Assurance Tester, Technical Writer, IT Consultant, System Administrator, Database Architect, Business Intelligence Analyst, Machine Learning Engineer, Deep Learning Engineer, Computer Graphics Engineer, AR/VR Developer, Bioinformatics Specialist, DevOps Architect, Site Reliability Engineer, Cloud Security Engineer, Penetration Tester, Security Analyst, IT Project Manager, Product Manager (Tech), Software Architect, Release Manager, Automation Engineer, Big Data Engineer, Data Engineer, Analytics Manager, SAP Consultant, Salesforce Developer, WordPress Developer

Engineering: Mechanical Engineer, Electrical Engineer, Civil Engineer, Chemical Engineer, Software Engineer, Computer Engineer, Aerospace Engineer, Biomedical Engineer, Environmental Engineer, Industrial Engineer, Petroleum Engineer, Mining Engineer, Metallurgical Engineer, Materials Engineer, Automotive Engineer, Marine Engineer, Nuclear Engineer, Agricultural Engineer, Textile Engineer, Polymer Engineer, Ceramic Engineer, Mechatronics Engineer, Robotics Engineer, Electronics Engineer, Telecommunication Engineer, Power Engineer, Control Systems Engineer, Instrumentation Engineer, Structural Engineer, Geotechnical Engineer, Transportation Engineer, Water Resources Engineer, Construction Engineer, Survey Engineer, HVAC Engineer, Manufacturing Engineer, Production Engineer, Quality Engineer, Maintenance Engineer, Safety Engineer, Project Engineer, Design Engineer, Process Engineer, Operations Engineer, Supply Chain Engineer, Energy Engineer, Renewable Energy Engineer, Solar Engineer, Wind Energy Engineer, Hydropower Engineer

Medical: Doctor (MBBS), Cardiologist, Neurologist, Neurosurgeon, Orthopedic Surgeon, General Surgeon, Pediatrician, Gynecologist, Obstetrician, Ophthalmologist, ENT Specialist, Dermatologist, Psychiatrist, Dentist, Orthodontist, Oral Surgeon, Pharmacist, Clinical Pharmacist, Physiotherapist, Occupational Therapist, Speech Therapist, Nutritionist, Dietitian, Radiologist, Pathologist, Anesthesiologist, Emergency Medicine Doctor, Family Physician, Internal Medicine Specialist, Gastroenterologist, Pulmonologist, Nephrologist, Endocrinologist, Rheumatologist, Urologist, Plastic Surgeon, Cardiac Surgeon, Pediatric Surgeon, Vascular Surgeon, Neonatologist, Oncologist, Hematologist, Infectious Disease Specialist, Forensic Medicine Expert, Public Health Specialist, Epidemiologist, Clinical Psychologist, Medical Lab Technologist, Radiology Technician, Nurse

Business: Marketing Manager, Digital Marketer, Social Media Manager, Brand Manager, Content Marketer, SEO Specialist, Finance Manager, Financial Analyst, Investment Banker, Stock Trader, Portfolio Manager, Chartered Accountant, ACCA, CMA, Auditor, Tax Consultant, HR Manager, Recruiter, Talent Acquisition Specialist, Training & Development Manager, Compensation & Benefits Manager, Operations Manager, Supply Chain Manager, Logistics Manager, Business Analyst, Management Consultant, Project Manager, Product Manager, Sales Manager, Business Development Manager, Entrepreneur, Startup Founder, Small Business Owner, E-commerce Manager, Retail Manager, International Business Manager, Export Manager, Import Manager, Real Estate Agent, Property Manager, Insurance Agent, Actuary, Risk Manager, Corporate Lawyer, Business Consultant, Strategic Planner, Market Research Analyst, Advertising Manager, Public Relations Manager, Event Manager

Arts: Painter, Sculptor, Calligrapher, Illustrator, Graphic Designer, Fashion Designer, Interior Designer, Textile Designer, Jewelry Designer, Product Designer, Musician, Singer, Music Composer, Music Producer, Dancer, Choreographer, Actor, Theater Artist, Film Director, Cinematographer, Photographer, Videographer, Animator, VFX Artist, Motion Graphic Designer, Writer, Author, Poet, Journalist, News Reporter, Editor, Content Writer, Copywriter, Screenwriter, Playwright, Novelist, Clinical Psychologist, Counselor, Sociologist, Social Worker, Anthropologist, Historian, Archaeologist, Political Scientist, Lawyer, Judge, Legal Advisor, Teacher, Professor, Educationist, Librarian, Translator, Linguist, Philosopher, Religious Scholar, Diplomat, Civil Servant (CSS), Development Worker, NGO Professional, International Relations Expert, Public Policy Analyst, Urban Planner, Architect

IMPORTANT RULES:
1. Analyze quiz scores AND raw answers together
2. ${isHybrid ? `Student has interest in both ${topCategory} (${topScore}) and ${secondCategory} (${secondScore}). Suggest at least 2-3 HYBRID careers that combine these fields.` : `Focus on careers from ${topCategory} category.`}
3. Consider education (${education}) and skills (${skills})
4. Return EXACTLY 5 recommendations
5. For each career, provide matchScore (0-100), personalized reasoning, requiredSkills (3-5 skills), avgSalary, growthPotential

Return ONLY valid JSON in this format:
{
  "recommendations": [
    {
      "title": "Career Title",
      "matchScore": 85,
      "reasoning": "Personalized explanation mentioning their scores, skills, and education",
      "requiredSkills": ["Skill1", "Skill2", "Skill3"],
      "avgSalary": "Rs. X - Y/month",
      "growthPotential": "High/Medium/Low",
      "category": "CS/Engineering/Medical/Business/Arts/Hybrid"
    }
  ]
}`;
  }
 
}

module.exports = new CloudflareService();