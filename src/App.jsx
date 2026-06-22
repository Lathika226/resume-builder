import React, { useState, useRef } from 'react';
import Form from './components/Form';
import Preview from './components/Preview';
import PDFDownload from './components/PDFDownload';

/* ─── Default State ───────────────────────────────────────── */
const defaultData = {
  personal: {
    name: '',
    email: '',
    phone: '',
    location: '',
    website: '',
  },
  summary: '',
  experience: [{ company: '', role: '', duration: '', description: '' }],
  education: [{ institution: '', degree: '', year: '' }],
  skills: '',
};

/* ─── App ─────────────────────────────────────────────────── */
export default function App() {
  const [data, setData] = useState(defaultData);
  const [activeTab, setActiveTab] = useState('form'); // 'form' | 'preview'
  const previewRef = useRef(null);

  const handleReset = () => {
    if (window.confirm('Clear all data and start fresh?')) setData(defaultData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-slate-100">
      {/* ── Top bar ── */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-indigo-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">📄</span>
            <div>
              <h1 className="text-lg font-extrabold text-indigo-700 leading-none">
                ResumeForge
              </h1>
              <p className="text-xs text-gray-400">Professional Resume Builder</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="hidden sm:flex items-center gap-1 px-3 py-2 text-xs font-semibold text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reset
            </button>
            <PDFDownload previewRef={previewRef} name={data.personal.name} />
          </div>
        </div>
      </header>

      {/* ── Mobile tab switcher ── */}
      <div className="lg:hidden flex border-b border-indigo-100 bg-white sticky top-16 z-40">
        {['form', 'preview'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-semibold capitalize transition-all ${
              activeTab === tab
                ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                : 'text-gray-500 hover:text-indigo-400'
            }`}
          >
            {tab === 'form' ? '✏️ Edit' : '👁️ Preview'}
          </button>
        ))}
      </div>

      {/* ── Main ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Form panel */}
          <div
            className={`${activeTab === 'preview' ? 'hidden lg:block' : 'block'}`}
          >
            <div className="bg-white rounded-2xl shadow-md border border-indigo-50 p-6">
              <div className="flex items-center gap-2 mb-5">
                <span className="text-base font-bold text-gray-800">Resume Details</span>
                <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-semibold">
                  Live
                </span>
              </div>
              <Form data={data} onChange={setData} />
            </div>
          </div>

          {/* Preview panel */}
          <div
            className={`lg:sticky lg:top-24 ${
              activeTab === 'form' ? 'hidden lg:block' : 'block'
            }`}
          >
            <div className="bg-white rounded-2xl shadow-md border border-indigo-50 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-base font-bold text-gray-800">Live Preview</span>
                <span className="text-xs text-gray-400">A4 Format</span>
              </div>
              <div className="overflow-auto max-h-[80vh] rounded-xl">
                <Preview data={data} previewRef={previewRef} />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="mt-8 py-6 border-t border-indigo-100 text-center text-xs text-gray-400 space-y-1">
        <p>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-white text-xs mb-2"
            style={{ background: 'linear-gradient(135deg, #4338ca, #6366f1)' }}
          >
            🚀 Built for Digital Heroes
          </a>
        </p>
        <p className="font-medium text-gray-500">Built by Your Name</p>
        <p>your-email@example.com</p>
      </footer>
    </div>
  );
}
