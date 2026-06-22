import React from 'react';

const inputClass =
  'w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white transition';

const labelClass = 'block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide';

const sectionTitle = 'text-base font-bold text-indigo-700 mb-3 pb-1 border-b border-indigo-100';

export default function Form({ data, onChange }) {
  // ── Personal ──────────────────────────────────────────────
  const handlePersonal = (e) => {
    onChange({ ...data, personal: { ...data.personal, [e.target.name]: e.target.value } });
  };

  // ── Summary ──────────────────────────────────────────────
  const handleSummary = (e) => {
    onChange({ ...data, summary: e.target.value });
  };

  // ── Skills ────────────────────────────────────────────────
  const handleSkills = (e) => {
    onChange({ ...data, skills: e.target.value });
  };

  // ── Experience ────────────────────────────────────────────
  const handleExp = (index, e) => {
    const updated = data.experience.map((exp, i) =>
      i === index ? { ...exp, [e.target.name]: e.target.value } : exp
    );
    onChange({ ...data, experience: updated });
  };

  const addExp = () =>
    onChange({
      ...data,
      experience: [
        ...data.experience,
        { company: '', role: '', duration: '', description: '' },
      ],
    });

  const removeExp = (index) =>
    onChange({ ...data, experience: data.experience.filter((_, i) => i !== index) });

  // ── Education ─────────────────────────────────────────────
  const handleEdu = (index, e) => {
    const updated = data.education.map((edu, i) =>
      i === index ? { ...edu, [e.target.name]: e.target.value } : edu
    );
    onChange({ ...data, education: updated });
  };

  const addEdu = () =>
    onChange({
      ...data,
      education: [...data.education, { institution: '', degree: '', year: '' }],
    });

  const removeEdu = (index) =>
    onChange({ ...data, education: data.education.filter((_, i) => i !== index) });

  return (
    <div className="space-y-6">
      {/* ── Personal Info ── */}
      <section>
        <h3 className={sectionTitle}>👤 Personal Information</h3>
        <div className="grid grid-cols-1 gap-3">
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              className={inputClass}
              name="name"
              placeholder="Jane Doe"
              value={data.personal.name}
              onChange={handlePersonal}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Email</label>
              <input
                className={inputClass}
                name="email"
                type="email"
                placeholder="jane@example.com"
                value={data.personal.email}
                onChange={handlePersonal}
              />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input
                className={inputClass}
                name="phone"
                placeholder="+1 (555) 000-0000"
                value={data.personal.phone}
                onChange={handlePersonal}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Location</label>
              <input
                className={inputClass}
                name="location"
                placeholder="City, Country"
                value={data.personal.location}
                onChange={handlePersonal}
              />
            </div>
            <div>
              <label className={labelClass}>LinkedIn / Portfolio</label>
              <input
                className={inputClass}
                name="website"
                placeholder="linkedin.com/in/janedoe"
                value={data.personal.website}
                onChange={handlePersonal}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Summary ── */}
      <section>
        <h3 className={sectionTitle}>📝 Professional Summary</h3>
        <textarea
          className={`${inputClass} resize-none`}
          rows={4}
          placeholder="A brief summary of your professional background and career goals…"
          value={data.summary}
          onChange={handleSummary}
        />
      </section>

      {/* ── Experience ── */}
      <section>
        <h3 className={sectionTitle}>💼 Work Experience</h3>
        <div className="space-y-4">
          {data.experience.map((exp, i) => (
            <div key={i} className="bg-indigo-50 rounded-xl p-4 relative">
              <button
                onClick={() => removeExp(i)}
                className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-lg leading-none transition"
                title="Remove"
              >
                ×
              </button>
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div>
                  <label className={labelClass}>Company</label>
                  <input
                    className={inputClass}
                    name="company"
                    placeholder="Acme Corp"
                    value={exp.company}
                    onChange={(e) => handleExp(i, e)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Role / Title</label>
                  <input
                    className={inputClass}
                    name="role"
                    placeholder="Senior Engineer"
                    value={exp.role}
                    onChange={(e) => handleExp(i, e)}
                  />
                </div>
              </div>
              <div className="mb-2">
                <label className={labelClass}>Duration</label>
                <input
                  className={inputClass}
                  name="duration"
                  placeholder="Jan 2021 – Present"
                  value={exp.duration}
                  onChange={(e) => handleExp(i, e)}
                />
              </div>
              <div>
                <label className={labelClass}>Description / Achievements</label>
                <textarea
                  className={`${inputClass} resize-none`}
                  name="description"
                  rows={3}
                  placeholder="• Led migration of legacy systems, reducing costs by 30%…"
                  value={exp.description}
                  onChange={(e) => handleExp(i, e)}
                />
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addExp}
          className="mt-3 w-full py-2 rounded-lg border-2 border-dashed border-indigo-300 text-indigo-600 text-sm font-semibold hover:bg-indigo-50 transition"
        >
          + Add Experience
        </button>
      </section>

      {/* ── Education ── */}
      <section>
        <h3 className={sectionTitle}>🎓 Education</h3>
        <div className="space-y-4">
          {data.education.map((edu, i) => (
            <div key={i} className="bg-indigo-50 rounded-xl p-4 relative">
              <button
                onClick={() => removeEdu(i)}
                className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-lg leading-none transition"
                title="Remove"
              >
                ×
              </button>
              <div className="grid grid-cols-2 gap-3 mb-2">
                <div>
                  <label className={labelClass}>Institution</label>
                  <input
                    className={inputClass}
                    name="institution"
                    placeholder="MIT"
                    value={edu.institution}
                    onChange={(e) => handleEdu(i, e)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Degree</label>
                  <input
                    className={inputClass}
                    name="degree"
                    placeholder="B.Sc Computer Science"
                    value={edu.degree}
                    onChange={(e) => handleEdu(i, e)}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Year / Period</label>
                <input
                  className={inputClass}
                  name="year"
                  placeholder="2017 – 2021"
                  value={edu.year}
                  onChange={(e) => handleEdu(i, e)}
                />
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addEdu}
          className="mt-3 w-full py-2 rounded-lg border-2 border-dashed border-indigo-300 text-indigo-600 text-sm font-semibold hover:bg-indigo-50 transition"
        >
          + Add Education
        </button>
      </section>

      {/* ── Skills ── */}
      <section>
        <h3 className={sectionTitle}>⚡ Skills</h3>
        <textarea
          className={`${inputClass} resize-none`}
          rows={3}
          placeholder="React, Node.js, Python, SQL, Figma, Agile…  (comma separated)"
          value={data.skills}
          onChange={handleSkills}
        />
        <p className="text-xs text-gray-400 mt-1">Separate skills with commas</p>
      </section>
    </div>
  );
}
