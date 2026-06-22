import React from 'react';
import { useResume } from '../../context/ResumeContext';
import {
  FiUser, FiMail, FiPhone, FiLinkedin, FiGithub, FiGlobe, FiMapPin
} from 'react-icons/fi';

const fields = [
  { name: 'name',      label: 'Full Name',      icon: FiUser,     type: 'text',  placeholder: 'Lathika Baddam' },
  { name: 'email',     label: 'Email',           icon: FiMail,     type: 'email', placeholder: 'lathikabaddam@gmail.com' },
  { name: 'phone',     label: 'Phone',           icon: FiPhone,    type: 'tel',   placeholder: '+91 98765 43210' },
  { name: 'linkedin',  label: 'LinkedIn URL',    icon: FiLinkedin, type: 'url',   placeholder: 'linkedin.com/in/lathika' },
  { name: 'github',    label: 'GitHub URL',      icon: FiGithub,   type: 'url',   placeholder: 'github.com/lathika' },
  { name: 'portfolio', label: 'Portfolio URL',   icon: FiGlobe,    type: 'url',   placeholder: 'lathika.dev' },
  { name: 'location',  label: 'Location',        icon: FiMapPin,   type: 'text',  placeholder: 'Hyderabad, India' },
];

export default function PersonalInfo() {
  const { resume, dispatch } = useResume();

  const handleChange = (e) => {
    dispatch({ type: 'SET_PERSONAL', payload: { [e.target.name]: e.target.value } });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {fields.map(({ name, label, icon: Icon, type, placeholder }) => (
        <div key={name} className={name === 'name' ? 'sm:col-span-2' : ''}>
          <label className="form-label">{label}</label>
          <div className="relative">
            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 w-4 h-4" />
            <input
              type={type}
              name={name}
              value={resume.personal[name]}
              onChange={handleChange}
              placeholder={placeholder}
              className="form-input pl-10"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
