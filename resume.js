// ============================================================
// resume.js — Resume Builder, Preview, Templates
// ============================================================

let currentTemplate = 'professional';
let resumeSkills = [];
let resumeProjects = [];
let resumeCerts = [];
let resumeAchievements = [];
let resumeInternships = [];

// Escape user-provided text for safe HTML insertion
function escapeHtml(str) {
  if (str === undefined || str === null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---- Load saved resume on page load ----
document.addEventListener('DOMContentLoaded', () => {
  const saved = Storage.getResume();
  if (saved && saved.name) fillResumeForm(saved);
  updatePreview();
});

function fillResumeForm(r) {
  const fields = ['name','email','phone','location','degree','college','cgpa','year'];
  fields.forEach(f => {
    const el = document.getElementById('r_' + f);
    if (el && r[f]) el.value = r[f];
  });

  resumeSkills = r.skills || [];
  resumeProjects = r.projects || [];
  resumeCerts = r.certs || [];
  resumeAchievements = r.achievements || [];
  resumeInternships = r.internships || [];

  renderSkills();
  renderProjects();
  renderCerts();
  renderAchievements();
  renderInternships();
  updatePreview();
}

// ---- Template selector ----
function selectTemplate(el, tmpl) {
  document.querySelectorAll('.template-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  currentTemplate = tmpl;
  updatePreview();
}

// ---- Skills Tag Input ----
function addTag(e, type) {
  if (e.key !== 'Enter') return;
  const input = document.getElementById('skillInput');
  const val = input.value.trim();
  if (!val) return;
  if (!resumeSkills.includes(val)) {
    resumeSkills.push(val);
    renderSkills();
    updatePreview();
  }
  input.value = '';
}

function renderSkills() {
  const container = document.getElementById('skillsContainer');
  container.innerHTML = resumeSkills.map((s, i) => `
    <div class="tag">
      ${s}
      <span class="tag-remove" onclick="removeSkill(${i})">✕</span>
    </div>
  `).join('');
}

function removeSkill(i) {
  resumeSkills.splice(i, 1);
  renderSkills();
  updatePreview();
}

// ---- Dynamic Projects ----
function addProject() {
  resumeProjects.push({ title:'', desc:'' });
  renderProjects();
}
function renderProjects() {
  const c = document.getElementById('projectsContainer');
  c.innerHTML = resumeProjects.map((p, i) => `
    <div class="dynamic-item">
      <button class="remove-btn" onclick="removeProject(${i})">✕</button>
      <div class="dynamic-label">Project Title</div>
      <input type="text" value="${p.title||''}" placeholder="e.g. E-Commerce Website" oninput="resumeProjects[${i}].title=this.value;updatePreview()" />
      <div class="dynamic-label" style="margin-top:.5rem">Description</div>
      <input type="text" value="${p.desc||''}" placeholder="Brief description & tech stack used" oninput="resumeProjects[${i}].desc=this.value;updatePreview()" />
    </div>
  `).join('');
}
function removeProject(i) { resumeProjects.splice(i,1); renderProjects(); updatePreview(); }

// ---- Dynamic Certifications ----
function addCert() { resumeCerts.push({ name:'', issuer:'' }); renderCerts(); }
function renderCerts() {
  const c = document.getElementById('certsContainer');
  c.innerHTML = resumeCerts.map((cert, i) => `
    <div class="dynamic-item">
      <button class="remove-btn" onclick="removeCert(${i})">✕</button>
      <div class="dynamic-label">Certification Name</div>
      <input type="text" value="${cert.name||''}" placeholder="e.g. AWS Cloud Practitioner" oninput="resumeCerts[${i}].name=this.value;updatePreview()" />
      <div class="dynamic-label" style="margin-top:.5rem">Issuing Organization</div>
      <input type="text" value="${cert.issuer||''}" placeholder="e.g. Amazon Web Services" oninput="resumeCerts[${i}].issuer=this.value;updatePreview()" />
    </div>
  `).join('');
}
function removeCert(i) { resumeCerts.splice(i,1); renderCerts(); updatePreview(); }

// ---- Dynamic Achievements ----
function addAchievement() { resumeAchievements.push({ text:'' }); renderAchievements(); }
function renderAchievements() {
  const c = document.getElementById('achievementsContainer');
  c.innerHTML = resumeAchievements.map((a, i) => `
    <div class="dynamic-item">
      <button class="remove-btn" onclick="removeAchievement(${i})">✕</button>
      <div class="dynamic-label">Achievement</div>
      <input type="text" value="${a.text||''}" placeholder="e.g. Won national hackathon 2024" oninput="resumeAchievements[${i}].text=this.value;updatePreview()" />
    </div>
  `).join('');
}
function removeAchievement(i) { resumeAchievements.splice(i,1); renderAchievements(); updatePreview(); }

// ---- Dynamic Internships ----
function addInternship() { resumeInternships.push({ role:'', company:'', duration:'' }); renderInternships(); }
function renderInternships() {
  const c = document.getElementById('internshipsContainer');
  c.innerHTML = resumeInternships.map((n, i) => `
    <div class="dynamic-item">
      <button class="remove-btn" onclick="removeInternship(${i})">✕</button>
      <div class="dynamic-label">Role / Position</div>
      <input type="text" value="${n.role||''}" placeholder="e.g. Frontend Developer Intern" oninput="resumeInternships[${i}].role=this.value;updatePreview()" />
      <div class="dynamic-label" style="margin-top:.5rem">Company</div>
      <input type="text" value="${n.company||''}" placeholder="e.g. Google" oninput="resumeInternships[${i}].company=this.value;updatePreview()" />
      <div class="dynamic-label" style="margin-top:.5rem">Duration</div>
      <input type="text" value="${n.duration||''}" placeholder="e.g. June 2024 – Aug 2024" oninput="resumeInternships[${i}].duration=this.value;updatePreview()" />
    </div>
  `).join('');
}
function removeInternship(i) { resumeInternships.splice(i,1); renderInternships(); updatePreview(); }

// ---- Get current form data ----
function getResumeData() {
  return {
    name:        document.getElementById('r_name')?.value || '',
    email:       document.getElementById('r_email')?.value || '',
    phone:       document.getElementById('r_phone')?.value || '',
    location:    document.getElementById('r_location')?.value || '',
    degree:      document.getElementById('r_degree')?.value || '',
    college:     document.getElementById('r_college')?.value || '',
    cgpa:        document.getElementById('r_cgpa')?.value || '',
    year:        document.getElementById('r_year')?.value || '',
    skills:      [...resumeSkills],
    projects:    [...resumeProjects],
    certs:       [...resumeCerts],
    achievements:[...resumeAchievements],
    internships: [...resumeInternships],
    template:    currentTemplate,
  };
}

// ---- Save / Clear ----
function saveResume() {
  const data = getResumeData();
  Storage.saveResume(data);
  showToast('Resume saved successfully! ✅', 'success');
  buildDashboard();
  setGreeting();
}

function clearResume() {
  if (!confirm('Clear all resume data?')) return;
  Storage.saveResume({});
  ['r_name','r_email','r_phone','r_location','r_degree','r_college','r_cgpa','r_year']
    .forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
  resumeSkills=[]; resumeProjects=[]; resumeCerts=[]; resumeAchievements=[]; resumeInternships=[];
  renderSkills(); renderProjects(); renderCerts(); renderAchievements(); renderInternships();
  updatePreview();
  showToast('Resume cleared.', 'info');
}

// ---- Live Preview ----
function updatePreview() {
  const d = getResumeData();
  const preview = document.getElementById('resumePreview');
  if (!preview) return;

  const templates = { 
    professional: tplProfessional, 
    modern: tplModern, 
    technical: tplTechnical, 
    creative: tplCreative,
    corporate: tplCorporate,
    minimalist: tplMinimalist,
    academic: tplAcademic,
    executive: tplExecutive
  };
  const fn = templates[currentTemplate] || tplProfessional;
  preview.innerHTML = fn(d);
}

// ---- TEMPLATE: Professional ----
function tplProfessional(d) {
  return `
    <div style="font-family:'Arial',sans-serif;color:#1a1a2e;max-width:700px;margin:0 auto">
      <div style="background:#1a1a2e;color:#fff;padding:1.5rem;border-radius:8px 8px 0 0">
        <h1 style="margin:0;font-size:1.6rem;font-weight:700">${d.name||'Your Name'}</h1>
        <p style="margin:.3rem 0 0;font-size:.82rem;opacity:.8">${[d.email,d.phone,d.location].filter(Boolean).join(' | ')}</p>
      </div>
      <div style="padding:1.2rem;border:1px solid #e0e0e0;border-top:none;border-radius:0 0 8px 8px">
        ${d.degree ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;color:#4F46E5;border-bottom:2px solid #4F46E5;padding-bottom:.2rem;margin-bottom:.5rem">Education</h3>
          <p style="font-weight:600;font-size:.9rem;margin:0">${d.degree}</p>
          <p style="font-size:.82rem;color:#555;margin:.1rem 0">${d.college}${d.cgpa ? ' | CGPA: ' + d.cgpa:''} ${d.year ? '| ' + d.year:''}</p>
        </div>` : ''}

        ${d.skills.length ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;color:#4F46E5;border-bottom:2px solid #4F46E5;padding-bottom:.2rem;margin-bottom:.5rem">Skills</h3>
          <p style="font-size:.82rem;line-height:1.7;color:#333">${d.skills.map(escapeHtml).join(' • ')}</p>
        </div>` : ''}

        ${d.internships.filter(i=>i.role).length ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;color:#4F46E5;border-bottom:2px solid #4F46E5;padding-bottom:.2rem;margin-bottom:.5rem">Internships</h3>
          ${d.internships.filter(i=>i.role).map(i => `
            <div style="margin-bottom:.5rem">
              <p style="font-weight:600;font-size:.88rem;margin:0">${i.role} ${i.company ? '@ ' + i.company : ''}</p>
              <p style="font-size:.78rem;color:#777;margin:.1rem 0">${i.duration}</p>
            </div>
          `).join('')}
        </div>` : ''}

        ${d.projects.filter(p=>p.title).length ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;color:#4F46E5;border-bottom:2px solid #4F46E5;padding-bottom:.2rem;margin-bottom:.5rem">Projects</h3>
          ${d.projects.filter(p=>p.title).map(p => `
            <div style="margin-bottom:.5rem">
              <p style="font-weight:600;font-size:.88rem;margin:0">▸ ${p.title}</p>
              ${p.desc ? `<p style="font-size:.78rem;color:#555;margin:.1rem 0 0 .8rem">${p.desc}</p>` : ''}
            </div>
          `).join('')}
        </div>` : ''}

        ${d.certs.filter(c=>c.name).length ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;color:#4F46E5;border-bottom:2px solid #4F46E5;padding-bottom:.2rem;margin-bottom:.5rem">Certifications</h3>
          ${d.certs.filter(c=>c.name).map(c => `
            <p style="font-size:.82rem;margin:.2rem 0">🏅 ${c.name}${c.issuer ? ' — ' + c.issuer : ''}</p>
          `).join('')}
        </div>` : ''}

        ${d.achievements.filter(a=>a.text).length ? `
        <div>
          <h3 style="font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;color:#4F46E5;border-bottom:2px solid #4F46E5;padding-bottom:.2rem;margin-bottom:.5rem">Achievements</h3>
          ${d.achievements.filter(a=>a.text).map(a => `
            <p style="font-size:.82rem;margin:.2rem 0">🏆 ${a.text}</p>
          `).join('')}
        </div>` : ''}
      </div>
    </div>
  `;
}

// ---- TEMPLATE: Modern ----
function tplModern(d) {
  return `
    <div style="font-family:'Arial',sans-serif;color:#222;max-width:700px;margin:0 auto;display:grid;grid-template-columns:200px 1fr;gap:0;min-height:600px">
      <div style="background:#4F46E5;color:#fff;padding:1.5rem;border-radius:8px 0 0 8px">
        <div style="width:70px;height:70px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:1.8rem;margin:0 auto .75rem">
          ${(d.name||'U').charAt(0).toUpperCase()}
        </div>
        <h2 style="font-size:.95rem;font-weight:700;text-align:center;margin:0 0 .3rem">${d.name||'Your Name'}</h2>
        <p style="font-size:.72rem;opacity:.8;text-align:center;margin:0 0 1rem">${d.degree||''}</p>
        <div style="font-size:.72rem;margin-bottom:1rem;line-height:1.7">
          ${d.email ? `<p style="margin:.1rem 0">✉️ ${d.email}</p>` : ''}
          ${d.phone ? `<p style="margin:.1rem 0">📞 ${d.phone}</p>` : ''}
          ${d.location ? `<p style="margin:.1rem 0">📍 ${d.location}</p>` : ''}
        </div>
        ${d.skills.length ? `
        <div>
          <p style="font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;opacity:.7;margin-bottom:.4rem">Skills</p>
          ${d.skills.map(s=>`<span style="display:inline-block;background:rgba(255,255,255,.15);border-radius:999px;padding:.1rem .5rem;font-size:.7rem;margin:.15rem .1rem">${escapeHtml(s)}</span>`).join('')}
        </div>` : ''}
      </div>
      <div style="padding:1.5rem;background:#fff;border-radius:0 8px 8px 0;border:1px solid #e0e0e0;border-left:none">
        ${d.degree ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.82rem;color:#4F46E5;text-transform:uppercase;letter-spacing:.06em;margin-bottom:.4rem">Education</h3>
          <p style="font-weight:600;font-size:.88rem">${d.college}</p>
          <p style="font-size:.78rem;color:#666">${d.degree} ${d.cgpa ? '| CGPA ' + d.cgpa : ''} ${d.year ? '| ' + d.year : ''}</p>
        </div>` : ''}
        ${d.internships.filter(i=>i.role).length ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.82rem;color:#4F46E5;text-transform:uppercase;letter-spacing:.06em;margin-bottom:.4rem">Experience</h3>
          ${d.internships.filter(i=>i.role).map(i=>`<p style="font-weight:600;font-size:.85rem;margin:.2rem 0">${i.role}${i.company?' — '+i.company:''} <span style="font-size:.75rem;color:#999">${i.duration}</span></p>`).join('')}
        </div>` : ''}
        ${d.projects.filter(p=>p.title).length ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.82rem;color:#4F46E5;text-transform:uppercase;letter-spacing:.06em;margin-bottom:.4rem">Projects</h3>
          ${d.projects.filter(p=>p.title).map(p=>`<div style="margin-bottom:.4rem"><p style="font-weight:600;font-size:.85rem;margin:0">${p.title}</p>${p.desc?`<p style="font-size:.76rem;color:#666;margin:.1rem 0">${p.desc}</p>`:''}</div>`).join('')}
        </div>` : ''}
        ${d.certs.filter(c=>c.name).length ? `
        <div style="margin-bottom:1rem">
          <h3 style="font-size:.82rem;color:#4F46E5;text-transform:uppercase;letter-spacing:.06em;margin-bottom:.4rem">Certifications</h3>
          ${d.certs.filter(c=>c.name).map(c=>`<p style="font-size:.8rem;margin:.2rem 0">• ${c.name}${c.issuer?' ('+c.issuer+')':''}</p>`).join('')}
        </div>` : ''}
        ${d.achievements.filter(a=>a.text).length ? `
        <div>
          <h3 style="font-size:.82rem;color:#4F46E5;text-transform:uppercase;letter-spacing:.06em;margin-bottom:.4rem">Achievements</h3>
          ${d.achievements.filter(a=>a.text).map(a=>`<p style="font-size:.8rem;margin:.2rem 0">⭐ ${a.text}</p>`).join('')}
        </div>` : ''}
      </div>
    </div>
  `;
}

// ---- TEMPLATE: Technical ----
function tplTechnical(d) {
  return `
    <div style="font-family:Inter,system-ui,Arial,sans-serif;color:#e6edf3;background:#0d1117;padding:1.5rem;border-radius:8px;border:1px solid #30363d;max-width:700px;margin:0 auto">
      <div style="border-bottom:1px solid #30363d;padding-bottom:.75rem;margin-bottom:1rem">
        <span style="color:#6e7681;font-size:.8rem">// Developer Resume</span>
        <h1 style="color:#e6edf3;font-size:1.4rem;margin:.3rem 0">${escapeHtml(d.name||'Your Name')}</h1>
        <p style="font-size:.78rem;color:#8b949e;margin:0">${[d.email,d.phone,d.location].filter(Boolean).map(escapeHtml).join(' | ')}</p>
      </div>
      ${d.skills.length ? `
      <div style="margin-bottom:1rem">
        <h3 style="color:#7ee787;font-size:.9rem;margin:0 0 .5rem">Skills</h3>
        <div style="display:flex;flex-wrap:wrap;gap:.4rem">
          ${d.skills.map(s=>`<span style="background:#071326;color:#a5d6ff;padding:.25rem .6rem;border-radius:999px;font-size:.82rem">${escapeHtml(s)}</span>`).join('')}
        </div>
      </div>` : ''}
      ${d.degree ? `
      <div style="margin-bottom:1rem">
        <h3 style="color:#7ee787;font-size:.9rem;margin:0 0 .5rem">Education</h3>
        <p style="color:#a5d6ff;margin:0;font-size:.9rem">${escapeHtml(d.degree)} — ${escapeHtml(d.college||'')}</p>
        ${d.cgpa ? `<p style="color:#8b949e;margin:.1rem 0 0;font-size:.85rem">CGPA: ${escapeHtml(d.cgpa)}</p>` : ''}
      </div>` : ''}
      ${d.projects.filter(p=>p.title).length ? `
      <div style="margin-bottom:1rem">
        <h3 style="color:#7ee787;font-size:.9rem;margin:0 0 .5rem">Projects</h3>
        ${d.projects.filter(p=>p.title).map(p=>`
          <div style="margin-bottom:.6rem">
            <p style="color:#ff7b72;font-weight:700;margin:0">${escapeHtml(p.title)}</p>
            ${p.desc ? `<p style="color:#a5d6ff;margin:.15rem 0 0;font-size:.86rem">${escapeHtml(p.desc)}</p>` : ''}
          </div>
        `).join('')}
      </div>` : ''}
      ${d.certs.filter(c=>c.name).length ? `
      <div>
        <h3 style="color:#7ee787;font-size:.9rem;margin:0 0 .5rem">Certifications</h3>
        ${d.certs.filter(c=>c.name).map(c=>`<p style="color:#a5d6ff;margin:.2rem 0">${escapeHtml(c.name)}${c.issuer ? ' — ' + escapeHtml(c.issuer) : ''}</p>`).join('')}
      </div>` : ''}
    </div>
  `;
}

// ---- TEMPLATE: Creative ----
function tplCreative(d) {
  return `
    <div style="font-family:'Georgia',serif;color:#2d2d2d;max-width:700px;margin:0 auto">
      <div style="background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;padding:2.5rem 2rem;text-align:center;border-radius:12px 12px 0 0">
        <h1 style="font-size:2rem;margin:0;letter-spacing:.02em">${d.name||'Your Name'}</h1>
        <p style="font-size:.85rem;opacity:.85;margin:.5rem 0 0">${d.degree||'Creative Professional'}</p>
        <div style="display:flex;justify-content:center;gap:1.5rem;margin-top:.75rem;font-size:.75rem;opacity:.8">
          ${d.email ? `<span>✉️ ${d.email}</span>` : ''}
          ${d.phone ? `<span>📞 ${d.phone}</span>` : ''}
          ${d.location ? `<span>📍 ${d.location}</span>` : ''}
        </div>
      </div>
      <div style="background:#fff;padding:1.5rem;border:1px solid #e0e0e0;border-top:none;border-radius:0 0 12px 12px">
        ${d.skills.length ? `
        <div style="margin-bottom:1.2rem;text-align:center">
          <h3 style="font-size:.82rem;text-transform:uppercase;letter-spacing:.12em;color:#764ba2;margin-bottom:.6rem">Skills</h3>
          <div>${d.skills.map(s=>`<span style="display:inline-block;background:#f3f0ff;color:#764ba2;border:1px solid #c4b5fd;padding:.2rem .65rem;border-radius:999px;font-size:.75rem;margin:.2rem .1rem">${escapeHtml(s)}</span>`).join('')}</div>
        </div>` : ''}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
          ${d.degree ? `
          <div>
            <h3 style="font-size:.82rem;text-transform:uppercase;letter-spacing:.1em;color:#764ba2;margin-bottom:.5rem">Education</h3>
            <p style="font-weight:600;font-size:.88rem;margin:0">${d.college}</p>
            <p style="font-size:.78rem;color:#666;margin:.1rem 0">${d.degree}</p>
            ${d.cgpa ? `<p style="font-size:.75rem;color:#999">CGPA: ${d.cgpa}</p>` : ''}
          </div>` : '<div></div>'}
          ${d.certs.filter(c=>c.name).length ? `
          <div>
            <h3 style="font-size:.82rem;text-transform:uppercase;letter-spacing:.1em;color:#764ba2;margin-bottom:.5rem">Certifications</h3>
            ${d.certs.filter(c=>c.name).map(c=>`<p style="font-size:.78rem;margin:.2rem 0">🏅 ${c.name}</p>`).join('')}
          </div>` : '<div></div>'}
        </div>
        ${d.projects.filter(p=>p.title).length ? `
        <div style="margin-top:1rem">
          <h3 style="font-size:.82rem;text-transform:uppercase;letter-spacing:.1em;color:#764ba2;margin-bottom:.6rem">Projects</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:.6rem">
            ${d.projects.filter(p=>p.title).map(p=>`
              <div style="background:#f9f9f9;border:1px solid #ece9f5;border-radius:8px;padding:.7rem">
                <p style="font-weight:600;font-size:.82rem;margin:0 0 .2rem;color:#4F46E5">${p.title}</p>
                ${p.desc ? `<p style="font-size:.72rem;color:#666;margin:0">${p.desc}</p>` : ''}
              </div>
            `).join('')}
          </div>
        </div>` : ''}
        ${d.achievements.filter(a=>a.text).length ? `
        <div style="margin-top:1rem">
          <h3 style="font-size:.82rem;text-transform:uppercase;letter-spacing:.1em;color:#764ba2;margin-bottom:.5rem">Achievements</h3>
          ${d.achievements.filter(a=>a.text).map(a=>`<p style="font-size:.8rem;margin:.25rem 0">✨ ${a.text}</p>`).join('')}
        </div>` : ''}
      </div>
    </div>
  `;
}

// ---- TEMPLATE: Corporate ----
function tplCorporate(d) {
  return `
    <div style="font-family:'Calibri','Arial',sans-serif;color:#1f2937;max-width:800px;margin:0 auto;background:#fff;padding:2rem">
      <div style="border-bottom:3px solid #1e40af;padding-bottom:1rem;margin-bottom:1.5rem">
        <h1 style="margin:0;font-size:2rem;font-weight:800;color:#0f172a;letter-spacing:-0.02em">${d.name||'Your Name'}</h1>
        <p style="margin:.25rem 0 0;font-size:.95rem;color:#475569;font-weight:500">${d.degree||''}</p>
        <p style="margin:.75rem 0 0;font-size:.85rem;color:#64748b">${[d.email,d.phone,d.location].filter(Boolean).join(' • ')}</p>
      </div>

      ${d.internships.filter(i=>i.role).length ? `
      <div style="margin-bottom:1.5rem">
        <h2 style="font-size:1rem;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 .75rem;border-bottom:2px solid #1e40af;padding-bottom:.5rem">Professional Experience</h2>
        ${d.internships.filter(i=>i.role).map(i => `
          <div style="margin-bottom:1rem">
            <div style="display:flex;justify-content:space-between;align-items:baseline">
              <p style="font-weight:700;font-size:.95rem;margin:0;color:#1f2937">${i.role}</p>
              <p style="font-size:.85rem;color:#64748b;margin:0">${i.duration}</p>
            </div>
            <p style="font-size:.9rem;color:#475569;margin:.1rem 0;font-weight:500">${i.company||''}</p>
          </div>
        `).join('')}
      </div>` : ''}

      ${d.skills.length ? `
      <div style="margin-bottom:1.5rem">
        <h2 style="font-size:1rem;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 .75rem;border-bottom:2px solid #1e40af;padding-bottom:.5rem">Core Competencies</h2>
        <p style="font-size:.9rem;line-height:1.8;color:#1f2937;margin:0">${d.skills.map(escapeHtml).join(' • ')}</p>
      </div>` : ''}

      ${d.degree ? `
      <div style="margin-bottom:1.5rem">
        <h2 style="font-size:1rem;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 .75rem;border-bottom:2px solid #1e40af;padding-bottom:.5rem">Education</h2>
        <div>
          <p style="font-weight:700;font-size:.95rem;margin:0;color:#1f2937">${d.college}</p>
          <p style="font-size:.9rem;color:#475569;margin:.25rem 0">${d.degree} ${d.cgpa ? '| CGPA: ' + d.cgpa : ''} ${d.year ? '| ' + d.year : ''}</p>
        </div>
      </div>` : ''}

      ${d.projects.filter(p=>p.title).length ? `
      <div style="margin-bottom:1.5rem">
        <h2 style="font-size:1rem;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 .75rem;border-bottom:2px solid #1e40af;padding-bottom:.5rem">Key Projects</h2>
        ${d.projects.filter(p=>p.title).map(p => `
          <div style="margin-bottom:.75rem">
            <p style="font-weight:600;font-size:.9rem;margin:0;color:#1f2937">${p.title}</p>
            ${p.desc ? `<p style="font-size:.85rem;color:#475569;margin:.15rem 0">${p.desc}</p>` : ''}
          </div>
        `).join('')}
      </div>` : ''}

      ${d.certs.filter(c=>c.name).length || d.achievements.filter(a=>a.text).length ? `
      <div>
        ${d.certs.filter(c=>c.name).length ? `
        <div style="margin-bottom:1rem">
          <h2 style="font-size:1rem;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 .5rem;border-bottom:2px solid #1e40af;padding-bottom:.3rem">Certifications</h2>
          ${d.certs.filter(c=>c.name).map(c => `<p style="font-size:.85rem;margin:.2rem 0;color:#1f2937">✓ ${c.name}${c.issuer ? ' — ' + c.issuer : ''}</p>`).join('')}
        </div>` : ''}
        ${d.achievements.filter(a=>a.text).length ? `
        <div>
          <h2 style="font-size:1rem;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 .5rem;border-bottom:2px solid #1e40af;padding-bottom:.3rem">Achievements</h2>
          ${d.achievements.filter(a=>a.text).map(a => `<p style="font-size:.85rem;margin:.2rem 0;color:#1f2937">✓ ${a.text}</p>`).join('')}
        </div>` : ''}
      </div>` : ''}
    </div>
  `;
}

// ---- TEMPLATE: Minimalist ----
function tplMinimalist(d) {
  return `
    <div style="font-family:'Inter','Helvetica',sans-serif;color:#2d3748;max-width:750px;margin:0 auto;background:#ffffff;padding:2.5rem">
      <div style="margin-bottom:2rem">
        <h1 style="margin:0;font-size:1.8rem;font-weight:700;color:#1a202c;letter-spacing:-0.01em">${d.name||'Your Name'}</h1>
        <div style="height:2px;background:linear-gradient(90deg,#2563eb,#0ea5e9);margin:1rem 0;width:60px"></div>
        <p style="margin:0.75rem 0 0;font-size:.9rem;color:#718096">${[d.email,d.phone,d.location].filter(Boolean).join(' · ')}</p>
      </div>

      ${d.degree ? `
      <div style="margin-bottom:2rem">
        <h3 style="font-size:.85rem;font-weight:700;color:#1a202c;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 .75rem">Education</h3>
        <p style="margin:0;font-weight:600;font-size:.95rem;color:#2d3748">${d.college}</p>
        <p style="margin:.25rem 0 0;font-size:.85rem;color:#718096">${d.degree} ${d.cgpa ? '· ' + d.cgpa + ' GPA' : ''} ${d.year ? '· ' + d.year : ''}</p>
      </div>` : ''}

      ${d.skills.length ? `
      <div style="margin-bottom:2rem">
        <h3 style="font-size:.85rem;font-weight:700;color:#1a202c;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 .75rem">Skills</h3>
        <p style="margin:0;font-size:.9rem;line-height:1.8;color:#2d3748">${d.skills.map(escapeHtml).join(' • ')}</p>
      </div>` : ''}

      ${d.internships.filter(i=>i.role).length ? `
      <div style="margin-bottom:2rem">
        <h3 style="font-size:.85rem;font-weight:700;color:#1a202c;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 .75rem">Experience</h3>
        ${d.internships.filter(i=>i.role).map(i => `
          <div style="margin-bottom:1rem">
            <div style="display:flex;justify-content:space-between">
              <p style="margin:0;font-weight:600;color:#2d3748">${i.role}</p>
              <p style="margin:0;font-size:.85rem;color:#718096">${i.duration}</p>
            </div>
            <p style="margin:.25rem 0 0;font-size:.85rem;color:#718096">${i.company||''}</p>
          </div>
        `).join('')}
      </div>` : ''}

      ${d.projects.filter(p=>p.title).length ? `
      <div style="margin-bottom:2rem">
        <h3 style="font-size:.85rem;font-weight:700;color:#1a202c;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 .75rem">Projects</h3>
        ${d.projects.filter(p=>p.title).map(p => `
          <div style="margin-bottom:.75rem">
            <p style="margin:0;font-weight:600;color:#2d3748">${p.title}</p>
            ${p.desc ? `<p style="margin:.15rem 0 0;font-size:.85rem;color:#718096">${p.desc}</p>` : ''}
          </div>
        `).join('')}
      </div>` : ''}

      ${d.certs.filter(c=>c.name).length ? `
      <div style="margin-bottom:1rem">
        <h3 style="font-size:.85rem;font-weight:700;color:#1a202c;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 .5rem">Certifications</h3>
        ${d.certs.filter(c=>c.name).map(c => `<p style="font-size:.85rem;margin:.2rem 0;color:#2d3748">${c.name}${c.issuer ? ' · ' + c.issuer : ''}</p>`).join('')}
      </div>` : ''}
    </div>
  `;
}

// ---- TEMPLATE: Academic ----
function tplAcademic(d) {
  return `
    <div style="font-family:'Georgia','Times New Roman',serif;color:#2c3e50;max-width:800px;margin:0 auto;background:#fafafa;padding:2.5rem;border:1px solid #ddd">
      <div style="text-align:center;margin-bottom:2rem;border-bottom:2px solid #2c3e50;padding-bottom:1rem">
        <h1 style="margin:0;font-size:1.9rem;font-weight:700;color:#1a252f;letter-spacing:0.01em">${d.name||'Your Name'}</h1>
        <p style="margin:.5rem 0 0;font-size:.9rem;color:#34495e;font-style:italic">${d.degree||'Academic Professional'}</p>
        <div style="margin:1rem 0 0;font-size:.85rem;color:#555">${[d.college, d.email, d.phone, d.location].filter(Boolean).join(' • ')}</div>
      </div>

      ${d.internships.filter(i=>i.role).length ? `
      <div style="margin-bottom:1.5rem">
        <h2 style="font-size:.95rem;font-weight:700;color:#1a252f;text-transform:uppercase;letter-spacing:0.08em;border-bottom:1px solid #bdc3c7;padding-bottom:.4rem;margin:0 0 .75rem">Experience</h2>
        ${d.internships.filter(i=>i.role).map(i => `
          <div style="margin-bottom:.8rem">
            <p style="margin:0;font-weight:600;color:#2c3e50;font-size:.95rem">${i.role}</p>
            <p style="margin:.1rem 0;font-size:.85rem;font-style:italic;color:#34495e">${i.company||''}</p>
            <p style="margin:.1rem 0;font-size:.8rem;color:#555">${i.duration}</p>
          </div>
        `).join('')}
      </div>` : ''}

      ${d.skills.length ? `
      <div style="margin-bottom:1.5rem">
        <h2 style="font-size:.95rem;font-weight:700;color:#1a252f;text-transform:uppercase;letter-spacing:0.08em;border-bottom:1px solid #bdc3c7;padding-bottom:.4rem;margin:0 0 .75rem">Core Competencies</h2>
        <p style="margin:0;font-size:.85rem;line-height:1.8;color:#2c3e50">${d.skills.map(escapeHtml).join(', ')}</p>
      </div>` : ''}

      ${d.projects.filter(p=>p.title).length ? `
      <div style="margin-bottom:1.5rem">
        <h2 style="font-size:.95rem;font-weight:700;color:#1a252f;text-transform:uppercase;letter-spacing:0.08em;border-bottom:1px solid #bdc3c7;padding-bottom:.4rem;margin:0 0 .75rem">Research & Projects</h2>
        ${d.projects.filter(p=>p.title).map(p => `
          <div style="margin-bottom:.75rem">
            <p style="margin:0;font-weight:600;color:#2c3e50">${p.title}</p>
            ${p.desc ? `<p style="margin:.2rem 0 0;font-size:.85rem;color:#555">${p.desc}</p>` : ''}
          </div>
        `).join('')}
      </div>` : ''}

      ${d.certs.filter(c=>c.name).length || d.achievements.filter(a=>a.text).length ? `
      <div>
        ${d.certs.filter(c=>c.name).length ? `
        <h2 style="font-size:.95rem;font-weight:700;color:#1a252f;text-transform:uppercase;letter-spacing:0.08em;border-bottom:1px solid #bdc3c7;padding-bottom:.4rem;margin:0 0 .5rem">Awards & Certifications</h2>
        ${d.certs.filter(c=>c.name).map(c => `<p style="font-size:.85rem;margin:.2rem 0;color:#2c3e50">${c.name}${c.issuer ? ', ' + c.issuer : ''}</p>`).join('')}` : ''}
        ${d.achievements.filter(a=>a.text).length ? `
        <h2 style="font-size:.95rem;font-weight:700;color:#1a252f;text-transform:uppercase;letter-spacing:0.08em;border-bottom:1px solid #bdc3c7;padding-bottom:.4rem;margin:1rem 0 .5rem">Achievements</h2>
        ${d.achievements.filter(a=>a.text).map(a => `<p style="font-size:.85rem;margin:.2rem 0;color:#2c3e50">${a.text}</p>`).join('')}` : ''}
      </div>` : ''}
    </div>
  `;
}

// ---- TEMPLATE: Executive ----
function tplExecutive(d) {
  return `
    <div style="font-family:'Trebuchet MS','Helvetica Neue',sans-serif;color:#1a1a2e;max-width:850px;margin:0 auto;background:#fff">
      <div style="background:linear-gradient(135deg,#1e3a8a,#1e40af);color:#fff;padding:3rem 2.5rem;text-align:center;margin-bottom:2.5rem">
        <h1 style="margin:0;font-size:2.2rem;font-weight:800;letter-spacing:-0.02em">${d.name||'Your Name'}</h1>
        <p style="margin:.75rem 0 0;font-size:1rem;opacity:0.9;font-weight:500">${d.degree||'Executive Professional'}</p>
        <div style="margin:1.25rem 0 0;display:flex;justify-content:center;gap:2rem;font-size:.9rem;opacity:0.85;flex-wrap:wrap">
          ${d.email ? `<span>${d.email}</span>` : ''}
          ${d.phone ? `<span>${d.phone}</span>` : ''}
          ${d.location ? `<span>${d.location}</span>` : ''}
        </div>
      </div>

      <div style="padding:0 2.5rem">
        ${d.internships.filter(i=>i.role).length ? `
        <div style="margin-bottom:2.5rem">
          <h2 style="font-size:1.1rem;font-weight:800;color:#1a1a2e;text-transform:uppercase;letter-spacing:0.15em;margin:0 0 1rem;padding-bottom:.75rem;border-bottom:3px solid #1e40af">Professional Experience</h2>
          ${d.internships.filter(i=>i.role).map(i => `
            <div style="margin-bottom:1.25rem">
              <div style="display:flex;justify-content:space-between;align-items:baseline">
                <p style="font-size:1rem;font-weight:800;margin:0;color:#1a1a2e">${i.role}</p>
                <p style="font-size:.85rem;color:#666;margin:0">${i.duration}</p>
              </div>
              <p style="font-size:.95rem;color:#444;margin:.3rem 0;font-weight:600">${i.company||''}</p>
            </div>
          `).join('')}
        </div>` : ''}

        ${d.skills.length ? `
        <div style="margin-bottom:2.5rem">
          <h2 style="font-size:1.1rem;font-weight:800;color:#1a1a2e;text-transform:uppercase;letter-spacing:0.15em;margin:0 0 1rem;padding-bottom:.75rem;border-bottom:3px solid #1e40af">Key Expertise</h2>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:1rem">
            ${d.skills.map(s => `<div style="padding:.75rem;background:#f8f9fa;border-left:3px solid #1e40af">
                <p style="margin:0;font-weight:600;color:#1a1a2e;font-size:.95rem">${escapeHtml(s)}</p>
              </div>`).join('')}
          </div>
        </div>` : ''}

        ${d.degree ? `
        <div style="margin-bottom:2.5rem">
          <h2 style="font-size:1.1rem;font-weight:800;color:#1a1a2e;text-transform:uppercase;letter-spacing:0.15em;margin:0 0 1rem;padding-bottom:.75rem;border-bottom:3px solid #1e40af">Education</h2>
          <p style="font-weight:700;font-size:1rem;margin:0;color:#1a1a2e">${d.college}</p>
          <p style="font-size:.95rem;color:#444;margin:.3rem 0">${d.degree} ${d.cgpa ? '| CGPA: ' + d.cgpa : ''} ${d.year ? '| ' + d.year : ''}</p>
        </div>` : ''}

        ${d.projects.filter(p=>p.title).length ? `
        <div style="margin-bottom:2.5rem">
          <h2 style="font-size:1.1rem;font-weight:800;color:#1a1a2e;text-transform:uppercase;letter-spacing:0.15em;margin:0 0 1rem;padding-bottom:.75rem;border-bottom:3px solid #1e40af">Notable Projects</h2>
          ${d.projects.filter(p=>p.title).map(p => `
            <div style="margin-bottom:1rem">
              <p style="font-weight:700;font-size:.95rem;margin:0;color:#1a1a2e">${p.title}</p>
              ${p.desc ? `<p style="font-size:.9rem;color:#555;margin:.25rem 0 0">${p.desc}</p>` : ''}
            </div>
          `).join('')}
        </div>` : ''}

        ${d.achievements.filter(a=>a.text).length ? `
        <div style="margin-bottom:2.5rem">
          <h2 style="font-size:1.1rem;font-weight:800;color:#1a1a2e;text-transform:uppercase;letter-spacing:0.15em;margin:0 0 1rem;padding-bottom:.75rem;border-bottom:3px solid #1e40af">Recognition</h2>
          ${d.achievements.filter(a=>a.text).map(a => `<p style="font-size:.95rem;margin:.4rem 0;color:#1a1a2e">⭐ ${a.text}</p>`).join('')}
        </div>` : ''}
      </div>
    </div>
  `;
}

// ---- Print Resume ----
function printResume() {
  const content = document.getElementById('resumePreview').innerHTML;
  const frame = document.getElementById('printFrame');
  frame.style.display = 'block';
  const doc = frame.contentDocument || frame.contentWindow.document;
  doc.open();
  doc.write(`<!DOCTYPE html><html><head>
    <title>Resume - ${document.getElementById('r_name').value || 'CareerForge'}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
    <style>
      body { margin:0; padding:1.5rem; font-family:Arial,sans-serif; background:#fff; }
      @media print { body { padding:0; } }
    </style>
  </head><body>${content}</body></html>`);
  doc.close();
  frame.contentWindow.focus();
  setTimeout(() => { frame.contentWindow.print(); frame.style.display = 'none'; }, 500);
}