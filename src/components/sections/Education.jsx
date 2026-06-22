import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const FIELDS = [
  { name: 'degree',      label: 'Degree / Program',        placeholder: 'B.Tech / B.Sc / MBA',              span: 2 },
  { name: 'course',      label: 'Course / Specialization', placeholder: 'Computer Science & Engineering',    span: 2 },
  { name: 'institution', label: 'Institution',             placeholder: 'JNTU Hyderabad' },
  { name: 'year',        label: 'Year',                    placeholder: '2020 – 2024' },
  { name: 'cgpa',        label: 'CGPA / Percentage',       placeholder: '8.7 / 10' },
];

export default function Education() {
  const { resume, dispatch } = useResume();

  const update = (id, field, value) => {
    dispatch({
      type: 'SET_EDUCATION',
      payload: resume.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });
  };

  return (
    <div className="space-y-4">
      {resume.education.map((edu) => (
        <div key={edu.id} className="card-inner group relative">
          {resume.education.length > 1 && (
            <button
              onClick={() => dispatch({ type: 'REMOVE_EDUCATION', payload: edu.id })}
              className="absolute top-3 right-3 text-slate-400 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
            >
              <FiTrash2 size={15} />
            </button>
          )}
          <div className="grid grid-cols-2 gap-3">
            {FIELDS.map(({ name, label, placeholder, span }) => (
              <div key={name} className={span === 2 ? 'col-span-2' : ''}>
                <label className="form-label">{label}</label>
                <input
                  className="form-input"
                  placeholder={placeholder}
                  value={edu[name]}
                  onChange={(e) => update(edu.id, name, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
      <button onClick={() => dispatch({ type: 'ADD_EDUCATION' })} className="add-btn">
        <FiPlus size={16} /> Add Education
      </button>
    </div>
  );
}
