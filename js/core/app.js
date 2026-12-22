const BF = window.BF || {};
BF.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    BF.router.init();
  },
  applyTheme() {
    let t = BF.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = BF.storage.getSettings(); s.theme = theme; BF.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    BF.storage.saveItems([
      { id: 'i1', name: 'Sample Entry 1', category: 'demo', status: 'active', notes: 'Demo data for BoardForge' },
      { id: 'i2', name: 'Sample Entry 2', category: 'demo', status: 'active', notes: '' }
    ]);
    BF.storage.saveLogs([
      { id: 'l1', title: 'Sample log entry', date: new Date().toISOString().slice(0,10), notes: 'Loaded from sample' }
    ]);
    BF.utils.toast('Sample data loaded', 'success');
    BF.router.navigate('dashboard');
  }
};
window.BF = BF;
