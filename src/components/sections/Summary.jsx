import React from 'react';
import { useResume } from '../../context/ResumeContext';

const MAX = 400;

export default function Summary() {
  const { resume, dispatch } = useResume();
  const len = resume.summary.length;

  return (
    <div>
      <textarea
        rows={6}
        className="form-input resize-none"
        placeholder="A motivated software developer with X years of experience in building scalable web applications. Passionate about clean code, performance optimization, and creating delightful user experiences..."
        value={resume.summary}
        onChange={(e) => dispatch({ type: 'SET_SUMMARY', payload: e.target.value })}
        maxLength={MAX}
      />
      <div className="flex justify-between mt-1.5 text-xs">
        <span className={`${len < 80 ? 'text-red-400' : len < 150 ? 'text-amber-400' : 'text-emerald-400'}`}>
          {len < 80 ? 'Too short' : len < 150 ? 'Good — add more detail' : '✓ Great length'}
        </span>
        <span className="text-slate-400 dark:text-slate-500">{len}/{MAX}</span>
      </div>
    </div>
  );
}
