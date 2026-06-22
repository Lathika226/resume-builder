import React from 'react';
import { getScoreColor } from '../../utils/scoreEngine';

function CircularScore({ score, label, size = 80 }) {
  const { text, bg, label: grade } = getScoreColor(score);
  const r = 28;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} stroke="#e2e8f0" strokeWidth="6" fill="none"
            className="dark:stroke-slate-700" />
          <circle cx={size / 2} cy={size / 2} r={r}
            stroke="currentColor" strokeWidth="6" fill="none"
            strokeDasharray={circ} strokeDashoffset={offset}
            strokeLinecap="round"
            className={`${text} transition-all duration-700`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-base font-extrabold ${text}`}>{score}</span>
          <span className="text-[9px] text-slate-400">/ 100</span>
        </div>
      </div>
      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{label}</p>
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${bg}`}>{grade}</span>
    </div>
  );
}

export default function ScorePanel({ scores }) {
  const { strengthScore, atsScore, improvements, suggestedSkills, detectedRole } = scores;

  const improvementIcon = (type) => {
    if (type === 'error') return { icon: '🔴', cls: 'text-red-600 dark:text-red-400' };
    if (type === 'warning') return { icon: '🟡', cls: 'text-amber-600 dark:text-amber-400' };
    return { icon: '💡', cls: 'text-blue-600 dark:text-blue-400' };
  };

  return (
    <div className="space-y-4">
      {/* Score circles */}
      <div className="flex justify-around py-3">
        <CircularScore score={strengthScore} label="Resume Strength" />
        <CircularScore score={atsScore} label="ATS Score" />
      </div>

      {/* Detected role */}
      <div className="text-center">
        <span className="text-xs bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300 px-3 py-1 rounded-full font-semibold">
          Detected Role: {detectedRole.charAt(0).toUpperCase() + detectedRole.slice(1)} Developer
        </span>
      </div>

      {/* Improvements */}
      {improvements.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
            Suggested Improvements
          </h4>
          <ul className="space-y-1.5">
            {improvements.map((imp, i) => {
              const { icon, cls } = improvementIcon(imp.type);
              return (
                <li key={i} className={`flex items-start gap-2 text-xs ${cls}`}>
                  <span className="shrink-0 mt-0.5">{icon}</span>
                  <span>{imp.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Skill recommendations */}
      {suggestedSkills.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
            Skill Recommendations
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {suggestedSkills.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-full text-[10px] border border-dashed border-indigo-300 dark:border-indigo-600 text-indigo-600 dark:text-indigo-400 font-semibold">
                + {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {improvements.length === 0 && (
        <div className="text-center py-2 text-sm text-emerald-600 dark:text-emerald-400 font-semibold">
          🎉 Your resume looks great!
        </div>
      )}
    </div>
  );
}
