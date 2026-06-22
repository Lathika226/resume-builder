import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { FiPlus, FiTrash2, FiGithub, FiExternalLink } from 'react-icons/fi';

export default function Projects() {
  const { resume, dispatch } = useResume();

  const update = (id, field, value) => {
    dispatch({
      type: 'SET_PROJECTS',
      payload: resume.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    });
  };

  return (
    <div className="space-y-4">
      {resume.projects.map((proj) => (
        <div key={proj.id} className="card-inner group relative">
          {resume.projects.length > 1 && (
            <button
              onClick={() => dispatch({ type: 'REMOVE_PROJECT', payload: proj.id })}
              className="absolute top-3 right-3 text-slate-400 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
            >
              <FiTrash2 size={15} />
            </button>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="form-label">Project Title</label>
              <input className="form-input" placeholder="AI Resume Builder" value={proj.title}
                onChange={(e) => update(proj.id, 'title', e.target.value)} />
            </div>
            <div className="col-span-2">
              <label className="form-label">Technologies Used</label>
              <input className="form-input" placeholder="React, Node.js, MongoDB, Tailwind CSS" value={proj.tech}
                onChange={(e) => update(proj.id, 'tech', e.target.value)} />
            </div>
            <div className="col-span-2">
              <label className="form-label">Description</label>
              <textarea className="form-input resize-none" rows={3}
                placeholder="Built a full-stack application that… • Implemented… • Reduced…"
                value={proj.description}
                onChange={(e) => update(proj.id, 'description', e.target.value)} />
            </div>
            <div>
              <label className="form-label flex items-center gap-1"><FiGithub size={12} />GitHub Link</label>
              <input className="form-input" placeholder="github.com/user/project" value={proj.github}
                onChange={(e) => update(proj.id, 'github', e.target.value)} />
            </div>
            <div>
              <label className="form-label flex items-center gap-1"><FiExternalLink size={12} />Live Demo</label>
              <input className="form-input" placeholder="project.vercel.app" value={proj.demo}
                onChange={(e) => update(proj.id, 'demo', e.target.value)} />
            </div>
          </div>
        </div>
      ))}
      <button onClick={() => dispatch({ type: 'ADD_PROJECT' })} className="add-btn">
        <FiPlus size={16} /> Add Project
      </button>
    </div>
  );
}
