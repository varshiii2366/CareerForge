// ============================================================
// portfolio.js — Portfolio Website Generator
// ============================================================

function generatePortfolio() {
  const r = Storage.getResume();
  if (!r.name) {
    showToast('Please save your resume first!', 'error');
    return;
  }

  const skillsHTML = (r.skills || []).map(s =>
    `<span class="port-skill">${s}</span>`
  ).join('');

  const projectsHTML = (r.projects || []).filter(p => p.title).map(p => `
    <div class="port-project">
      <h4>${p.title}</h4>
      ${p.desc ? `<p>${p.desc}</p>` : ''}
    </div>
  `).join('');

  const certsHTML = (r.certs || []).filter(c => c.name).map(c => `
    <div class="port-cert">🏅 ${c.name}${c.issuer ? ' — ' + c.issuer : ''}</div>
  `).join('');

  const achieveHTML = (r.achievements || []).filter(a => a.text).map(a => `
    <div class="port-cert">🏆 ${a.text}</div>
  `).join('');

  const html = `
    <div class="portfolio-preview-wrapper">
      <div class="port-hero">
        <div class="port-name">${r.name}</div>
        <div class="port-tagline">${r.degree || 'Software Developer'} ${r.college ? '@ ' + r.college : ''}</div>
        <div style="margin-top:1rem;display:flex;justify-content:center;gap:1rem;flex-wrap:wrap">
          ${r.email    ? `<span style="font-size:.8rem;color:#94A3B8">✉️ ${r.email}</span>` : ''}
          ${r.phone    ? `<span style="font-size:.8rem;color:#94A3B8">📞 ${r.phone}</span>` : ''}
          ${r.location ? `<span style="font-size:.8rem;color:#94A3B8">📍 ${r.location}</span>` : ''}
        </div>
      </div>

      ${skillsHTML ? `
      <div class="port-section">
        <h2>Skills</h2>
        <div class="port-skills">${skillsHTML}</div>
      </div>` : ''}

      ${projectsHTML ? `
      <div class="port-section">
        <h2>Projects</h2>
        ${projectsHTML}
      </div>` : ''}

      ${certsHTML ? `
      <div class="port-section">
        <h2>Certifications</h2>
        ${certsHTML}
      </div>` : ''}

      ${achieveHTML ? `
      <div class="port-section">
        <h2>Achievements</h2>
        ${achieveHTML}
      </div>` : ''}

      <div class="port-section">
        <h2>Education</h2>
        <p style="font-size:.9rem;color:#e2e8f0;font-weight:600">${r.degree || ''}</p>
        <p style="font-size:.82rem;color:#94A3B8">${r.college || ''}${r.cgpa ? ' | CGPA: ' + r.cgpa : ''}${r.year ? ' | ' + r.year : ''}</p>
      </div>

      <div class="port-section" style="text-align:center;padding:2.5rem 2rem">
        <h2 style="text-align:center">Get In Touch</h2>
        <p style="color:#94A3B8;font-size:.9rem;margin-bottom:1rem">Open to opportunities and collaborations!</p>
        ${r.email ? `<a href="mailto:${r.email}" style="display:inline-block;background:linear-gradient(135deg,#4F46E5,#06B6D4);color:#fff;padding:.65rem 1.75rem;border-radius:999px;text-decoration:none;font-size:.88rem;font-weight:600">✉️ Email Me</a>` : ''}
      </div>
    </div>
  `;

  document.getElementById('portfolioPreview').innerHTML = html;
  showToast('Portfolio generated! 🌐', 'success');
}

function printPortfolio() {
  const r = Storage.getResume();
  if (!r.name) { showToast('Generate portfolio first!', 'error'); return; }

  const content = document.getElementById('portfolioPreview').innerHTML;
  if (!content) { showToast('Please generate portfolio first!', 'error'); return; }

  const frame = document.getElementById('printFrame');
  frame.style.display = 'block';
  const doc = frame.contentDocument || frame.contentWindow.document;
  doc.open();
  doc.write(`<!DOCTYPE html><html><head>
    <title>Portfolio - ${r.name}</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Inter:wght@400;500&display=swap" rel="stylesheet">
    <style>
      :root { --primary:#4F46E5; --accent:#06B6D4; }
      body { margin:0; font-family:'Inter',sans-serif; background:#0a0f1e; color:#e2e8f0; }
      .portfolio-preview-wrapper { max-width:900px; margin:0 auto; }
      .port-hero { background:linear-gradient(135deg,#0F172A,#1E293B); padding:4rem 2rem; text-align:center; border-bottom:1px solid rgba(255,255,255,.06); }
      .port-name { font-family:'Poppins',sans-serif; font-size:2.5rem; font-weight:800; background:linear-gradient(135deg,#fff,#06B6D4); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
      .port-tagline { color:#94A3B8; margin-top:.5rem; }
      .port-section { padding:2rem; border-bottom:1px solid rgba(255,255,255,.06); }
      .port-section h2 { font-size:1.2rem; color:#06B6D4; margin-bottom:1rem; }
      .port-skills { display:flex; flex-wrap:wrap; gap:.5rem; }
      .port-skill { background:rgba(79,70,229,.2); border:1px solid rgba(79,70,229,.35); color:#A5B4FC; padding:.3rem .75rem; border-radius:999px; font-size:.8rem; }
      .port-project h4 { font-size:.9rem; font-weight:600; color:#fff; }
      .port-project p { font-size:.8rem; color:#94A3B8; }
      .port-cert { font-size:.85rem; color:#94A3B8; padding:.3rem 0; border-bottom:1px solid rgba(255,255,255,.05); }
    </style>
  </head><body>${content}</body></html>`);
  doc.close();
  frame.contentWindow.focus();
  setTimeout(() => { frame.contentWindow.print(); frame.style.display = 'none'; }, 500);
}