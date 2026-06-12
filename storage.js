// ============================================================
// storage.js — localStorage helpers
// ============================================================

const Storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem('cf_' + key)); }
    catch { return null; }
  },
  set(key, val) {
    try { localStorage.setItem('cf_' + key, JSON.stringify(val)); return true; }
    catch { return false; }
  },
  remove(key) { localStorage.removeItem('cf_' + key); },
  getResume()    { return this.get('resume') || {}; },
  saveResume(d)  { return this.set('resume', d); },
  getSettings()  { return this.get('settings') || { dark: true, accent: '#4F46E5', anim: true, particles: true }; },
  saveSettings(s){ return this.set('settings', s); },
  getVersions()  { return this.get('versions') || []; },
  saveVersions(v){ return this.set('versions', v); },
  clearAll() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('cf_'));
    keys.forEach(k => localStorage.removeItem(k));
  }
};