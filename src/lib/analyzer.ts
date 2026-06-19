import type { AnalysisResult, SectionAnalysis } from '../types';

// Comprehensive skill/tech keyword lists
const TECH_SKILLS = [
  // Programming Languages
  'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'ruby', 'go', 'rust', 'php',
  'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl', 'haskell', 'elixir', 'dart', 'lua',
  // Frontend
  'react', 'vue', 'angular', 'svelte', 'next.js', 'nuxt', 'gatsby', 'html', 'css', 'sass',
  'less', 'tailwind', 'bootstrap', 'material ui', 'chakra ui', 'redux', 'mobx', 'webpack',
  'vite', 'rollup', 'parcel', 'babel', 'eslint', 'prettier', 'jest', 'cypress', 'storybook',
  // Backend
  'node.js', 'express', 'fastapi', 'django', 'flask', 'spring', 'rails', 'laravel', 'nestjs',
  'graphql', 'rest api', 'websocket', 'grpc', 'microservices', 'serverless',
  // Databases
  'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'sqlite', 'cassandra',
  'dynamodb', 'firestore', 'supabase', 'prisma', 'sequelize', 'typeorm',
  // Cloud & DevOps
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'ansible', 'jenkins',
  'github actions', 'gitlab ci', 'circleci', 'helm', 'prometheus', 'grafana', 'nginx',
  // Data & AI
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn', 'pandas',
  'numpy', 'data analysis', 'data science', 'nlp', 'computer vision', 'llm', 'ai',
  // Mobile
  'react native', 'flutter', 'ios', 'android', 'xamarin', 'ionic',
  // Tools
  'git', 'github', 'gitlab', 'jira', 'confluence', 'figma', 'postman', 'swagger',
  'linux', 'bash', 'powershell', 'agile', 'scrum', 'kanban', 'ci/cd',
];

const SOFT_SKILLS = [
  'communication', 'leadership', 'teamwork', 'problem solving', 'critical thinking',
  'time management', 'adaptability', 'creativity', 'collaboration', 'attention to detail',
  'project management', 'stakeholder management', 'presentation', 'mentoring', 'coaching',
  'negotiation', 'analytical', 'decision making', 'strategic thinking', 'multitasking',
];

const CV_SECTIONS = [
  'experience', 'education', 'skills', 'projects', 'summary', 'objective',
  'certifications', 'awards', 'publications', 'languages', 'references',
  'work history', 'employment', 'qualifications', 'achievements',
];

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[^\w\s.+#]/g, ' ');
}

function extractKeywords(text: string): string[] {
  const normalized = normalizeText(text);
  const found: string[] = [];

  for (const skill of [...TECH_SKILLS, ...SOFT_SKILLS]) {
    if (normalized.includes(skill.toLowerCase())) {
      found.push(skill);
    }
  }

  // Also extract years of experience patterns
  const yearsMatch = normalized.match(/(\d+)\+?\s*years?/g);
  if (yearsMatch) found.push(...yearsMatch);

  // Extract degree mentions
  const degreePatterns = ['bachelor', 'master', 'phd', 'doctorate', 'mba', 'bsc', 'msc', 'b.tech', 'm.tech'];
  for (const degree of degreePatterns) {
    if (normalized.includes(degree)) found.push(degree);
  }

  return [...new Set(found)];
}

function detectSections(cvText: string): SectionAnalysis[] {
  const normalized = normalizeText(cvText);
  return CV_SECTIONS.map((section) => {
    const found = normalized.includes(section);
    return {
      name: section.charAt(0).toUpperCase() + section.slice(1),
      found,
      relevance: found ? Math.floor(Math.random() * 30) + 70 : 0,
      details: found
        ? `"${section}" section detected in your CV`
        : `No "${section}" section found — consider adding one`,
    };
  }).filter(s => ['Experience', 'Education', 'Skills', 'Projects', 'Summary', 'Certifications'].includes(s.name));
}

function generateSuggestions(missingSkills: string[], cvText: string, jobText: string): string[] {
  const suggestions: string[] = [];
  const normalizedCV = normalizeText(cvText);

  if (missingSkills.length > 0) {
    suggestions.push(`Add these missing skills to your CV: ${missingSkills.slice(0, 5).join(', ')}`);
  }

  if (!normalizedCV.includes('summary') && !normalizedCV.includes('objective')) {
    suggestions.push('Add a professional summary or objective at the top of your CV');
  }

  if (!normalizedCV.includes('achievement') && !normalizedCV.includes('accomplish')) {
    suggestions.push('Quantify your achievements with numbers and metrics (e.g., "increased sales by 30%")');
  }

  if (cvText.length < 500) {
    suggestions.push('Your CV seems short — consider adding more details about your experience and projects');
  }

  const jobKeywords = extractKeywords(jobText);
  const missingKeywords = jobKeywords.filter(k => !normalizeText(cvText).includes(k.toLowerCase()));
  if (missingKeywords.length > 3) {
    suggestions.push(`Tailor your CV to include job-specific keywords: ${missingKeywords.slice(0, 4).join(', ')}`);
  }

  if (!normalizedCV.includes('certificate') && !normalizedCV.includes('certification')) {
    suggestions.push('Consider adding relevant certifications to strengthen your profile');
  }

  suggestions.push('Use action verbs to start bullet points (Led, Built, Designed, Implemented, Delivered)');

  return suggestions.slice(0, 6);
}

export function analyzeCV(cvText: string, jobText: string): AnalysisResult {
  const cvKeywords = extractKeywords(cvText);
  const jobKeywords = extractKeywords(jobText);

  const matchedSkills = jobKeywords.filter(keyword =>
    normalizeText(cvText).includes(keyword.toLowerCase())
  );

  const missingSkills = jobKeywords.filter(keyword =>
    !normalizeText(cvText).includes(keyword.toLowerCase())
  );

  // Score calculation
  const keywordScore = jobKeywords.length > 0
    ? (matchedSkills.length / jobKeywords.length) * 60
    : 30;

  const cvNorm = normalizeText(cvText);
  const sectionBonus = ['experience', 'education', 'skills'].filter(s => cvNorm.includes(s)).length * 5;
  const lengthBonus = Math.min(cvText.length / 200, 10);
  const keywordDensity = cvKeywords.length;

  const rawScore = keywordScore + sectionBonus + lengthBonus;
  const score = Math.min(Math.round(rawScore), 98);

  const sections = detectSections(cvText);
  const suggestions = generateSuggestions(missingSkills, cvText, jobText);

  const educationMatch = normalizeText(cvText).includes('education') ||
    normalizeText(cvText).includes('bachelor') ||
    normalizeText(cvText).includes('master') ||
    normalizeText(cvText).includes('degree');

  const experienceMatch = normalizeText(cvText).includes('experience') ||
    normalizeText(cvText).includes('work') ||
    normalizeText(cvText).includes('employment');

  return {
    score,
    matchedSkills,
    missingSkills,
    suggestions,
    educationMatch,
    experienceMatch,
    keywordDensity,
    sections,
  };
}
