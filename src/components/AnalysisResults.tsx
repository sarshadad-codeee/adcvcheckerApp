import { BarChart3, Download, RefreshCw } from 'lucide-react';
import type { AnalysisResult } from '../types';
import ScoreGauge from './ScoreGauge';
import SkillsBreakdown from './SkillsBreakdown';
import SkillsVisualizations from './SkillsVisualizations';

interface AnalysisResultsProps {
  result: AnalysisResult;
  cvFileName: string;
  onReset: () => void;
}

export default function AnalysisResults({ result, cvFileName, onReset }: AnalysisResultsProps) {
  const handlePrint = () => window.print();

  return (
    <div className="results-container">
      <div className="results-header">
        <div className="results-title-row">
          <div className="section-icon">
            <BarChart3 size={20} />
          </div>
          <div>
            <h2 className="section-title">Analysis Results</h2>
            <p className="section-subtitle">
              CV: <strong>{cvFileName}</strong>
            </p>
          </div>
        </div>
        <div className="results-actions">
          <button className="action-btn secondary" onClick={handlePrint} title="Print / Save as PDF">
            <Download size={15} /> Export
          </button>
          <button className="action-btn primary" onClick={onReset}>
            <RefreshCw size={15} /> New Analysis
          </button>
        </div>
      </div>

      <ScoreGauge score={result.score} />

      <SkillsVisualizations result={result} />

      <SkillsBreakdown result={result} />
    </div>
  );
}

