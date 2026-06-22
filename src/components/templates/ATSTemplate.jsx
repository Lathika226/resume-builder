import React from 'react';

/* ATS Friendly — Single column, clean text hierarchy, maximum parser compatibility */
export default function ATSTemplate({ resume }) {
  const { personal, summary, education, skills, projects, certifications } = resume;

  return (
    <div className="bg-white p-8 text-slate-900 min-h-full" style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '12px', lineHeight: 1.5 }}>
      {/* Header */}
      <div className="text-center border-b-2 border-slate-800 pb-3 mb-4">
        <h1 className="text-2xl font-bold tracking-wide uppercase">{personal.name || 'YOUR NAME'}</h1>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-0.5 mt-1.5 text-[11px] text-slate-600">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>| {personal.phone}</span>}
          {personal.location && <span>| {personal.location}</span>}
          {personal.linkedin && <span>| {personal.linkedin}</span>}
          {personal.github && <span>| {personal.github}</span>}
          {personal.portfolio && <span>| {personal.portfolio}</span>}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <section className="mb-4">
          <h2 className="ats-heading">PROFESSIONAL SUMMARY</h2>
          <p className="text-[12px] text-slate-800 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-4">
          <h2 className="ats-heading">TECHNICAL SKILLS</h2>
          <p className="text-[12px]">{skills.join(' • ')}</p>
        </section>
      )}

      {/* Projects */}
      {projects.some((p) => p.title) && (
        <section className="mb-4">
          <h2 className="ats-heading">PROJECTS</h2>
          <div className="space-y-3">
            {projects.filter((p) => p.title).map((p) => (
              <div key={p.id}>
                <div className="flex justify-between">
                  <span className="font-bold text-[12px]">{p.title}</span>
                  {p.github && <span className="text-[11px] text-slate-600">{p.github}</span>}
                </div>
                {p.tech && <p className="text-[11px] text-slate-600 italic">Technologies: {p.tech}</p>}
                {p.description && (
                  <div className="mt-0.5 text-[11px] text-slate-700 leading-snug whitespace-pre-line">{p.description}</div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.some((e) => e.institution) && (
        <section className="mb-4">
          <h2 className="ats-heading">EDUCATION</h2>
          <div className="space-y-2">
            {education.filter((e) => e.institution).map((e) => (
              <div key={e.id} className="flex justify-between">
                <div>
                  <p className="font-bold text-[12px]">{e.degree}{e.course ? ` — ${e.course}` : ''}</p>
                  <p className="text-[11px]">{e.institution}{e.cgpa ? ` | CGPA: ${e.cgpa}` : ''}</p>
                </div>
                <span className="text-[11px] text-slate-600">{e.year}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.some((c) => c.name) && (
        <section className="mb-4">
          <h2 className="ats-heading">CERTIFICATIONS</h2>
          <div className="space-y-1">
            {certifications.filter((c) => c.name).map((c) => (
              <p key={c.id} className="text-[12px]">
                <span className="font-semibold">{c.name}</span>
                {c.issuer ? ` — ${c.issuer}` : ''}
                {c.date ? ` (${c.date})` : ''}
              </p>
            ))}
          </div>
        </section>
      )}

      <style>{`
        .ats-heading {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          border-bottom: 1px solid #1e293b;
          padding-bottom: 2px;
          margin-bottom: 6px;
          color: #1e293b;
        }
      `}</style>
    </div>
  );
}
