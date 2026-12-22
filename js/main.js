document.addEventListener('DOMContentLoaded', () => {
  BF.router.register('dashboard', el => BF.modules.dashboard.render(el));
  BF.router.register('items', el => BF.modules.items.render(el));
  BF.router.register('logs', el => BF.modules.logs.render(el));
  BF.router.register('settings', el => BF.modules.settings.render(el));
  BF.app.init();
});
