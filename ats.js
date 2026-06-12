// ============================================================
// ats.js — ATS Score Checker
// ============================================================

const ATS_KEYWORDS = [
  'javascript','python','java','c++','html','css','react','node','sql','mongodb',
  'aws','docker','git','agile','machine learning','data analysis','rest api',
  'communication','teamwork','problem solving','leadership','project management',
  'tensorflow','figma','linux','typescript','vue','angular','express','firebase',
  'responsive design','ui/ux','deployment','ci/cd','testing','debugging',
];

function runATS() {
  const r = Storage.getResume();
  if (!r.name) {
    showToast('Please build and save your resume first!', 'error');
    return;
  }

  const score = calcATSScore(r);
  animateGauge('gaugeFill', score);
  const scoreEl = document.getElementById('atsScoreText');
  animateCounter(scoreEl, score);

  // Build full text for keyword scan
  const fullText = [
    r.name, r.degree, r.college,
    ...(r.skills || []),
    ...(r.projects || []).map(p => p.title + ' ' + p.desc),
    ...(r.certs || []).map(c => c.name),
    ...(r.internships || []).map(i => i.role + ' ' + i.company),
    ...(r.achievements || []).map(a => a.text),
  ].join(' ').toLowerCase();

  const found = ATS_KEYWORDS.filter(k => fullText.includes(k));
  const missing = ATS_KEYWORDS.filter(k => !fullText.includes(k)).slice(0, 10);

  // Strengths
  const strengths = [];
  if (r.name && r.email) strengths.push('Contact information is complete');
  if (r.degree && r.college) strengths.push('Education section is well-filled');
  if ((r.skills || []).length >= 5) strengths.push(`Strong skills section with ${r.skills.length} skills`);
  if ((r.projects || []).length >= 2) strengths.push(`${r.projects.length} projects demonstrate practical experience`);
  if ((r.certs || []).length >= 1) strengths.push(`${r.certs.length} certification(s) add credibility`);
  if ((r.internships || []).length >= 1) strengths.push(`${r.internships.length} internship(s) show real-world experience`);
  if ((r.achievements || []).length >= 1) strengths.push('Achievements section adds impact');
  if (strengths.length === 0) strengths.push('Fill in more fields to identify strengths');

  // Weaknesses
  const weaknesses = [];
  if (!r.name || !r.email || !r.phone) weaknesses.push('Missing basic contact information');
  if ((r.skills || []).length < 5) weaknesses.push(`Only ${(r.skills||[]).length} skills — aim for at least 8`);
  if ((r.projects || []).length < 2) weaknesses.push('Add more projects to showcase your work');
  if (!(r.certs || []).length) weaknesses.push('No certifications listed — add industry certs');
  if (!(r.internships || []).length) weaknesses.push('No internships — consider adding freelance/volunteer work');
  if (!(r.achievements || []).length) weaknesses.push('No achievements — add hackathons, awards, recognitions');
  if (!r.cgpa) weaknesses.push('CGPA / GPA not mentioned');
  if (weaknesses.length === 0) weaknesses.push('Great job! Resume looks comprehensive.');

  // Suggestions
  const suggestions = [
    score < 50  ? '🔴 Your resume needs significant improvement. Fill all sections.' : null,
    score < 75  ? '🟡 Use quantifiable achievements (e.g., "improved speed by 40%")' : null,
    score >= 75 ? '🟢 Strong resume! Add more keywords from job descriptions.' : null,
    'Tailor your resume keywords to match the specific job description.',
    'Use action verbs: Developed, Implemented, Designed, Led, Optimized.',
    'Keep resume to 1 page for freshers / 2 pages for experienced.',
    'Save resume as PDF to preserve formatting for ATS systems.',
  ].filter(Boolean);

  // Render
  document.getElementById('atsStrengths').innerHTML = strengths.map(s =>
    `<div class="ats-item success">✅ ${s}</div>`).join('');
  document.getElementById('atsWeaknesses').innerHTML = weaknesses.map(w =>
    `<div class="ats-item danger">❌ ${w}</div>`).join('');
  document.getElementById('atsSuggestions').innerHTML = suggestions.map(s =>
    `<div class="ats-item warning">${s}</div>`).join('');
  document.getElementById('atsKeywords').innerHTML = `
    <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:.5rem">
      Found <strong style="color:#10B981">${found.length}</strong> / ${ATS_KEYWORDS.length} keywords
    </p>
    ${found.slice(0,12).map(k => `<span style="display:inline-block;background:rgba(16,185,129,.15);color:#10B981;border:1px solid rgba(16,185,129,.3);padding:.2rem .6rem;border-radius:999px;font-size:.75rem;margin:.15rem .1rem">✓ ${k}</span>`).join('')}
    <div style="margin-top:.75rem">
      <p style="font-size:.8rem;color:var(--text-muted);margin-bottom:.4rem">Missing keywords to consider adding:</p>
      ${missing.slice(0,8).map(k => `<span style="display:inline-block;background:rgba(239,68,68,.1);color:#EF4444;border:1px solid rgba(239,68,68,.25);padding:.2rem .6rem;border-radius:999px;font-size:.75rem;margin:.15rem .1rem">✗ ${k}</span>`).join('')}
    </div>
  `;

  showToast(`ATS Analysis complete! Score: ${score}%`, score >= 75 ? 'success' : 'info');
}