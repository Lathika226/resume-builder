import React from 'react';

/* Modern Professional — Two-column, indigo sidebar */
export default function ModernTemplate({ resume }) {
  const { personal, summary, education, skills, projects, certifications } = resume;

  return (
    <div className="flex min-h-full text-[13px] font-sans bg-white" style={{ fontFamily: 'Georgia, serif' }}>
      {/* Sidebar */}
      <aside className="w-[36%] bg-indigo-700 text-white p-6 flex flex-col gap-5 min-h-full">
        {/* Name */}
        <div>
          <h1 className="text-xl font-bold leading-tight break-words">{personal.name || 'Your Name'}</h1>
          {personal.location && <p className="text-indigo-200 text-xs mt-1">📍 {personal.location}</p>}
        </div>

        {/* Contact */}
        <section>
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 mb-2 border-b border-indigo-500 pb-1">Contact</h2>
          <div className="space-y-1 text-xs text-indigo-100 break-all">
            {personal.email && <p>✉ {personal.email}</p>}
            {personal.phone && <p>📞 {personal.phone}</p>}
            {personal.linkedin && <p>in {personal.linkedin}</p>}
            {personal.github && <p>⌥ {personal.github}</p>}
            {personal.portfolio && <p>🔗 {personal.portfolio}</p>}
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 mb-2 border-b border-indigo-500 pb-1">Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-indigo-600 text-white">{s}</span>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {certifications.some((c) => c.name) && (
          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 mb-2 border-b border-indigo-500 pb-1">Certifications</h2>
            <div className="space-y-2">
              {certifications.filter((c) => c.name).map((c) => (
                <div key={c.id}>
                  <p className="text-xs font-semibold">{c.name}</p>
                  <p className="text-[10px] text-indigo-200">{c.issuer}{c.date ? ` · ${c.date}` : ''}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 flex flex-col gap-5">
        {/* Summary */}
        {summary && (
          <section>
            <h2 className="section-heading-modern">Professional Summary</h2>
            <p className="text-slate-600 leading-relaxed text-[12px]">{summary}</p>
          </section>
        )}

        {/* Experience / Projects */}
        {projects.some((p) => p.title) && (
          <section>
            <h2 className="section-heading-modern">Projects</h2>
            <div className="space-y-3">
              {projects.filter((p) => p.title).map((p) => (
                <div key={p.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-slate-800 text-[12px]">{p.title}</h3>
                    <span className="text-[10px] text-indigo-600 whitespace-nowrap ml-2">
                      {p.github && `⌥ ${p.github}`}
                    </span>
                  </div>
                  {p.tech && <p className="text-[10px] text-indigo-500 font-semibold mb-0.5">{p.tech}</p>}
                  {p.description && <p className="text-slate-600 text-[11px] leading-snug whitespace-pre-line">{p.description}</p>}
                  {p.demo && <p className="text-[10px] text-slate-400 mt-0.5">Demo: {p.demo}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.some((e) => e.institution) && (
          <section>
            <h2 className="section-heading-modern">Education</h2>
            <div className="space-y-2">
              {education.filter((e) => e.institution).map((e) => (
                <div key={e.id} className="flex justify-between items-baseline">
                  <div>
                    <p className="font-bold text-slate-800 text-[12px]">{e.degree}</p>
                    {e.course && <p className="text-slate-600 text-[11px]">{e.course}</p>}
                    <p className="text-indigo-600 text-[11px]">{e.institution}</p>
                    {e.cgpa && <p className="text-slate-500 text-[10px]">CGPA: {e.cgpa}</p>}
                  </div>
                  <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">{e.year}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <style>{`
        .section-heading-modern {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #4338ca;
          border-bottom: 2px solid #e0e7ff;
          padding-bottom: 4px;
          margin-bottom: 10px;
        }
      `}</style>
    </div>
  );
}
