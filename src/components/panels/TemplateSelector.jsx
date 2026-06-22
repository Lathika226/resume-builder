import React from 'react';

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern Pro',
    description: 'Two-column with sidebar',
    preview: (
      <div className="w-full h-full flex">
        <div className="w-[38%] bg-indigo-600 h-full rounded-l" />
        <div className="flex-1 p-1 space-y-1">
          <div className="h-2 bg-slate-200 rounded w-3/4" />
          <div className="h-1 bg-slate-100 rounded w-full" />
          <div className="h-1 bg-slate-100 rounded w-5/6" />
          <div className="h-2 bg-indigo-100 rounded w-1/2 mt-1" />
          <div className="h-1 bg-slate-100 rounded w-full" />
          <div className="h-1 bg-slate-100 rounded w-4/5" />
        </div>
      </div>
    ),
  },
  {
    id: 'ats',
    name: 'ATS Friendly',
    description: 'Single column, parser optimized',
    preview: (
      <div className="p-1 space-y-1">
        <div className="text-center space-y-0.5">
          <div className="h-2 bg-slate-700 rounded w-2/3 mx-auto" />
          <div className="h-1 bg-slate-200 rounded w-full mx-auto" />
        </div>
        <div className="border-t border-slate-300 pt-1 space-y-1">
          <div className="h-1.5 bg-slate-400 rounded w-1/3" />
          <div className="h-1 bg-slate-200 rounded w-full" />
          <div className="h-1 bg-slate-200 rounded w-5/6" />
          <div className="h-1.5 bg-slate-400 rounded w-1/3 mt-1" />
          <div className="h-1 bg-slate-200 rounded w-full" />
        </div>
      </div>
    ),
  },
  {
    id: 'developer',
    name: 'Dev Portfolio',
    description: 'Dark header, project cards',
    preview: (
      <div className="space-y-0">
        <div className="bg-slate-800 p-1.5 rounded-t space-y-1">
          <div className="h-2 bg-white/20 rounded w-2/3" />
          <div className="h-1 bg-white/10 rounded w-full" />
          <div className="flex gap-1">
            <div className="h-1.5 bg-indigo-400/60 rounded px-1 w-8" />
            <div className="h-1.5 bg-slate-600 rounded px-1 w-8" />
          </div>
        </div>
        <div className="p-1 space-y-1">
          <div className="flex gap-1 flex-wrap">
            {[1,2,3].map(i => <div key={i} className="h-1.5 bg-slate-100 rounded border border-slate-200 w-8" />)}
          </div>
          <div className="border border-slate-200 rounded p-1 space-y-0.5">
            <div className="h-1.5 bg-slate-300 rounded w-1/2" />
            <div className="h-1 bg-slate-100 rounded w-full" />
          </div>
        </div>
      </div>
    ),
  },
];

export default function TemplateSelector({ activeTemplate, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          className={`relative rounded-xl overflow-hidden border-2 transition-all duration-200 text-left ${
            activeTemplate === t.id
              ? 'border-indigo-500 shadow-md shadow-indigo-200 dark:shadow-indigo-900/40'
              : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300'
          }`}
        >
          {/* Thumbnail */}
          <div className="h-20 bg-white dark:bg-slate-100 overflow-hidden p-1 text-[6px]">
            {t.preview}
          </div>
          {/* Label */}
          <div className="px-2 py-1.5 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700">
            <p className="text-[10px] font-bold text-slate-800 dark:text-slate-100">{t.name}</p>
            <p className="text-[9px] text-slate-400 dark:text-slate-500 leading-tight">{t.description}</p>
          </div>
          {activeTemplate === t.id && (
            <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
              <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
