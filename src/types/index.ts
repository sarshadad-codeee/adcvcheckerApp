export interface AnalysisResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
  educationMatch: boolean;
  experienceMatch: boolean;
  keywordDensity: number;
  sections: SectionAnalysis[];
}

export interface SectionAnalysis {
  name: string;
  found: boolean;
  relevance: number;
  details: string;
}

export interface CVFile {
  file: File;
  name: string;
  size: number;
  type: string;
  extractedText: string;
  status: 'idle' | 'extracting' | 'done' | 'error';
  error?: string;
}

export type FileStatus = 'idle' | 'extracting' | 'done' | 'error';
