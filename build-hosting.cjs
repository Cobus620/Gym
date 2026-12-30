// Run from a clean checkout with firebase deploy --only hosting --project rise-gym-tracker
const fs = require('node:fs');
const path = require('node:path');
process.chdir(__dirname);
const worker = fs.readFileSync('service-worker.js', 'utf8');
const files = new Set(['admin/index.html','admin/admin.js','admin/admin.css','admin/manifest.webmanifest','service-worker.js', 'verify.html', 'verify.js', 'account-action.html', 'Inter-LICENSE.txt']);
// Reuse the offline asset lists without executing the service worker.
for (const prefix of ['const APP_SHELL = [', 'const wallpaperUrls = new Set([']) {
  const list = worker.split(prefix)[1]?.split(']')[0];
  if (!list) throw Error('Missing asset list ' + prefix);
  for (const url of JSON.parse('[' + list.trim().replace(/,$/, '') + ']')) {
    if (url === './') continue;
    if (!/^\.\/(?:shop\/|backgrounds\/)?[\w-]+\.(?:html|css|js|webmanifest|woff2|webp|svg|png|ico|wav)(?:\?v=\d+)?$/.test(url))
      throw Error('Unexpected asset ' + url);
    files.add(url.slice(2).split('?')[0]);
  }
}
for (const name of ['index.html','app.js','manifest.webmanifest',...files]) {
  if (!files.has(name) || !fs.lstatSync(name).isFile() || fs.realpathSync(name) !== path.resolve(name))
    throw Error('Invalid public file ' + name);
}
fs.rmSync('dist', {recursive:true, force:true});
for (const name of files) {
  const dest = path.join('dist', name);
  fs.mkdirSync(path.dirname(dest), {recursive:true});
  fs.copyFileSync(name, dest);
}
// A distinct entry point avoids stale index pages in already installed apps.
fs.copyFileSync('dist/index.html','dist/reset.html');
console.log('ASCND Hosting files:', files.size+1);
