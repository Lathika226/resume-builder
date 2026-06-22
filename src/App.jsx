import React, { useState, useMemo } from 'react';
import { ResumeProvider, useResume } from './context/ResumeContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import { calculateScores } from './utils/scoreEngine';

// Layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Sections
import PersonalInfo from './components/sections/PersonalInfo';
import Summary from './components/sections/Summary';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Certifications from './components/sections/Certifications';

// Templates
import ModernTemplate from './components/templates/ModernTemplate';
import ATSTemplate from './components/templates/ATSTemplate';
import DeveloperTemplate from './components/templates/DeveloperTemplate';

// Panels
import TemplateSelector from './components/panels/TemplateSelector';
import ScorePanel from './components/panels/ScorePanel';

// Icons
import {
  FiUser, FiFileText, FiBook, FiZap, FiCode, FiAward,
  FiLayout, FiBarChart2, FiChevronDown, FiChevronUp
} from 'react-icons/fi';

const SECTIONS = [
  { id: 'personal',       label: 'Personal Info',    icon: FiUser,      component: PersonalInfo },
  { id: 'summary',        label: 'Summary',          icon: FiFileText,  component: Summary },
  { id: 'education',      label: 'Education',        icon: FiBook,      component: Education },
  { id: 'skills',         label: 'Skills',           icon: FiZap,       component: Skills },
  { id: 'projects',       label: 'Projects',         icon: FiCode,      component: Projects },
  { id: 'certifications', label: 'Certifications',   icon: FiAward,     component: Certifications },
];

const TEMPLATE_MAP = {
  modern:    ModernTemplate,
  ats:       ATSTemplate,
  developer: DeveloperTemplate,
};

/* ── Inner app: has access to context ─────────────────────── */
function AppInner({ darkMode, onToggleDark }) {
  const { resume } = useResume();
  const [activeTemplate, setActiveTemplate] = useLocalStorage('resume_template', 'modern');
  const [expandedSection, setExpandedSection] = useState('personal');
  const [showScore, setShowScore] = useState(true);
  const [activeTab, setActiveTab] = useState('form'); // mobile

  const scores = useMemo(() => calculateScores(resume), [resume]);
  const TemplateComponent = TEMPLATE_MAP[activeTemplate] || ModernTemplate;

  const toggleSection = (id) =>
    setExpandedSection((prev) => (prev === id ? null : id));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col transition-colors duration-300">
      <Header darkMode={darkMode} onToggleDark={onToggleDark} />

      {/* Mobile tab switcher */}
      <div className="lg:hidden flex sticky top-14 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        {['form', 'preview'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-sm font-semibold capitalize transition-all ${
              activeTab === tab
                ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:text-indigo-400'
                : 'text-slate-500 dark:text-slate-400 hover:text-indigo-400'
            }`}
          >
            {tab === 'form' ? '✏️ Edit Resume' : '👁️ Live Preview'}
          </button>
        ))}
      </div>

      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-3 sm:px-4 xl:px-6 py-5">
        <div className="flex gap-4 items-start h-full">

          {/* ── LEFT PANEL: Form ───────────────────────────── */}
          <div className={`w-full lg:w-[420px] xl:w-[460px] shrink-0 space-y-3 ${activeTab === 'preview' ? 'hidden lg:block' : 'block'}`}>

            {/* Template selector card */}
            <div className="card">
              <div className="flex items-center gap-2 mb-3">
                <FiLayout className="text-indigo-500" size={15} />
                <h2 className="card-title">Resume Template</h2>
              </div>
              <TemplateSelector activeTemplate={activeTemplate} onSelect={setActiveTemplate} />
            </div>

            {/* Score panel card */}
            <div className="card">
              <button
                className="flex items-center justify-between w-full"
                onClick={() => setShowScore((v) => !v)}
              >
                <div className="flex items-center gap-2">
                  <FiBarChart2 className="text-indigo-500" size={15} />
                  <h2 className="card-title">Resume Score</h2>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full text-white ${
                    scores.strengthScore >= 80 ? 'bg-emerald-500' : scores.strengthScore >= 60 ? 'bg-amber-500' : 'bg-red-500'
                  }`}>{scores.strengthScore}</span>
                </div>
                {showScore ? <FiChevronUp size={14} className="text-slate-400" /> : <FiChevronDown size={14} className="text-slate-400" />}
              </button>
              {showScore && (
                <div className="mt-3">
                  <ScorePanel scores={scores} />
                </div>
              )}
            </div>

            {/* Section accordion */}
            {SECTIONS.map(({ id, label, icon: Icon, component: SectionComponent }) => (
              <div key={id} className="card overflow-hidden">
                <button
                  onClick={() => toggleSection(id)}
                  className="flex items-center justify-between w-full"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="text-indigo-500" size={15} />
                    <h2 className="card-title">{label}</h2>
                  </div>
                  {expandedSection === id
                    ? <FiChevronUp size={14} className="text-slate-400" />
                    : <FiChevronDown size={14} className="text-slate-400" />}
                </button>
                {expandedSection === id && (
                  <div className="mt-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                    <SectionComponent />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* ── RIGHT PANEL: Preview ───────────────────────── */}
          <div className={`flex-1 min-w-0 ${activeTab === 'form' ? 'hidden lg:block' : 'block'}`}>
            <div className="sticky top-[calc(3.5rem+1px)] lg:top-20">
              {/* Preview header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Live Preview</span>
                  <span className="text-[10px] bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 px-2 py-0.5 rounded-full font-semibold">
                    {activeTemplate === 'modern' ? 'Modern Pro' : activeTemplate === 'ats' ? 'ATS Friendly' : 'Dev Portfolio'}
                  </span>
                </div>
                <span className="text-xs text-slate-400">A4 · 210×297mm</span>
              </div>

              {/* A4 Preview */}
              <div
                className="relative shadow-2xl dark:shadow-slate-900 rounded-lg overflow-hidden"
                style={{ maxHeight: 'calc(100vh - 130px)', overflowY: 'auto' }}
              >
                {/* Watermark strip */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 z-10" />
                <div
                  id="resume-preview-area"
                  style={{ width: '100%', minHeight: '842px', background: '#fff' }}
                >
                  <TemplateComponent resume={resume} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

/* ── Root App with theme management ───────────────────────── */
export default function App() {
  const [darkMode, setDarkMode] = useLocalStorage('resume_dark_mode', false);

  const handleToggleDark = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  };

  // Apply on mount
  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, []); // eslint-disable-line

  return (
    <ResumeProvider>
      <AppInner darkMode={darkMode} onToggleDark={handleToggleDark} />
    </ResumeProvider>
  );
}
