import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { exportToPDF } from '../../utils/pdfExport';
import { FiDownload, FiSun, FiMoon, FiRefreshCw, FiFileText } from 'react-icons/fi';

export default function Header({ darkMode, onToggleDark }) {
  const { resume, dispatch } = useResume();
  const [exporting, setExporting] = useState(false);

  const handleDownload = async () => {
    setExporting(true);
    try {
      const name = resume.personal.name || 'Resume';
      await exportToPDF('resume-preview-area', `${name.replace(/\s+/g, '_')}_Resume.pdf`);
    } catch (e) {
      alert('PDF generation failed. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Clear all resume data and start fresh?')) dispatch({ type: 'RESET' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow">
            <FiFileText className="text-white w-4 h-4" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-extrabold text-slate-800 dark:text-white leading-none">
              AI Resume Builder
            </h1>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">ATS-optimized • Live preview</p>
          </div>
        </div>

        {/* Auto-save badge */}
        <div className="hidden md:flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Auto-saved
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            title="Reset all data"
            className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition"
          >
            <FiRefreshCw size={16} />
          </button>

          <button
            onClick={onToggleDark}
            title="Toggle dark mode"
            className="p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {darkMode ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>

          <button
            onClick={handleDownload}
            disabled={exporting}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-md shadow-indigo-200 dark:shadow-indigo-900/50 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {exporting ? (
              <><FiRefreshCw size={14} className="animate-spin" /> Generating…</>
            ) : (
              <><FiDownload size={14} /> Download PDF</>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
