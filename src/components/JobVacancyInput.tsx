import { Briefcase } from 'lucide-react';

interface JobVacancyInputProps {
  jobText: string;
  onChange: (text: string) => void;
}

const PLACEHOLDER = `Paste the full job description here...

Example:
We are looking for a Senior React Developer with 3+ years of experience.

Requirements:
• Strong proficiency in JavaScript, TypeScript, React
• Experience with Node.js and REST APIs
• Knowledge of AWS or Azure cloud services
• Familiarity with Docker and CI/CD pipelines
• Excellent communication and teamwork skills`;

export default function JobVacancyInput({ jobText, onChange }: JobVacancyInputProps) {
  const wordCount = jobText.trim() ? jobText.trim().split(/\s+/).length : 0;

  return (
    <div className="uploader-container">
      <div className="section-header">
        <div className="section-icon">
          <Briefcase size={20} />
        </div>
        <div>
          <h2 className="section-title">Job Vacancy Description</h2>
          <p className="section-subtitle">Paste the full job posting or requirements</p>
        </div>
      </div>

      <div className="textarea-wrapper">
        <textarea
          id="job-vacancy-input"
          className="job-textarea"
          placeholder={PLACEHOLDER}
          value={jobText}
          onChange={(e) => onChange(e.target.value)}
          rows={12}
        />
        <div className="textarea-footer">
          <span className="word-count">
            {wordCount > 0 ? `${wordCount} words` : 'No content yet'}
          </span>
          {jobText && (
            <button className="clear-btn" onClick={() => onChange('')}>
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
