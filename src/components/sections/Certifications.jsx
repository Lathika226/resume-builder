import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

export default function Certifications() {
  const { resume, dispatch } = useResume();

  const update = (id, field, value) => {
    dispatch({
      type: 'SET_CERTIFICATIONS',
      payload: resume.certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    });
  };

  return (
    <div className="space-y-4">
      {resume.certifications.map((cert) => (
        <div key={cert.id} className="card-inner group relative">
          {resume.certifications.length > 1 && (
            <button
              onClick={() => dispatch({ type: 'REMOVE_CERTIFICATION', payload: cert.id })}
              className="absolute top-3 right-3 text-slate-400 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
            >
              <FiTrash2 size={15} />
            </button>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="form-label">Certification Name</label>
              <input className="form-input" placeholder="AWS Certified Solutions Architect"
                value={cert.name} onChange={(e) => update(cert.id, 'name', e.target.value)} />
            </div>
            <div>
              <label className="form-label">Issuing Organization</label>
              <input className="form-input" placeholder="Amazon Web Services"
                value={cert.issuer} onChange={(e) => update(cert.id, 'issuer', e.target.value)} />
            </div>
            <div>
              <label className="form-label">Date</label>
              <input className="form-input" placeholder="Mar 2024"
                value={cert.date} onChange={(e) => update(cert.id, 'date', e.target.value)} />
            </div>
            <div className="col-span-2">
              <label className="form-label">Credential URL (optional)</label>
              <input className="form-input" placeholder="https://credly.com/badges/..."
                value={cert.url} onChange={(e) => update(cert.id, 'url', e.target.value)} />
            </div>
          </div>
        </div>
      ))}
      <button onClick={() => dispatch({ type: 'ADD_CERTIFICATION' })} className="add-btn">
        <FiPlus size={16} /> Add Certification
      </button>
    </div>
  );
}
