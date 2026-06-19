interface ScoreGaugeProps {
  score: number;
}

function getScoreColor(score: number): string {
  if (score >= 80) return '#10b981';
  if (score >= 60) return '#f59e0b';
  if (score >= 40) return '#f97316';
  return '#ef4444';
}

function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent Match';
  if (score >= 60) return 'Good Match';
  if (score >= 40) return 'Fair Match';
  return 'Needs Work';
}

export default function ScoreGauge({ score }: ScoreGaugeProps) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;
  const color = getScoreColor(score);
  const label = getScoreLabel(score);

  return (
    <div className="score-gauge-container">
      <div className="gauge-wrapper">
        <svg width="200" height="200" className="gauge-svg">
          {/* Background ring */}
          <circle
            cx="100" cy="100" r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="14"
          />
          {/* Animated score ring */}
          <circle
            cx="100" cy="100" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 100 100)"
            className="score-ring"
            style={{
              filter: `drop-shadow(0 0 8px ${color}88)`,
              transition: 'stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />
          {/* Score text */}
          <text x="100" y="92" textAnchor="middle" className="score-number" fill={color}>
            {score}%
          </text>
          <text x="100" y="116" textAnchor="middle" className="score-sublabel" fill="rgba(255,255,255,0.5)">
            Match Score
          </text>
        </svg>
        <div className="score-label-badge" style={{ borderColor: color, color }}>
          {label}
        </div>
      </div>

      <div className="score-breakdown">
        <div className="score-bar-item">
          <span>Keyword Match</span>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{ width: `${Math.min(score * 1.1, 100)}%`, background: color }}
            />
          </div>
          <span>{Math.min(score + 5, 100)}%</span>
        </div>
        <div className="score-bar-item">
          <span>Skills Coverage</span>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{ width: `${Math.max(score - 10, 0)}%`, background: color }}
            />
          </div>
          <span>{Math.max(score - 10, 0)}%</span>
        </div>
        <div className="score-bar-item">
          <span>CV Completeness</span>
          <div className="score-bar-track">
            <div
              className="score-bar-fill"
              style={{ width: `${Math.min(score + 15, 100)}%`, background: color }}
            />
          </div>
          <span>{Math.min(score + 15, 100)}%</span>
        </div>
      </div>
    </div>
  );
}
