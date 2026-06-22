# 🚀 AI Resume Builder

> **Build professional, ATS-optimized resumes in minutes — free, no sign-up.**

Built by **Lathika Baddam** · [lathikabaddam@gmail.com](mailto:lathikabaddam@gmail.com)  
Powered by [Digital Heroes](https://digitalheroesco.com) 🦸

---

## ✨ Features

| Feature | Details |
|---|---|
| 📝 **6 Resume Sections** | Personal, Summary, Education, Skills, Projects, Certifications |
| 🎨 **3 Resume Templates** | Modern Professional, ATS Friendly, Developer Portfolio |
| ⚡ **Live Preview** | Instant updates as you type |
| 📊 **Resume Score** | Resume Strength + ATS Score with improvement tips |
| 💡 **Skill Recommendations** | Auto-suggests relevant skills based on detected role |
| 📄 **PDF Export** | One-click A4 PDF download |
| 🌙 **Dark / Light Mode** | Persisted across sessions |
| 💾 **Auto-save** | All data saved to localStorage automatically |
| 📱 **Fully Responsive** | Works on mobile, tablet, and desktop |

---

## 🗂 Project Structure

```
src/
├── context/
│   └── ResumeContext.jsx       # Global state (useContext + useReducer)
├── hooks/
│   └── useLocalStorage.js      # Persistent localStorage hook
├── components/
│   ├── layout/
│   │   ├── Header.jsx          # Navigation bar
│   │   └── Footer.jsx          # Digital Heroes footer
│   ├── sections/               # Form input panels
│   │   ├── PersonalInfo.jsx
│   │   ├── Summary.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   └── Certifications.jsx
│   ├── templates/              # Resume renderers
│   │   ├── ModernTemplate.jsx
│   │   ├── ATSTemplate.jsx
│   │   └── DeveloperTemplate.jsx
│   └── panels/
│       ├── ScorePanel.jsx
│       └── TemplateSelector.jsx
├── utils/
│   ├── scoreEngine.js          # ATS + strength scoring
│   └── pdfExport.js            # html2canvas + jsPDF
├── App.jsx
└── index.css                   # Tailwind + design system
```

---

## 🛠 Tech Stack

- **React 19** — Functional components + hooks
- **Tailwind CSS 3** — Utility-first styling with dark mode
- **jsPDF + html2canvas** — PDF generation
- **react-icons** — Icon library
- **LocalStorage** — Client-side persistence, zero backend

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/yourusername/ai-resume-builder.git
cd ai-resume-builder

# Install dependencies
npm install

# Start dev server
npm start

# Open in browser
# http://localhost:3000
```

---

## ☁️ Deploy to Vercel

### Option 1: Vercel CLI

```bash
npm install -g vercel
npm run build
vercel --prod
```

### Option 2: Vercel Dashboard (Recommended)

1. Push code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Set **Build Command**: `npm run build`
5. Set **Output Directory**: `build`
6. Click **Deploy** ✅

The `vercel.json` in the root handles SPA routing automatically.

---

## 📸 Resume Templates

| Template | Style | Best For |
|---|---|---|
| **Modern Professional** | Two-column, indigo sidebar | General applications |
| **ATS Friendly** | Single-column, clean text | Corporate, large companies |
| **Developer Portfolio** | Dark header, project cards | Tech roles, startups |

---

## 🏆 Built for Digital Heroes

[![Digital Heroes](https://img.shields.io/badge/Built%20for-Digital%20Heroes-6366f1?style=for-the-badge)](https://digitalheroesco.com)

This project was built as part of the Digital Heroes internship challenge.

---

## 📝 License

MIT © Lathika Baddam
