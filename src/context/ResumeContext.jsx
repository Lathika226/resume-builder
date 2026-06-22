import React, { createContext, useContext, useReducer, useEffect } from 'react';

const STORAGE_KEY = 'ai_resume_builder_data';

export const defaultResume = {
  personal: {
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    portfolio: '',
    location: '',
  },
  summary: '',
  education: [{ id: 1, degree: '', course: '', institution: '', year: '', cgpa: '' }],
  skills: [],
  projects: [{ id: 1, title: '', tech: '', description: '', github: '', demo: '' }],
  certifications: [{ id: 1, name: '', issuer: '', date: '', url: '' }],
};

function resumeReducer(state, action) {
  switch (action.type) {
    case 'SET_PERSONAL':
      return { ...state, personal: { ...state.personal, ...action.payload } };
    case 'SET_SUMMARY':
      return { ...state, summary: action.payload };
    case 'SET_EDUCATION':
      return { ...state, education: action.payload };
    case 'ADD_EDUCATION':
      return {
        ...state,
        education: [...state.education, { id: Date.now(), degree: '', course: '', institution: '', year: '', cgpa: '' }],
      };
    case 'REMOVE_EDUCATION':
      return { ...state, education: state.education.filter((e) => e.id !== action.payload) };
    case 'SET_SKILLS':
      return { ...state, skills: action.payload };
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload };
    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [...state.projects, { id: Date.now(), title: '', tech: '', description: '', github: '', demo: '' }],
      };
    case 'REMOVE_PROJECT':
      return { ...state, projects: state.projects.filter((p) => p.id !== action.payload) };
    case 'SET_CERTIFICATIONS':
      return { ...state, certifications: action.payload };
    case 'ADD_CERTIFICATION':
      return {
        ...state,
        certifications: [...state.certifications, { id: Date.now(), name: '', issuer: '', date: '', url: '' }],
      };
    case 'REMOVE_CERTIFICATION':
      return { ...state, certifications: state.certifications.filter((c) => c.id !== action.payload) };
    case 'LOAD_FROM_STORAGE':
      return action.payload;
    case 'RESET':
      return defaultResume;
    default:
      return state;
  }
}

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const stored = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  const [resume, dispatch] = useReducer(resumeReducer, stored || defaultResume);

  // Auto-save on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [resume]);

  return (
    <ResumeContext.Provider value={{ resume, dispatch }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used inside ResumeProvider');
  return ctx;
}
