// ============================================================
// app.js — Navigation, Dashboard, Particles, Settings & more
// ============================================================

// ---- Globals ----
let currentSection = 'dashboard';
let particlesEnabled = true;
let animEnabled = true;

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  applySettings();
  initParticles();
  buildDashboard();
  updatePreview();
  loadVersionsUI();
  setGreeting();

  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      navigate(item.dataset.section);
      document.getElementById('sidebar').classList.remove('open');
    });
  });
});

function navigate(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const sec = document.getElementById(id);
  if (sec) sec.classList.add('active');
  const navItem = document.querySelector(`.nav-item[data-section="${id}"]`);
  if (navItem) navItem.classList.add('active');
  const titles = {
    dashboard:'Dashboard', resume:'Resume Builder', ats:'ATS Checker',
    enhancer:'AI Enhancer', portfolio:'Portfolio Builder', linkedin:'LinkedIn Optimizer',
    career:'Career Engine', roadmap:'Career Roadmap', interview:'Interview Prep',
    brand:'Brand Score', heatmap:'Resume Heatmap', versions:'Version Manager', settings:'Settings'
  };
  document.getElementById('pageTitle').textContent = titles[id] || id;
  currentSection = id;
  if (id === 'dashboard') buildDashboard();
}

// ---- Greeting ----
function setGreeting() {
  const h = new Date().getHours();
  const g = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';
  const r = Storage.getResume();
  const name = r.name ? r.name.split(' ')[0] : 'there';
  document.getElementById('greetingText').textContent = `${g}, ${name} 👋`;
}

// ---- Dashboard ----
function buildDashboard() {
  const r = Storage.getResume();
  const skills   = (r.skills || []).length;
  const projects = (r.projects || []).length;
  const certs    = (r.certs || []).length;
  const achieve  = (r.achievements || []).length;
  const interns  = (r.internships || []).length;

  const fields = [r.name, r.email, r.phone, r.location, r.degree, r.college];
  const filled = fields.filter(Boolean).length;
  const completion = Math.round((filled / fields.length) * 100);

  const atsScore = calcATSScore(r);
  const brandScore = calcBrandValue(r);
  const interviewReady = Math.min(100, skills * 5 + projects * 8 + certs * 6);
  const versions = Storage.getVersions().length;

  const stats = [
    { icon:'📄', value: versions,       label:'Resumes Saved',      pct: Math.min(versions*20,100) },
    { icon:'🎯', value: atsScore + '%', label:'ATS Score',          pct: atsScore },
    { icon:'🌐', value: completion+'%', label:'Profile Completion',  pct: completion },
    { icon:'💡', value: skills,         label:'Skills Added',        pct: Math.min(skills*8,100) },
    { icon:'🏆', value: brandScore+'%', label:'Brand Score',         pct: brandScore },
    { icon:'🎤', value: Math.min(interviewReady,100)+'%', label:'Interview Readiness', pct: Math.min(interviewReady,100) }
  ];

  const grid = document.getElementById('dashboardStats');
  grid.innerHTML = stats.map(s => `
    <div class="stat-card">
      <div class="stat-icon">${s.icon}</div>
      <div class="stat-value">${s.value}</div>
      <div class="stat-label">${s.label}</div>
      <div class="stat-bar"><div class="stat-bar-fill" style="width:${s.pct}%"></div></div>
    </div>
  `).join('');
}

// ---- ATS Score helper (used by dashboard & ats.js) ----
function calcATSScore(r) {
  if (!r) return 0;
  let score = 0;
  if (r.name)     score += 10;
  if (r.email)    score += 5;
  if (r.phone)    score += 5;
  if (r.location) score += 5;
  if (r.degree)   score += 8;
  if (r.college)  score += 5;
  if (r.cgpa)     score += 4;
  const skills = (r.skills || []).length;
  score += Math.min(skills * 3, 20);
  const projects = (r.projects || []).length;
  score += Math.min(projects * 4, 16);
  const certs = (r.certs || []).length;
  score += Math.min(certs * 3, 12);
  const achieve = (r.achievements || []).length;
  score += Math.min(achieve * 2, 8);
  const interns = (r.internships || []).length;
  score += Math.min(interns * 3, 9);
  return Math.min(score, 100);
}

function calcBrandValue(r) {
  if (!r) return 0;
  const resume = calcATSScore(r);
  const skills = Math.min((r.skills || []).length * 6, 30);
  const certs  = Math.min((r.certs || []).length * 8, 30);
  return Math.min(Math.round((resume + skills + certs) / 2.6), 100);
}

// ---- Toast ----
function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ============================================================
// AI ACHIEVEMENT ENHANCER
// ============================================================
const ENHANCE_TEMPLATES = [
  (s) => `Developed and implemented ${s.toLowerCase()}, achieving measurable improvements in performance, efficiency, and user satisfaction.`,
  (s) => `Successfully delivered ${s.toLowerCase()}, leveraging modern best practices to ensure scalability and maintainability.`,
  (s) => `Led the end-to-end design and execution of ${s.toLowerCase()}, resulting in enhanced functionality and positive stakeholder feedback.`,
  (s) => `Engineered a robust solution involving ${s.toLowerCase()}, reducing manual effort and improving overall system reliability.`,
  (s) => `Conceptualized, built, and deployed ${s.toLowerCase()}, demonstrating strong problem-solving skills and technical proficiency.`,
];

const KEYWORD_MAP = {
  'website':  'responsive web application',
  'app':      'full-stack mobile/web application',
  'database': 'optimized relational database system',
  'internship':'professional industry internship',
  'code':     'high-quality, well-documented codebase',
  'team':     'cross-functional engineering team',
  'project':  'end-to-end software project',
};

function enhanceStatement() {
  const raw = document.getElementById('enhancerInput').value.trim();
  if (!raw) { showToast('Please enter a statement to enhance.', 'error'); return; }

  let upgraded = raw;
  Object.keys(KEYWORD_MAP).forEach(k => {
    const re = new RegExp(k, 'gi');
    if (re.test(upgraded)) upgraded = upgraded.replace(re, KEYWORD_MAP[k]);
  });

  const results = ENHANCE_TEMPLATES.map((fn, i) => ({
    label: ['Impact-Focused', 'Achievement-Oriented', 'Leadership Tone', 'Technical Depth', 'Professional'][i],
    text: fn(upgraded)
  }));

  const out = document.getElementById('enhancerOutput');
  const res = document.getElementById('enhancedResults');
  out.style.display = 'block';
  res.innerHTML = results.map(r => `
    <div class="enhanced-option">
      <strong style="color:var(--accent);font-size:0.78rem;text-transform:uppercase;letter-spacing:0.06em">${r.label}</strong>
      <p>${r.text}</p>
      <button class="copy-btn" onclick="copyText(\`${r.text}\`)">📋 Copy</button>
    </div>
  `).join('');
}

function setExample(text) {
  document.getElementById('enhancerInput').value = text;
  document.getElementById('enhancerOutput').style.display = 'none';
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard! ✅', 'success'));
}

// ============================================================
// LINKEDIN OPTIMIZER
// ============================================================
function generateLinkedIn() {
  const r = Storage.getResume();
  const goal = document.getElementById('li_goal').value.trim() || 'Software Developer';
  const interests = document.getElementById('li_interests').value.trim() || 'Technology, Innovation';
  const skills = (r.skills || []).join(', ') || 'Programming, Problem Solving';
  const name  = r.name || 'Professional';
  const degree = r.degree || 'Computer Science';

  const headline = `${goal} | ${(r.skills || []).slice(0,3).join(' · ') || 'Full-Stack · AI · Cloud'} | ${degree} Graduate`;
  const about = `🚀 Aspiring ${goal} passionate about ${interests}.\n\nI am a ${degree} student/graduate with hands-on experience in ${skills}. I thrive at the intersection of technology and creativity, building solutions that make a real-world impact.\n\n💡 What I bring:\n• Strong foundation in ${(r.skills||[]).slice(0,2).join(' and ') || 'software development'}\n• ${(r.projects||[]).length || 0} completed projects showcasing practical skills\n• ${(r.certs||[]).length || 0} industry certifications\n• A growth mindset and hunger to keep learning\n\n📫 Open to opportunities in ${goal}. Let's connect!`;
  const summary = `Results-driven ${goal} with expertise in ${skills}. Proven track record of delivering quality software solutions. Seeking roles that challenge me to grow and contribute meaningfully to innovative teams.`;

  const out = document.getElementById('linkedinOutput');
  out.innerHTML = `
    <div class="card">
      <div class="linkedin-label">Headline</div>
      <div class="linkedin-result">${headline}</div>
      <button class="copy-btn" style="margin-top:.5rem" onclick="copyText(\`${headline}\`)">📋 Copy</button>
    </div>
    <div class="card">
      <div class="linkedin-label">About Section</div>
      <div class="linkedin-result">${about}</div>
      <button class="copy-btn" style="margin-top:.5rem" onclick="copyText(\`${about}\`)">📋 Copy</button>
    </div>
    <div class="card">
      <div class="linkedin-label">Professional Summary</div>
      <div class="linkedin-result">${summary}</div>
      <button class="copy-btn" style="margin-top:.5rem" onclick="copyText(\`${summary}\`)">📋 Copy</button>
    </div>
  `;
}

// ============================================================
// CAREER RECOMMENDATION ENGINE
// ============================================================
const CAREER_DB = [
  { title:'Front-End Developer', icon:'🎨', skills:['html','css','javascript','react','vue','ui'], path:'HTML→CSS→JS→React→Projects→Internship' },
  { title:'Full Stack Developer', icon:'⚡', skills:['javascript','node','react','sql','mongodb','express'], path:'HTML→JS→Node.js→DB→Full-stack Projects' },
  { title:'Data Analyst',         icon:'📊', skills:['python','sql','excel','statistics','pandas','tableau'], path:'Python→SQL→Statistics→Visualization→Internship' },
  { title:'AI/ML Engineer',       icon:'🤖', skills:['python','machine learning','tensorflow','numpy','deep learning','ai'], path:'Python→ML Basics→TensorFlow→Projects→Research' },
  { title:'UI/UX Designer',       icon:'✏️', skills:['figma','sketch','design','ui','ux','wireframe','prototype'], path:'Design Basics→Figma→UX Research→Portfolio' },
  { title:'Software Engineer',    icon:'💻', skills:['java','c++','python','data structures','algorithms','oop'], path:'DSA→OOP→System Design→Open Source→Placements' },
  { title:'Cybersecurity Analyst',icon:'🔐', skills:['networking','linux','security','ethical hacking','python','firewall'], path:'Networking→Linux→Security+→CTF→Internship' },
];

function runCareerEngine() {
  const r = Storage.getResume();
  const userSkills = (r.skills || []).map(s => s.toLowerCase());

  if (userSkills.length === 0) {
    showToast('Add skills in Resume Builder first!', 'error');
    return;
  }

  const scored = CAREER_DB.map(c => {
    const matched = c.skills.filter(s => userSkills.some(u => u.includes(s) || s.includes(u)));
    const pct = Math.min(Math.round((matched.length / c.skills.length) * 100) + Math.floor(Math.random()*10), 99);
    return { ...c, match: pct, matched };
  }).sort((a,b) => b.match - a.match);

  const grid = document.getElementById('careerCards');
  grid.innerHTML = scored.map(c => `
    <div class="career-card">
      <div class="career-icon">${c.icon}</div>
      <div class="career-title">${c.title}</div>
      <div class="career-match">${c.match}% match</div>
      <div class="career-bar"><div class="career-bar-fill" style="width:${c.match}%"></div></div>
      <div class="career-path" style="margin-top:.5rem;font-size:.75rem;color:var(--text-muted)">
        🗺️ ${c.path}
      </div>
      ${c.matched.length ? `<div style="margin-top:.5rem;font-size:.72rem;color:#10B981">✅ Matched: ${c.matched.join(', ')}</div>` : ''}
    </div>
  `).join('');
}

// ============================================================
// CAREER ROADMAP
// ============================================================
const ROADMAPS = {
  frontend: [
    { sem:'Phase 1', title:'HTML & CSS Fundamentals', desc:'Learn semantic HTML5, CSS3, Flexbox, and Grid. Build static pages.' },
    { sem:'Phase 2', title:'JavaScript Core', desc:'Variables, functions, DOM manipulation, events, fetch API, ES6+.' },
    { sem:'Phase 3', title:'Version Control & Tools', desc:'Git, GitHub, VS Code extensions, Chrome DevTools.' },
    { sem:'Phase 4', title:'React.js', desc:'Components, props, state, hooks, React Router, Context API.' },
    { sem:'Phase 5', title:'Build Projects', desc:'3-5 portfolio projects: landing page, todo app, weather app, e-commerce UI.' },
    { sem:'Phase 6', title:'Internship & Placement Prep', desc:'Apply for internships, practice LeetCode, prepare resume & portfolio.' },
  ],
  fullstack: [
    { sem:'Phase 1', title:'Frontend Basics', desc:'HTML, CSS, JavaScript fundamentals.' },
    { sem:'Phase 2', title:'Backend with Node.js', desc:'Node.js, Express.js, REST APIs, middleware.' },
    { sem:'Phase 3', title:'Databases', desc:'MongoDB, MySQL – CRUD operations, schemas, queries.' },
    { sem:'Phase 4', title:'Authentication & Deployment', desc:'JWT, OAuth, Docker basics, AWS/Heroku deployment.' },
    { sem:'Phase 5', title:'Full Stack Projects', desc:'Build 2-3 full-stack apps: MERN stack, REST APIs.' },
    { sem:'Phase 6', title:'Advanced Topics & Jobs', desc:'System design, microservices, CI/CD, interview prep.' },
  ],
  data: [
    { sem:'Phase 1', title:'Python & SQL Basics', desc:'Python syntax, pandas, NumPy; SQL queries and databases.' },
    { sem:'Phase 2', title:'Data Wrangling', desc:'Data cleaning, EDA, Jupyter Notebooks, matplotlib, seaborn.' },
    { sem:'Phase 3', title:'Statistics & Probability', desc:'Descriptive stats, distributions, hypothesis testing.' },
    { sem:'Phase 4', title:'Data Visualization', desc:'Tableau, Power BI, advanced matplotlib, storytelling with data.' },
    { sem:'Phase 5', title:'Machine Learning Basics', desc:'Scikit-learn, regression, classification, clustering.' },
    { sem:'Phase 6', title:'Capstone Projects & Internship', desc:'Kaggle competitions, real datasets, internship applications.' },
  ],
  ai: [
    { sem:'Phase 1', title:'Python & Math', desc:'Python, linear algebra, calculus, probability, statistics.' },
    { sem:'Phase 2', title:'Machine Learning', desc:'Scikit-learn, supervised/unsupervised learning, model evaluation.' },
    { sem:'Phase 3', title:'Deep Learning', desc:'Neural networks, TensorFlow, Keras, CNNs, RNNs.' },
    { sem:'Phase 4', title:'NLP & Computer Vision', desc:'Text processing, transformers, image classification, OpenCV.' },
    { sem:'Phase 5', title:'MLOps & Deployment', desc:'Model deployment, Flask API, cloud ML services (AWS SageMaker).' },
    { sem:'Phase 6', title:'Research & Industry', desc:'Read papers, contribute to open source, apply for AI roles.' },
  ],
  uiux: [
    { sem:'Phase 1', title:'Design Fundamentals', desc:'Color theory, typography, visual hierarchy, UI principles.' },
    { sem:'Phase 2', title:'Figma Mastery', desc:'Wireframes, prototypes, components, auto-layout, interactions.' },
    { sem:'Phase 3', title:'UX Research', desc:'User interviews, personas, journey maps, usability testing.' },
    { sem:'Phase 4', title:'Interaction Design', desc:'Micro-interactions, animation, accessibility, design systems.' },
    { sem:'Phase 5', title:'Portfolio Projects', desc:'3-5 case studies: mobile app, web redesign, design system.' },
    { sem:'Phase 6', title:'Job Applications', desc:'Behance/Dribbble portfolio, apply to UX roles, freelance.' },
  ],
  cyber: [
    { sem:'Phase 1', title:'Networking Fundamentals', desc:'OSI model, TCP/IP, DNS, firewalls, Wireshark basics.' },
    { sem:'Phase 2', title:'Linux & Scripting', desc:'Linux CLI, bash scripting, system administration basics.' },
    { sem:'Phase 3', title:'Security Fundamentals', desc:'CompTIA Security+, cryptography, IAM, SIEM tools.' },
    { sem:'Phase 4', title:'Ethical Hacking', desc:'Kali Linux, Metasploit, pen testing methodology, CTF competitions.' },
    { sem:'Phase 5', title:'Specialization', desc:'SOC analyst skills, cloud security, incident response.' },
    { sem:'Phase 6', title:'Certifications & Jobs', desc:'CEH, OSCP, apply for security analyst roles.' },
  ],
};

function generateRoadmap() {
  const role = document.getElementById('roadmapRole').value;
  const map = ROADMAPS[role] || ROADMAPS.frontend;
  const tl = document.getElementById('roadmapTimeline');
  tl.innerHTML = map.map((item, i) => `
    <div class="timeline-item" style="animation-delay:${i*0.1}s">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-label">${item.sem}</div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-desc">${item.desc}</div>
      </div>
    </div>
  `).join('');
}

// ============================================================
// PERSONAL BRAND SCORE
// ============================================================
function calcBrandScore() {
  const r = Storage.getResume();
  const resume  = calcATSScore(r);
  const skills  = Math.min((r.skills||[]).length * 8, 40);
  const certs   = Math.min((r.certs||[]).length * 10, 30);
  const projects= Math.min((r.projects||[]).length * 8, 30);
  const total   = Math.min(Math.round((resume + skills + certs + projects) / 3), 100);

  animateGauge('brandGaugeFill', total);
  const el = document.getElementById('brandScoreText');
  animateCounter(el, total);

  const items = [
    { label:'Resume Completeness', val: resume },
    { label:'Skills Strength',     val: skills },
    { label:'Certifications',      val: certs },
    { label:'Projects Portfolio',  val: projects },
  ];

  document.getElementById('brandDetails').innerHTML = items.map(item => `
    <div class="brand-item">
      <div class="brand-item-header">
        <span class="brand-item-label">${item.label}</span>
        <span class="brand-item-val">${item.val}%</span>
      </div>
      <div class="brand-item-bar"><div class="brand-item-fill" style="width:${item.val}%"></div></div>
      <div style="font-size:.75rem;color:var(--text-muted);margin-top:.35rem">
        ${item.val >= 80 ? '✅ Excellent' : item.val >= 50 ? '⚠️ Good – room to improve' : '❌ Needs attention'}
      </div>
    </div>
  `).join('');

  showToast(`Brand Score: ${total}% calculated!`, 'success');
}

// ============================================================
// RESUME HEATMAP
// ============================================================
function generateHeatmap() {
  const r = Storage.getResume();
  const sections = [
    { label:'Skills',        icon:'💡', val: (r.skills||[]).length,       max:10 },
    { label:'Projects',      icon:'🚀', val: (r.projects||[]).length,     max:5  },
    { label:'Certifications',icon:'🏅', val: (r.certs||[]).length,        max:5  },
    { label:'Education',     icon:'🎓', val: r.degree && r.college ? 2:0, max:2  },
    { label:'Achievements',  icon:'🏆', val: (r.achievements||[]).length, max:5  },
    { label:'Internships',   icon:'💼', val: (r.internships||[]).length,  max:3  },
    { label:'Contact Info',  icon:'📞', val: [r.name,r.email,r.phone,r.location].filter(Boolean).length, max:4 },
  ];

  function getHeat(val, max) {
    const p = val / max;
    if (p >= 0.8) return { cls:'heat-hot',  label:'🔥 Hot' };
    if (p >= 0.5) return { cls:'heat-warm', label:'🌡️ Warm' };
    if (p >= 0.2) return { cls:'heat-cool', label:'❄️ Cool' };
    return { cls:'heat-cold', label:'🥶 Cold' };
  }

  const grid = document.getElementById('heatmapContainer');
  grid.innerHTML = sections.map(s => {
    const heat = getHeat(s.val, s.max);
    const pct = Math.round((s.val / s.max) * 100);
    return `
      <div class="heatmap-card" style="border-color:var(--border)">
        <div class="heatmap-icon">${s.icon}</div>
        <div class="heatmap-label">${s.label}</div>
        <div class="heatmap-heat ${heat.cls}">${heat.label}</div>
        <div style="margin-top:.5rem;font-size:.78rem;color:var(--text-muted)">${s.val} / ${s.max} (${pct}%)</div>
        <div class="stat-bar" style="margin-top:.5rem">
          <div class="stat-bar-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

// ============================================================
// VERSION MANAGER
// ============================================================
function saveVersion() {
  const name = document.getElementById('versionName').value.trim();
  if (!name) { showToast('Please enter a version name.', 'error'); return; }
  const r = Storage.getResume();
  if (!r.name) { showToast('Save a resume first!', 'error'); return; }
  const versions = Storage.getVersions();
  versions.unshift({ id: Date.now(), name, date: new Date().toLocaleDateString(), data: r });
  Storage.saveVersions(versions);
  document.getElementById('versionName').value = '';
  loadVersionsUI();
  showToast(`Version "${name}" saved!`, 'success');
}

function loadVersionsUI() {
  const versions = Storage.getVersions();
  const grid = document.getElementById('versionsContainer');
  if (!versions.length) {
    grid.innerHTML = `<div style="color:var(--text-muted);font-size:.88rem">No versions saved yet. Build a resume and save a version!</div>`;
    return;
  }
  grid.innerHTML = versions.map(v => `
    <div class="version-card">
      <div class="version-name">📄 ${v.name}</div>
      <div class="version-date">Saved on ${v.date}</div>
      <div class="version-actions">
        <button class="version-btn vbtn-load"   onclick="loadVersion(${v.id})">📂 Load</button>
        <button class="version-btn vbtn-rename" onclick="renameVersion(${v.id})">✏️ Rename</button>
        <button class="version-btn vbtn-delete" onclick="deleteVersion(${v.id})">🗑️ Delete</button>
      </div>
    </div>
  `).join('');
}

function loadVersion(id) {
  const v = Storage.getVersions().find(x => x.id === id);
  if (!v) return;
  Storage.saveResume(v.data);
  fillResumeForm(v.data);
  navigate('resume');
  showToast(`Loaded version: ${v.name}`, 'success');
}

function deleteVersion(id) {
  let versions = Storage.getVersions().filter(x => x.id !== id);
  Storage.saveVersions(versions);
  loadVersionsUI();
  showToast('Version deleted.', 'info');
}

function renameVersion(id) {
  const newName = prompt('Enter new name:');
  if (!newName) return;
  let versions = Storage.getVersions();
  const idx = versions.findIndex(x => x.id === id);
  if (idx > -1) { versions[idx].name = newName; Storage.saveVersions(versions); }
  loadVersionsUI();
  showToast('Renamed successfully!', 'success');
}

// ============================================================
// SETTINGS
// ============================================================
function applySettings() {
  const s = Storage.getSettings();
  document.body.classList.toggle('dark-theme',  s.dark !== false);
  document.body.classList.toggle('light-theme', s.dark === false);
  if (s.accent) document.documentElement.style.setProperty('--primary', s.accent);
  particlesEnabled = s.particles !== false;
  animEnabled = s.anim !== false;

  const dm = document.getElementById('darkModeToggle');
  if (dm) dm.checked = s.dark !== false;
  const at = document.getElementById('animToggle');
  if (at) at.checked = s.anim !== false;
  const pt = document.getElementById('particleToggle');
  if (pt) pt.checked = s.particles !== false;

  // Mark active swatch
  document.querySelectorAll('.swatch').forEach(sw => {
    sw.classList.toggle('active', sw.dataset.color === s.accent);
  });
}

function toggleDarkMode() {
  const s = Storage.getSettings();
  s.dark = document.getElementById('darkModeToggle').checked;
  Storage.saveSettings(s);
  applySettings();
}

function setAccent(el, color) {
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  const s = Storage.getSettings();
  s.accent = color;
  Storage.saveSettings(s);
  document.documentElement.style.setProperty('--primary', color);
  showToast('Accent color updated!', 'success');
}

function toggleAnimations() {
  const s = Storage.getSettings();
  s.anim = document.getElementById('animToggle').checked;
  Storage.saveSettings(s);
  animEnabled = s.anim;
}

function toggleParticles() {
  const s = Storage.getSettings();
  s.particles = document.getElementById('particleToggle').checked;
  Storage.saveSettings(s);
  particlesEnabled = s.particles;
  document.getElementById('particleCanvas').style.display = s.particles ? 'block' : 'none';
}

function exportData() {
  const data = {
    resume: Storage.getResume(),
    versions: Storage.getVersions(),
    settings: Storage.getSettings(),
    exported: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'careerforge_data.json'; a.click();
  URL.revokeObjectURL(url);
  showToast('Data exported!', 'success');
}

function clearAllData() {
  if (!confirm('Clear ALL data? This cannot be undone.')) return;
  Storage.clearAll();
  showToast('All data cleared.', 'info');
  location.reload();
}

// ============================================================
// PARTICLE SYSTEM
// ============================================================
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  function createParticles() {
    particles = [];
    const count = Math.floor(w * h / 18000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.6 + 0.2
      });
    }
  }
  createParticles();
  window.addEventListener('resize', createParticles);

  function draw() {
    if (!particlesEnabled) { requestAnimationFrame(draw); return; }
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79,70,229,${p.alpha})`;
      ctx.fill();
    });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(79,70,229,${0.12 * (1 - dist/120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ============================================================
// UTILITY HELPERS
// ============================================================
function animateGauge(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  const circ = 2 * Math.PI * 50; // r=50
  const offset = circ - (value / 100) * circ;
  setTimeout(() => el.style.strokeDashoffset = offset, 50);
}

function animateCounter(el, target) {
  let current = 0;
  const step = Math.ceil(target / 40);
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(interval);
  }, 30);
}