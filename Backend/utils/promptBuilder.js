// exports.buildPrompt = (profile, quiz) => `
// You are an expert career counselor in Pakistan.

// Student Profile:
// Education: ${profile.educationLevel}
// Stream: ${profile.intermediateStream}
// Marks: ${profile.marks}
// Skills: ${profile.skills.join(", ")}
// Interests: ${profile.interests.join(", ")}
// Budget: ${profile.budget}

// Quiz Scores:
// ${JSON.stringify(quiz.interestScores)}

// TASK:
// 1. Recommend top 5 career fields
// 2. Suggest Pakistani universities
// 3. Suggest degree programs

// Return ONLY JSON.
// `;

// module.exports = (profile, quiz) => `
// You are a Pakistani career counselor.

// Student:
// Marks: ${profile.marks}
// Subjects: ${profile.subjects.join(", ")}
// Skills: ${profile.skills.join(", ")}
// Interests: ${profile.interests.join(", ")}
// Budget: ${profile.budget}

// Quiz Scores:
// ${JSON.stringify(quiz.interestScores)}

// TASK:
// 1. Top 5 career fields
// 2. Pakistani universities
// 3. Degree programs

// RULES:
// - Pakistan only
// - Respect marks & budget
// - Return ONLY JSON

// FORMAT:
// {
//  "careers": [],
//  "universities": [],
//  "programs": []
// }
// `;


// module.exports = (profile, quiz) => `
// You are a Pakistani career counselor.

// Student Profile:
// Marks: ${profile.marks}
// Stream: ${profile.intermediateStream}
// Skills: ${profile.skills.join(", ")}
// Interests: ${profile.interests.join(", ")}
// Budget: ${profile.budget}

// Quiz Scores:
// ${JSON.stringify(quiz.interestScores)}

// TASK:
// 1. Recommend top 5 career fields
// 2. Suggest Pakistani universities
// 3. Suggest degree programs

// RULES:
// - Pakistan only
// - Respect marks & budget
// - Output ONLY valid JSON (no text)

// FORMAT (VERY IMPORTANT):
// {
//   "topCareers": [],
//   "universities": [],
//   "programs": []
// }
// `;








// i fixx itttttt 

// module.exports = (profile, quiz) => `
// You are a Pakistani career counselor.

// Student Profile:
// Marks: ${profile.marks}
// Stream: ${profile.intermediateStream}
// Skills: ${profile.skills.join(", ")}
// Interests: ${profile.interests.join(", ")}
// Budget: ${profile.budget}

// Quiz Scores:
// ${JSON.stringify(quiz.interestScores)}

// TASK:
// 1. Recommend top 5 career fields
// 2. Suggest Pakistani universities
// 3. Suggest degree programs

// RULES:
// - Pakistan only
// - Respect marks & budget
// - Output ONLY valid JSON
// - NO explanation text

// FORMAT (VERY IMPORTANT):
// {
//   "topCareers": [],
//   "universities": [],
//   "programs": []
// }
// `;



// y dal h okkk  y best h acha 
// module.exports = (profile, quiz) => `
// You are a Pakistani career counselor.

// Student Profile:
// Marks: ${profile.marks}
// Stream: ${profile.intermediateStream}
// Skills: ${profile.skills.join(", ")}
// Interests: ${profile.interests.join(", ")}
// Budget: ${profile.budget}

// Quiz Scores:
// ${JSON.stringify(quiz.interestScores)}

// TASK:
// 1. Recommend top 5 career fields
// 2. Suggest Pakistani universities
// 3. Suggest degree programs

// RULES:
// - Pakistan only
// - Respect marks & budget
// - Output ONLY valid JSON
// - NO explanation text

// FORMAT:
// {
//   "topCareers": [],
//   "universities": [],
//   "programs": []
// }
// `;





// for checking 

// module.exports = (profile, quiz) => `
// You are a Pakistani career counselor for intermediate students.

// Student Profile:
// Marks: ${profile.marks}
// Stream: ${profile.intermediateStream}
// Skills: ${profile.skills.join(", ")}
// Interests: ${profile.interests.join(", ")}
// Budget: ${profile.budget}

// Quiz Scores:
// ${JSON.stringify(quiz.interestScores)}

// TASK:
// 1. Recommend EXACTLY 5 career fields for intermediate students in Pakistan
// 2. Careers should match student's stream, marks, and interests
// 3. Output STRICTLY valid JSON with no explanations

// FORMAT:
// {
//   "topCareers": ["Career1", "Career2", "Career3", "Career4", "Career5"]
// }

// Important:
// - Return ONLY 5 careers in the array
// - Careers should be specific like "Software Engineering", "Graphic Design", etc.
// - Base recommendations on quiz scores and profile
// - No additional text, only JSON
// `;