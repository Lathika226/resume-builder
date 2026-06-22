import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-5 px-6 text-center space-y-2">
      <a
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-bold text-sm text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow transition"
      >
        🚀 Built for Digital Heroes
      </a>
      <div className="text-xs text-slate-500 dark:text-slate-400 space-y-0.5">
        <p className="font-semibold text-slate-700 dark:text-slate-300">Built by Lathika Baddam</p>
        <p>
          <a href="mailto:lathikabaddam@gmail.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition underline">
            lathikabaddam@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
}
