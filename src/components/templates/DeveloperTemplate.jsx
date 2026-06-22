import React from 'react';

/* Developer Portfolio Style — Dark header, code-style, project-card focused */
export default function DeveloperTemplate({ resume }) {
  const { personal, summary, education, skills, projects, certifications } = resume;

  return (
    <div className="bg-white min-h-full" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", fontSize: '12px' }}>
      {/* Dark Header */}
      <header className="bg-slate-900 text-white px-8 py-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">{personal.name || 'Your Name'}</h1>
            {summary && (
              <p className="text-slate-300 text-[11px] mt-1 max-w-md leading-relaxed line-clamp-3">{summary}</p>
            )}
          </div>
          <div className="text-right text-[10px] text-slate-400 space-y-0.5">
            {personal.email && <p>{personal.email}</p>}
            {personal.phone && <p>{personal.phone}</p>}
            {personal.location && <p>{personal.location}</p>}
          </div>
        </div>
        {/* Links row */}
        <div className="flex gap-3 mt-3 text-[10px]">
          {personal.github && (
            <span className="px-2.5 py-1 rounded bg-slate-700 text-slate-200 font-mono">⌥ {personal.github}</span>
          )}
          {personal.linkedin && (
            <span className="px-2.5 py-1 rounded bg-slate-700 text-slate-200 font-mono">in {personal.linkedin}</span>
          )}
          {personal.portfolio && (
            <span className="px-2.5 py-1 rounded bg-indigo-600 text-white font-mono">🔗 {personal.portfolio}</span>
          )}
        </div>
      </header>

      <div className="px-8 py-5 space-y-5">
        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="dev-heading">Tech Stack</h2>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {skills.map((s) => (
                <span key={s} className="px-2.5 py-0.5 text-[10px] font-mono rounded bg-slate-100 text-slate-700 border border-slate-200">
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.some((p) => p.title) && (
          <section>
            <h2 className="dev-heading">Projects</h2>
            <div className="grid grid-cols-1 gap-3 mt-2">
              {projects.filter((p) => p.title).map((p) => (
                <div key={p.id} className="border border-slate-200 rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-900 text-[12px]">{p.title}</h3>
                    <div className="flex gap-2 text-[10px]">
                      {p.github && <span className="text-indigo-600">⌥ GitHub</span>}
                      {p.demo && <span className="text-emerald-600">🔗 Demo</span>}
                    </div>
                  </div>
                  {p.tech && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {p.tech.split(',').map((t) => (
                        <span key={t} className="px-1.5 py-0 text-[9px] font-mono bg-indigo-50 text-indigo-600 rounded border border-indigo-100">
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  {p.description && (
                    <p className="text-slate-600 text-[11px] leading-snug mt-1.5 whitespace-pre-line">{p.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-5">
          {/* Education */}
          {education.some((e) => e.institution) && (
            <section>
              <h2 className="dev-heading">Education</h2>
              <div className="space-y-2 mt-2">
                {education.filter((e) => e.institution).map((e) => (
                  <div key={e.id}>
                    <p className="font-semibold text-[12px] text-slate-800">{e.degree}</p>
                    {e.course && <p className="text-slate-600 text-[11px]">{e.course}</p>}
                    <p className="text-indigo-600 text-[11px]">{e.institution}</p>
                    <p className="text-slate-400 text-[10px]">{e.year}{e.cgpa ? ` · ${e.cgpa}` : ''}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications.some((c) => c.name) && (
            <section>
              <h2 className="dev-heading">Certifications</h2>
              <div className="space-y-2 mt-2">
                {certifications.filter((c) => c.name).map((c) => (
                  <div key={c.id}>
                    <p className="font-semibold text-[11px] text-slate-800">{c.name}</p>
                    <p className="text-slate-500 text-[10px]">{c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <style>{`
        .dev-heading {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #4338ca;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .dev-heading::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e0e7ff;
        }
      `}</style>
    </div>
  );
}
