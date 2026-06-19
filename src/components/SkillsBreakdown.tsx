import { CheckCircle2, XCircle, Lightbulb, GraduationCap, Briefcase, LayoutList } from 'lucide-react';
import type { AnalysisResult } from '../types';

interface SkillsBreakdownProps {
  result: AnalysisResult;
}

export default function SkillsBreakdown({ result }: SkillsBreakdownProps) {
  return (
    <div className="breakdown-grid">
      {/* Matched Skills */}
      <div className="breakdown-card matched">
        <div className="breakdown-card-header">
          <CheckCircle2 size={18} className="icon-green" />
          <h3>Matched Skills</h3>
          <span className="badge badge-green">{result.matchedSkills.length}</span>
        </div>
        <div className="skills-list">
          {result.matchedSkills.length > 0 ? (
            result.matchedSkills.map((skill) => (
              <span key={skill} className="skill-tag matched-tag">{skill}</span>
            ))
          ) : (
            <p className="empty-msg">No matching skills found</p>
          )}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="breakdown-card missing">
        <div className="breakdown-card-header">
          <XCircle size={18} className="icon-red" />
          <h3>Missing Skills</h3>
          <span className="badge badge-red">{result.missingSkills.length}</span>
        </div>
        <div className="skills-list">
          {result.missingSkills.length > 0 ? (
            result.missingSkills.map((skill) => (
              <span key={skill} className="skill-tag missing-tag">{skill}</span>
            ))
          ) : (
            <p className="empty-msg success-msg">🎉 All required skills found!</p>
          )}
        </div>
      </div>

      {/* CV Sections Detected */}
      <div className="breakdown-card sections">
        <div className="breakdown-card-header">
          <LayoutList size={18} className="icon-blue" />
          <h3>CV Sections Detected</h3>
        </div>
        <div className="sections-list">
          {result.sections.map((section) => (
            <div key={section.name} className={`section-item ${section.found ? 'found' : 'missing-section'}`}>
              {section.found
                ? <CheckCircle2 size={14} className="icon-green" />
                : <XCircle size={14} className="icon-red" />
              }
              <span>{section.name}</span>
            </div>
          ))}
          <div className={`section-item ${result.educationMatch ? 'found' : 'missing-section'}`}>
            {result.educationMatch
              ? <CheckCircle2 size={14} className="icon-green" />
              : <XCircle size={14} className="icon-red" />
            }
            <GraduationCap size={13} />
            <span>Education</span>
          </div>
          <div className={`section-item ${result.experienceMatch ? 'found' : 'missing-section'}`}>
            {result.experienceMatch
              ? <CheckCircle2 size={14} className="icon-green" />
              : <XCircle size={14} className="icon-red" />
            }
            <Briefcase size={13} />
            <span>Work Experience</span>
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <div className="breakdown-card suggestions">
        <div className="breakdown-card-header">
          <Lightbulb size={18} className="icon-amber" />
          <h3>Improvement Tips</h3>
        </div>
        <ul className="suggestions-list">
          {result.suggestions.map((suggestion, i) => (
            <li key={i} className="suggestion-item">
              <span className="suggestion-num">{i + 1}</span>
              <span>{suggestion}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
