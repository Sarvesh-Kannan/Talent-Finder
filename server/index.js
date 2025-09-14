const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');

// Initialize express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Load candidate data
const candidatesData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data', 'form-submissions.json'), 'utf8')
);

// Process and enhance candidate data
const processedCandidates = candidatesData.map(candidate => {
  // Calculate a basic score based on various factors
  let score = 0;
  
  // Education score
  const education = candidate.education || {};
  const degrees = education.degrees || [];
  
  // Score for highest degree
  switch(education.highest_level) {
    case 'Doctorate': 
      score += 30;
      break;
    case 'Master\'s Degree': 
      score += 25;
      break;
    case 'Bachelor\'s Degree': 
      score += 20;
      break;
    case 'Associate\'s Degree': 
      score += 15;
      break;
    default:
      score += 5;
  }
  
  // Score for prestigious schools
  const hasTopSchool = degrees.some(degree => degree.isTop50);
  if (hasTopSchool) {
    score += 10;
    
    // Extra points for top 25
    if (degrees.some(degree => degree.isTop25)) {
      score += 5;
    }
  }
  
  // Score for GPA
  const highGPA = degrees.some(degree => 
    degree.gpa === 'GPA 4.0' || degree.gpa === 'GPA 3.5-3.9'
  );
  if (highGPA) {
    score += 10;
  }
  
  // Experience score
  const experiences = candidate.work_experiences || [];
  score += Math.min(experiences.length * 5, 25); // Cap at 25 points
  
  // Relevant experience keywords for tech roles
  const relevantTitles = [
    'Software', 'Developer', 'Engineer', 'Full Stack', 'Frontend', 'Backend',
    'Data Scientist', 'Machine Learning', 'DevOps', 'Cloud', 'Architect',
    'CTO', 'Technical', 'Lead', 'Senior', 'AI', 'Python', 'JavaScript', 'React'
  ];
  
  // Check for relevant experience
  const hasRelevantExperience = experiences.some(exp => 
    relevantTitles.some(title => 
      exp.roleName && exp.roleName.includes(title)
    )
  );
  
  if (hasRelevantExperience) {
    score += 15;
  }
  
  // Skills score
  const skills = candidate.skills || [];
  const techSkills = [
    'Python', 'JavaScript', 'TypeScript', 'React', 'Node', 'SQL', 'AWS', 'Amazon Web Services',
    'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Machine Learning', 'Data Science',
    'Java', 'C#', 'C++', 'Go', 'Rust', 'MongoDB', 'PostgreSQL', 'Redis', 'GraphQL',
    'REST', 'API', 'DevOps', 'CI/CD', 'Git', 'Agile', 'Scrum', 'TDD', 'Microservices'
  ];
  
  const relevantSkillsCount = skills.filter(skill => 
    techSkills.some(techSkill => 
      skill && skill.toLowerCase().includes(techSkill.toLowerCase())
    )
  ).length;
  
  score += Math.min(relevantSkillsCount * 3, 20); // Cap at 20 points
  
  // Salary expectations (prefer reasonable expectations)
  const salary = candidate.annual_salary_expectation?.['full-time'];
  if (salary) {
    const salaryNum = parseInt(salary.replace(/[^0-9]/g, ''));
    if (salaryNum < 70000) {
      score += 10; // Budget friendly
    } else if (salaryNum < 100000) {
      score += 8; // Reasonable
    } else if (salaryNum < 130000) {
      score += 5; // Slightly high but acceptable
    } else {
      score += 2; // Expensive
    }
  }
  
  // Return enhanced candidate with score
  return {
    ...candidate,
    score,
    scoreDetails: {
      education: education.highest_level || 'None',
      experienceCount: experiences.length,
      hasRelevantExperience,
      relevantSkillsCount,
      topSchool: hasTopSchool
    }
  };
});

// Sort candidates by score (descending)
const rankedCandidates = [...processedCandidates].sort((a, b) => b.score - a.score);

// Routes
app.get('/api/candidates', (req, res) => {
  // Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  
  // Filter options
  const { minScore, maxSalary, skills, education } = req.query;
  
  let filteredCandidates = [...rankedCandidates];
  
  // Apply filters
  if (minScore) {
    filteredCandidates = filteredCandidates.filter(c => c.score >= parseInt(minScore));
  }
  
  if (maxSalary) {
    filteredCandidates = filteredCandidates.filter(c => {
      const salary = c.annual_salary_expectation?.['full-time'];
      if (!salary) return true;
      const salaryNum = parseInt(salary.replace(/[^0-9]/g, ''));
      return salaryNum <= parseInt(maxSalary);
    });
  }
  
  if (skills) {
    const skillsArray = skills.split(',').map(s => s.trim().toLowerCase());
    filteredCandidates = filteredCandidates.filter(c => 
      c.skills && skillsArray.every(skill => 
        c.skills.some(s => s && s.toLowerCase().includes(skill))
      )
    );
  }
  
  if (education) {
    filteredCandidates = filteredCandidates.filter(c => 
      c.education && c.education.highest_level === education
    );
  }
  
  // Pagination result
  const paginatedResults = filteredCandidates.slice(startIndex, endIndex);
  
  // Response
  res.json({
    totalCandidates: filteredCandidates.length,
    page,
    limit,
    totalPages: Math.ceil(filteredCandidates.length / limit),
    candidates: paginatedResults
  });
});

// Get candidate by ID (using email as unique identifier)
app.get('/api/candidates/:email', (req, res) => {
  const candidate = processedCandidates.find(c => c.email === req.params.email);
  
  if (!candidate) {
    return res.status(404).json({ message: 'Candidate not found' });
  }
  
  res.json(candidate);
});

// Get top candidates
app.get('/api/top-candidates', (req, res) => {
  const count = parseInt(req.query.count) || 5;
  res.json(rankedCandidates.slice(0, count));
});

// Get analytics
app.get('/api/analytics', (req, res) => {
  // Education distribution
  const educationCounts = processedCandidates.reduce((acc, candidate) => {
    const education = candidate.education?.highest_level || 'Not Specified';
    acc[education] = (acc[education] || 0) + 1;
    return acc;
  }, {});
  
  // Skill distribution (top 10)
  const skillCounts = {};
  processedCandidates.forEach(candidate => {
    (candidate.skills || []).forEach(skill => {
      if (skill) {
        skillCounts[skill] = (skillCounts[skill] || 0) + 1;
      }
    });
  });
  
  const topSkills = Object.entries(skillCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .reduce((acc, [skill, count]) => {
      acc[skill] = count;
      return acc;
    }, {});
  
  // Salary range distribution
  const salaryRanges = {
    'Under $70K': 0,
    '$70K - $100K': 0,
    '$100K - $130K': 0,
    'Over $130K': 0,
    'Not Specified': 0
  };
  
  processedCandidates.forEach(candidate => {
    const salary = candidate.annual_salary_expectation?.['full-time'];
    if (!salary) {
      salaryRanges['Not Specified']++;
      return;
    }
    
    const salaryNum = parseInt(salary.replace(/[^0-9]/g, ''));
    if (salaryNum < 70000) {
      salaryRanges['Under $70K']++;
    } else if (salaryNum < 100000) {
      salaryRanges['$70K - $100K']++;
    } else if (salaryNum < 130000) {
      salaryRanges['$100K - $130K']++;
    } else {
      salaryRanges['Over $130K']++;
    }
  });
  
  res.json({
    totalCandidates: processedCandidates.length,
    educationDistribution: educationCounts,
    topSkills,
    salaryDistribution: salaryRanges,
    averageScore: processedCandidates.reduce((sum, c) => sum + c.score, 0) / processedCandidates.length
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 