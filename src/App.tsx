import { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import CVUploader from './components/CVUploader';
import JobVacancyInput from './components/JobVacancyInput';
import AnalysisResults from './components/AnalysisResults';
import type { CVFile, AnalysisResult } from './types';
import { analyzeCV } from './lib/analyzer';

type AppStep = 'input' | 'analyzing' | 'results';

export default function App() {
  const [step, setStep] = useState<AppStep>('input');
  const [cvFile, setCvFile] = useState<CVFile | null>(null);
  const [jobText, setJobText] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const canAnalyze =
    cvFile?.status === 'done' &&
    cvFile.extractedText.length > 50 &&
    jobText.trim().length > 50;

  const handleAnalyze = async () => {
    if (!cvFile || !jobText) return;
    setError('');
    setStep('analyzing');

    // Small artificial delay for UX
    await new Promise((r) => setTimeout(r, 1200));

    try {
      const analysisResult = analyzeCV(cvFile.extractedText, jobText);
      setResult(analysisResult);
      setStep('results');
    } catch (err: any) {
      setError('Analysis failed: ' + err.message);
      setStep('input');
    }
  };

  const handleReset = () => {
    setCvFile(null);
    setJobText('');
    setResult(null);
    setError('');
    setStep('input');
  };

  return (
    <div className="app-wrapper">
      {/* Animated background blobs */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-icon">
              <Heart size={22} fill="currentColor" />
            </div>
            <div className="logo-text">
              <span className="logo-title">CV Match</span>
              <span className="logo-subtitle">AI-Powered Job Fit Analyzer</span>
            </div>
          </div>
          <div className="header-badge">
            <Sparkles size={14} />
            <span>Smart Matching</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-chip">
          <Sparkles size={13} />
          <span>Upload • Extract • Analyze</span>
        </div>
        <h1 className="hero-title">
          Match Your CV to Any<br />
          <span className="gradient-text">Job Vacancy</span>
        </h1>
        <p className="hero-description">
          Upload your CV in any format — PDF, Word, or plain text. Instantly see how well it
          matches a job description with skill analysis, gap detection, and improvement tips.
        </p>
      </section>

      {/* Main Content */}
      <main className="main-content">
        {step === 'input' && (
          <>
            <div className="input-grid">
              <CVUploader cvFile={cvFile} onCVChange={setCvFile} />
              <JobVacancyInput jobText={jobText} onChange={setJobText} />
            </div>

            {error && (
              <div className="error-banner">
                ⚠️ {error}
              </div>
            )}

            <div className="analyze-section">
              <button
                className={`analyze-btn ${canAnalyze ? 'active' : 'disabled'}`}
                onClick={handleAnalyze}
                disabled={!canAnalyze}
                id="analyze-button"
              >
                <Sparkles size={20} />
                Analyze CV Match
              </button>
              {!canAnalyze && (
                <p className="analyze-hint">
                  {!cvFile || cvFile.status !== 'done'
                    ? '⬆ Upload and extract your CV first'
                    : jobText.trim().length < 50
                    ? '📋 Paste a job description (at least 50 characters)'
                    : '✅ Ready to analyze!'
                  }
                </p>
              )}
            </div>
          </>
        )}

        {step === 'analyzing' && (
          <div className="analyzing-overlay">
            <div className="analyzing-card">
              <div className="analyzing-spinner">
                <div className="spinner-ring" />
                <Heart size={28} fill="currentColor" className="spinner-icon" />
              </div>
              <h3>Analyzing Your CV...</h3>
              <p>Extracting keywords · Matching skills · Generating insights</p>
              <div className="analyzing-steps">
                <div className="step-pill active">📄 Parsing CV</div>
                <div className="step-pill active">🔍 Matching Keywords</div>
                <div className="step-pill active">📊 Calculating Score</div>
              </div>
            </div>
          </div>
        )}

        {step === 'results' && result && (
          <AnalysisResults
            result={result}
            cvFileName={cvFile?.name || 'Your CV'}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with <Heart size={12} fill="#e11d48" className="inline" /> for job seekers everywhere</p>
      </footer>
    </div>
  );
}
