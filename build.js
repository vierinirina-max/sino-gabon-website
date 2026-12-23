const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('src', 'dist', { recursive: true });
const js = ['js/config.js', 'js/i18n/fr.js', 'js/i18n/en.js', 'js/app.js'];
for (const f of js) execFileSync(process.execPath, ['--check', path.join('dist', f)], { stdio: 'inherit' });
const refs = ['index.html', 'js/config.js', 'js/app.js']
  .flatMap(f => fs.readFileSync(path.join('dist', f), 'utf8').match(/\/(?:assets|js|css)\/[\w./-]+\.\w+/g) || []);
const missing = refs.filter(r => !fs.existsSync(path.join('dist', r)));
if (missing.length) { console.error('Fichiers manquants :', missing); process.exit(1); }
console.log('Site construit dans dist/ (' + new Set(refs).size + ' fichiers référencés vérifiés).');
