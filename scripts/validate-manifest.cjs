const fs = require('fs');
const path = require('path');

const manifestPath = path.resolve(__dirname, '../extension/manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const required = ['manifest_version', 'name', 'version', 'permissions', 'background', 'action'];
for (const field of required) {
  if (!manifest[field]) {
    console.error('Missing required field:', field);
    process.exit(1);
  }
}

if (manifest.manifest_version !== 3) {
  console.error('manifest_version must be 3');
  process.exit(1);
}

const permissions = manifest.permissions || [];
if (!permissions.includes('activeTab')) {
  console.error('Missing activeTab permission');
  process.exit(1);
}
if (!permissions.includes('scripting')) {
  console.error('Missing scripting permission');
  process.exit(1);
}

const hostPerms = manifest.host_permissions || [];
if (hostPerms.includes('<all_urls>')) {
  console.error('host_permissions contains <all_urls> - not allowed');
  process.exit(1);
}

if (manifest.content_scripts && manifest.content_scripts.length > 0) {
  for (const cs of manifest.content_scripts) {
    if (cs.matches && cs.matches.includes('<all_urls>')) {
      console.error('content_scripts contains <all_urls> - not allowed');
      process.exit(1);
    }
  }
}

// Injected scripts are self-contained, so pages never need to load extension files.
if (manifest.web_accessible_resources) {
  console.error('web_accessible_resources exposes extension files to websites - not allowed');
  process.exit(1);
}

if (!manifest.background || manifest.background.service_worker !== 'background.js') {
  console.error('Missing or incorrect background service worker');
  process.exit(1);
}
if (manifest.background.type !== 'module') {
  console.error('background.type must be module');
  process.exit(1);
}

if (!manifest.action || !manifest.action.default_popup) {
  console.error('Missing action.default_popup');
  process.exit(1);
}

console.log('✓ Manifest validation passed');
