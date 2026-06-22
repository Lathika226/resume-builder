import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { FiX, FiPlus } from 'react-icons/fi';

const POPULAR = [
  'React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'Java', 'C++',
  'SQL', 'MongoDB', 'Git', 'Docker', 'AWS', 'Tailwind CSS', 'Next.js', 'GraphQL',
];

export default function Skills() {
  const { resume, dispatch } = useResume();
  const [input, setInput] = useState('');

  const addSkill = (skill) => {
    const trimmed = skill.trim();
    if (trimmed && !resume.skills.includes(trimmed)) {
      dispatch({ type: 'SET_SKILLS', payload: [...resume.skills, trimmed] });
    }
    setInput('');
  };

  const removeSkill = (skill) => {
    dispatch({ type: 'SET_SKILLS', payload: resume.skills.filter((s) => s !== skill) });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill(input);
    }
    if (e.key === 'Backspace' && !input && resume.skills.length) {
      removeSkill(resume.skills[resume.skills.length - 1]);
    }
  };

  const suggestions = POPULAR.filter(
    (s) => !resume.skills.includes(s) && s.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <div className="space-y-3">
      {/* Tag display */}
      <div className="flex flex-wrap gap-2 min-h-[44px] p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50">
        {resume.skills.map((skill) => (
          <span
            key={skill}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300"
          >
            {skill}
            <button onClick={() => removeSkill(skill)} className="hover:text-red-500 transition">
              <FiX size={11} />
            </button>
          </span>
        ))}
        <input
          className="flex-1 min-w-[120px] bg-transparent outline-none text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400"
          placeholder="Type a skill & press Enter…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      {/* Suggestions */}
      {input && suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.slice(0, 8).map((s) => (
            <button
              key={s}
              onClick={() => addSkill(s)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border border-dashed border-indigo-300 text-indigo-600 dark:border-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 transition"
            >
              <FiPlus size={10} /> {s}
            </button>
          ))}
        </div>
      )}

      {/* Popular suggestions */}
      {!input && (
        <div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mb-1.5">Popular skills:</p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR.filter((s) => !resume.skills.includes(s)).slice(0, 10).map((s) => (
              <button
                key={s}
                onClick={() => addSkill(s)}
                className="px-2.5 py-1 rounded-full text-xs border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400 dark:text-slate-500">
        {resume.skills.length} skill{resume.skills.length !== 1 ? 's' : ''} added
        {resume.skills.length < 8 ? ` · aim for 8+` : ' · ✓ great set'}
      </p>
    </div>
  );
}
