'use strict';
function auditManifest(manifest) {
  if (!manifest || typeof manifest !== 'object') return ['Manifest must be an object'];
  const issues = [];
  if (manifest.manifest_version !== 3) issues.push('Only Manifest V3 is supported');
  for (const key of ['name', 'version']) if (!manifest[key] || typeof manifest[key] !== 'string') issues.push('Missing ' + key);
  const permissions = [...(manifest.permissions || []), ...(manifest.host_permissions || [])];
  if (permissions.includes('<all_urls>')) issues.push('Requests access to every website');
  for (const permission of ['cookies', 'webRequest', 'debugger']) if (permissions.includes(permission)) issues.push('Review broad permission: ' + permission);
  if (/unsafe-eval/.test(JSON.stringify(manifest.content_security_policy || ''))) issues.push('CSP allows unsafe-eval');
  return issues;
}
if (require.main === module) {
  const fs = require('node:fs');
  try {
    if (!process.argv[2]) throw new Error('Usage: node index.js manifest.json');
    const issues = auditManifest(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
    if (issues.length) { console.log('Review findings:'); issues.forEach(x => console.log('- ' + x)); }
    else console.log('No findings.');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { auditManifest };
