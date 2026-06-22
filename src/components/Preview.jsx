import React from 'react';

/* ─── Helpers ────────────────────────────────────────────── */
const Divider = () => <hr className="border-t border-gray-200 my-3" />;

const SectionHeading = ({ children }) => (
  <h2
    style={{ color: '#4338ca' }}
    className="text-sm font-bold uppercase tracking-widest mb-2 pb-1 border-b-2"
  >
    {children}
  </h2>
);

/* ─── Preview ────────────────────────────────────────────── */
export default function Preview({ data, previewRef }) {
  const { personal, summary, experience, education, skills } = data;

  const skillList = skills
    ? skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  const hasSomeData =
    personal.name ||
    summary ||
    experience.some((e) => e.company) ||
    education.some((e) => e.institution) ||
    skillList.length > 0;

  if (!hasSomeData) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-300 select-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 mb-4 opacity-30"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <p className="text-sm font-medium">Fill in the form to see your resume</p>
      </div>
    );
  }

  return (
    <div
      id="resume-preview"
      ref={previewRef}
      className="bg-white shadow-xl rounded-xl overflow-hidden"
      style={{ fontFamily: "'Georgia', serif", minHeight: '842px' }}
    >
      {/* ── Header ── */}
      <div
        style={{ background: 'linear-gradient(135deg, #4338ca 0%, #6366f1 100%)' }}
        className="px-8 py-7 text-white"
      >
        <h1 className="text-3xl font-extrabold tracking-tight leading-tight">
          {personal.name || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-indigo-100 text-xs">
          {personal.email && (
            <span className="flex items-center gap-1">
              <span>✉</span> {personal.email}
            </span>
          )}
          {personal.phone && (
            <span className="flex items-center gap-1">
              <span>📞</span> {personal.phone}
            </span>
          )}
          {personal.location && (
            <span className="flex items-center gap-1">
              <span>📍</span> {personal.location}
            </span>
          )}
          {personal.website && (
            <span className="flex items-center gap-1">
              <span>🔗</span> {personal.website}
            </span>
          )}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="px-8 py-6 space-y-5 text-gray-800">
        {/* Summary */}
        {summary && (
          <section>
            <SectionHeading>Professional Summary</SectionHeading>
            <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.some((e) => e.company || e.role) && (
          <section>
            <SectionHeading>Work Experience</SectionHeading>
            <div className="space-y-4">
              {experience.map((exp, i) => (
                (exp.company || exp.role) && (
                  <div key={i}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-bold text-gray-900">{exp.role}</p>
                        <p className="text-sm font-semibold text-indigo-600">{exp.company}</p>
                      </div>
                      {exp.duration && (
                        <span className="text-xs text-gray-500 whitespace-nowrap ml-4 mt-0.5">
                          {exp.duration}
                        </span>
                      )}
                    </div>
                    {exp.description && (
                      <div className="mt-1 text-xs text-gray-600 leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </div>
                    )}
                    {i < experience.length - 1 && <Divider />}
                  </div>
                )
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.some((e) => e.institution || e.degree) && (
          <section>
            <SectionHeading>Education</SectionHeading>
            <div className="space-y-3">
              {education.map((edu, i) => (
                (edu.institution || edu.degree) && (
                  <div key={i} className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-bold text-gray-900">{edu.degree}</p>
                      <p className="text-sm text-indigo-600">{edu.institution}</p>
                    </div>
                    {edu.year && (
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-4 mt-0.5">
                        {edu.year}
                      </span>
                    )}
                  </div>
                )
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skillList.length > 0 && (
          <section>
            <SectionHeading>Skills</SectionHeading>
            <div className="flex flex-wrap gap-2">
              {skillList.map((skill, i) => (
                <span
                  key={i}
                  style={{ background: '#eef2ff', color: '#4338ca' }}
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
