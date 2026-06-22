/**
 * Resume Scoring Engine
 * Calculates Resume Strength and ATS Compatibility scores.
 */

const SKILL_SUGGESTIONS = {
  frontend: ['React', 'Vue', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Redux'],
  backend: ['Node.js', 'Express', 'Python', 'Django', 'REST API', 'GraphQL'],
  devops: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Linux', 'Git'],
  data: ['Python', 'SQL', 'Pandas', 'TensorFlow', 'Machine Learning', 'Power BI'],
  mobile: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo'],
};

const ROLE_KEYWORDS = {
  frontend: ['react', 'vue', 'angular', 'html', 'css', 'javascript', 'frontend', 'ui'],
  backend: ['node', 'express', 'django', 'flask', 'spring', 'backend', 'api', 'server'],
  devops: ['docker', 'kubernetes', 'aws', 'azure', 'gcp', 'devops', 'cloud', 'ci/cd'],
  data: ['python', 'sql', 'data', 'ml', 'tensorflow', 'pytorch', 'analytics'],
  mobile: ['react native', 'flutter', 'swift', 'kotlin', 'mobile', 'android', 'ios'],
};

function detectRole(resume) {
  const allText = [
    resume.summary,
    ...resume.skills,
    ...resume.projects.map((p) => `${p.title} ${p.tech} ${p.description}`),
  ]
    .join(' ')
    .toLowerCase();

  let maxScore = 0;
  let detectedRole = 'frontend';

  for (const [role, keywords] of Object.entries(ROLE_KEYWORDS)) {
    const score = keywords.filter((kw) => allText.includes(kw)).length;
    if (score > maxScore) {
      maxScore = score;
      detectedRole = role;
    }
  }
  return detectedRole;
}

export function calculateScores(resume) {
  const improvements = [];
  let strengthScore = 0;
  let atsScore = 0;

  // ── Personal Info (20 pts strength, 15 pts ATS) ──
  const { personal } = resume;
  const personalFields = ['name', 'email', 'phone', 'location', 'linkedin'];
  const filledPersonal = personalFields.filter((f) => personal[f]?.trim()).length;
  strengthScore += (filledPersonal / personalFields.length) * 20;
  atsScore += (filledPersonal / personalFields.length) * 15;

  if (!personal.name) improvements.push({ type: 'error', text: 'Add your full name.' });
  if (!personal.email) improvements.push({ type: 'error', text: 'Add your email address.' });
  if (!personal.phone) improvements.push({ type: 'warning', text: 'Add a phone number for recruiters.' });
  if (!personal.linkedin) improvements.push({ type: 'tip', text: 'Add LinkedIn URL to boost credibility.' });
  if (!personal.github) improvements.push({ type: 'tip', text: 'GitHub URL showcases your work.' });

  // ── Summary (15 pts strength, 20 pts ATS) ──
  const summaryLen = resume.summary?.trim().length || 0;
  if (summaryLen === 0) {
    improvements.push({ type: 'error', text: 'Write a professional summary to grab attention.' });
  } else if (summaryLen < 100) {
    improvements.push({ type: 'warning', text: 'Summary is too short — aim for 100–200 characters.' });
    strengthScore += 5;
    atsScore += 5;
  } else {
    strengthScore += 15;
    atsScore += 20;
  }

  // ── Education (15 pts) ──
  const hasEdu = resume.education.some((e) => e.degree && e.institution);
  if (hasEdu) {
    strengthScore += 15;
    atsScore += 10;
  } else {
    improvements.push({ type: 'error', text: 'Add at least one education entry.' });
  }

  // ── Skills (20 pts strength, 25 pts ATS) ──
  const skillCount = resume.skills.length;
  if (skillCount === 0) {
    improvements.push({ type: 'error', text: 'Add your technical skills.' });
  } else if (skillCount < 5) {
    improvements.push({ type: 'warning', text: `Add more skills — you have ${skillCount}, aim for 8+.` });
    strengthScore += 8;
    atsScore += 8;
  } else if (skillCount < 8) {
    strengthScore += 14;
    atsScore += 18;
  } else {
    strengthScore += 20;
    atsScore += 25;
  }

  // ── Projects (20 pts strength, 20 pts ATS) ──
  const validProjects = resume.projects.filter((p) => p.title && p.description);
  if (validProjects.length === 0) {
    improvements.push({ type: 'error', text: 'Add at least one project with description.' });
  } else {
    const pts = Math.min(validProjects.length, 3) / 3;
    strengthScore += pts * 20;
    atsScore += pts * 15;

    validProjects.forEach((p) => {
      if (!p.tech) improvements.push({ type: 'tip', text: `Add technologies used for project "${p.title}".` });
      if (p.description.length < 60)
        improvements.push({ type: 'warning', text: `Project "${p.title}" description is too brief.` });
    });
  }

  // ── Certifications (10 pts) ──
  const hasCerts = resume.certifications.some((c) => c.name);
  if (hasCerts) {
    strengthScore += 10;
    atsScore += 10;
  } else {
    improvements.push({ type: 'tip', text: 'Certifications strengthen credibility — add any relevant ones.' });
  }

  // ── GitHub link bonus ──
  if (personal.github) atsScore = Math.min(atsScore + 5, 100);

  const role = detectRole(resume);
  const existingSkillsLower = resume.skills.map((s) => s.toLowerCase());
  const suggestedSkills = (SKILL_SUGGESTIONS[role] || []).filter(
    (s) => !existingSkillsLower.includes(s.toLowerCase())
  );

  return {
    strengthScore: Math.round(Math.min(strengthScore, 100)),
    atsScore: Math.round(Math.min(atsScore, 100)),
    improvements: improvements.slice(0, 8),
    suggestedSkills: suggestedSkills.slice(0, 6),
    detectedRole: role,
  };
}

export function getScoreColor(score) {
  if (score >= 80) return { text: 'text-emerald-500', bg: 'bg-emerald-500', label: 'Excellent' };
  if (score >= 60) return { text: 'text-amber-500', bg: 'bg-amber-500', label: 'Good' };
  if (score >= 40) return { text: 'text-orange-500', bg: 'bg-orange-500', label: 'Fair' };
  return { text: 'text-red-500', bg: 'bg-red-500', label: 'Needs Work' };
}
