import { useState } from 'react';
import type { AnalysisResult } from '../types';
import { PieChart, TrendingUp } from 'lucide-react';

interface SkillsVisualizationsProps {
  result: AnalysisResult;
}

export default function SkillsVisualizations({ result }: SkillsVisualizationsProps) {
  const [activeTab, setActiveTab] = useState<'comparison' | 'density'>('comparison');

  const techKeywords = [
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'ruby', 'go', 'rust', 'php',
    'html', 'css', 'react', 'vue', 'angular', 'svelte', 'node.js', 'express', 'django', 'flask',
    'mysql', 'postgresql', 'mongodb', 'redis', 'aws', 'azure', 'docker', 'kubernetes', 'git',
    'graphql', 'rest api', 'tailwind', 'sass', 'webpack', 'vite', 'ci/cd', 'microservices', 'scrum', 'agile'
  ];

  const matchedTech = result.matchedSkills.filter(s => techKeywords.includes(s.toLowerCase()));
  const matchedSoft = result.matchedSkills.filter(s => !techKeywords.includes(s.toLowerCase()));
  
  const missingTech = result.missingSkills.filter(s => techKeywords.includes(s.toLowerCase()));
  const missingSoft = result.missingSkills.filter(s => !techKeywords.includes(s.toLowerCase()));

  const totalTech = matchedTech.length + missingTech.length;
  const totalSoft = matchedSoft.length + missingSoft.length;

  const techMatchRate = totalTech > 0 ? Math.round((matchedTech.length / totalTech) * 100) : 0;
  const softMatchRate = totalSoft > 0 ? Math.round((matchedSoft.length / totalSoft) * 100) : 0;

  // Donut chart calculations for total skills
  const totalSkills = result.matchedSkills.length + result.missingSkills.length;
  const size = 160;
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Calculate dash offset for matched skills (starts from top)
  const matchedRatio = totalSkills > 0 ? result.matchedSkills.length / totalSkills : 0;
  const strokeDashoffset = circumference - matchedRatio * circumference;

  // Keyword density visual helper
  const densityPercent = Math.min((result.keywordDensity / 25) * 100, 100);

  return (
    <div className="visuals-card">
      <div className="visuals-header">
        <div className="visuals-tabs">
          <button 
            className={`visuals-tab-btn ${activeTab === 'comparison' ? 'active' : ''}`}
            onClick={() => setActiveTab('comparison')}
          >
            <PieChart size={16} /> Skills Matrix Analysis
          </button>
          <button 
            className={`visuals-tab-btn ${activeTab === 'density' ? 'active' : ''}`}
            onClick={() => setActiveTab('density')}
          >
            <TrendingUp size={16} /> CV Content Density
          </button>
        </div>
      </div>

      <div className="visuals-content">
        {activeTab === 'comparison' ? (
          <div className="comparison-view animate-fade-in">
            {/* Donut Chart Block */}
            <div className="donut-section">
              <div className="donut-wrapper">
                <svg width={size} height={size} className="donut-svg">
                  {/* Background Circle */}
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth={strokeWidth}
                  />
                  {/* Missing Skills Segment (Red) */}
                  {totalSkills > 0 && (
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="var(--red)"
                      strokeWidth={strokeWidth}
                      strokeDasharray={circumference}
                      strokeDashoffset={0}
                      transform={`rotate(-90 ${size / 2} ${size / 2})`}
                      style={{ opacity: 0.85 }}
                    />
                  )}
                  {/* Matched Skills Segment (Green) */}
                  {totalSkills > 0 && (
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke="var(--green)"
                      strokeWidth={strokeWidth + 1}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      transform={`rotate(-90 ${size / 2} ${size / 2})`}
                      style={{
                        filter: 'drop-shadow(0 0 6px rgba(16,185,129,0.3))',
                        transition: 'stroke-dashoffset 1s ease-out'
                      }}
                    />
                  )}
                </svg>
                <div className="donut-center-text">
                  <span className="donut-percentage">
                    {totalSkills > 0 ? Math.round(matchedRatio * 100) : 0}%
                  </span>
                  <span className="donut-label">Skills Met</span>
                </div>
              </div>

              <div className="donut-legend">
                <div className="legend-item">
                  <span className="legend-indicator bg-green"></span>
                  <div className="legend-details">
                    <span className="legend-title">Matched Skills</span>
                    <span className="legend-value">{result.matchedSkills.length} keywords</span>
                  </div>
                </div>
                <div className="legend-item">
                  <span className="legend-indicator bg-red"></span>
                  <div className="legend-details">
                    <span className="legend-title">Missing Skills</span>
                    <span className="legend-value">{result.missingSkills.length} keywords</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Split Bar Chart Block */}
            <div className="split-bars-section">
              <h4 className="chart-subtitle">Skills Dimension Analysis</h4>
              
              <div className="dimension-bar-wrapper">
                <div className="dimension-label-row">
                  <span className="dimension-name">Technical / Core Competency</span>
                  <span className="dimension-percentage text-green">{techMatchRate}% Match</span>
                </div>
                <div className="dimension-track">
                  <div 
                    className="dimension-fill bg-gradient-green" 
                    style={{ width: `${techMatchRate}%` }}
                  />
                </div>
                <div className="dimension-meta">
                  <span>{matchedTech.length} matched</span>
                  <span>{missingTech.length} missing</span>
                </div>
              </div>

              <div className="dimension-bar-wrapper">
                <div className="dimension-label-row">
                  <span className="dimension-name">Soft Skills / Professional Traits</span>
                  <span className="dimension-percentage text-purple">{softMatchRate}% Match</span>
                </div>
                <div className="dimension-track">
                  <div 
                    className="dimension-fill bg-gradient-purple" 
                    style={{ width: `${softMatchRate}%` }}
                  />
                </div>
                <div className="dimension-meta">
                  <span>{matchedSoft.length} matched</span>
                  <span>{missingSoft.length} missing</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="density-view animate-fade-in">
            <div className="density-grid">
              <div className="density-gauge-card">
                <h4 className="chart-subtitle">Keyword Volume Analysis</h4>
                <div className="radial-density-wrapper">
                  <svg width="120" height="120" className="density-svg">
                    <circle
                      cx="60" cy="60" r="48"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="60" cy="60" r="48"
                      fill="none"
                      stroke="var(--accent-2)"
                      strokeWidth="10"
                      strokeDasharray={2 * Math.PI * 48}
                      strokeDashoffset={2 * Math.PI * 48 - (densityPercent / 100) * (2 * Math.PI * 48)}
                      strokeLinecap="round"
                      transform="rotate(-90 60 60)"
                      style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                    />
                  </svg>
                  <div className="density-value-label">
                    <span className="density-num">{result.keywordDensity}</span>
                    <span className="density-label">Hits Found</span>
                  </div>
                </div>
                <p className="density-text-brief">
                  {result.keywordDensity > 15 
                    ? 'Excellent keyword optimization. Your CV is rich in industry-specific buzzwords.' 
                    : result.keywordDensity > 8 
                    ? 'Moderate keyword density. Try adding more specific technologies and skills.' 
                    : 'Low keyword count. We recommend tailoring your CV sections to standard industry keywords.'}
                </p>
              </div>

              <div className="sections-relevance-card">
                <h4 className="chart-subtitle">Section Inclusion Score</h4>
                <div className="relevance-list">
                  {result.sections.map(section => (
                    <div key={section.name} className="relevance-row">
                      <div className="relevance-row-header">
                        <span className="relevance-name">{section.name}</span>
                        <span className={`relevance-score ${section.found ? 'text-green' : 'text-muted'}`}>
                          {section.found ? `${section.relevance}% Quality` : 'Missing'}
                        </span>
                      </div>
                      <div className="relevance-track">
                        <div 
                          className={`relevance-fill ${section.found ? 'bg-green' : 'bg-none'}`}
                          style={{ width: `${section.found ? section.relevance : 0}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
