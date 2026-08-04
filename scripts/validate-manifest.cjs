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

// Validate web_accessible_resources.
// Under the on-demand injection model (activeTab + scripting, no declared
// content_scripts) the injected scripts load their assets on whatever tab the
// user activated. That target origin is unknown at load time, so web_accessible_resources
// must declare <all_urls> matches for injection to work on any page. The field is part
// of the permission-model promise and must be checked like host_permissions/content_scripts.
const war = manifest.web_accessible_resources;
if (!Array.isArray(war) || war.length === 0) {
  console.error('Missing web_accessible_resources - required for on-demand injection');
  process.exit(1);
}
for (const entry of war) {
  if (!entry || !Array.isArray(entry.resources) || entry.resources.length === 0) {
    console.error('web_accessible_resources entry must have a non-empty resources array');
    process.exit(1);
  }
  if (!entry.matches || !Array.isArray(entry.matches) || entry.matches.length === 0) {
    console.error('web_accessible_resources entry must have a non-empty matches array');
    process.exit(1);
  }
  if (!entry.matches.includes('<all_urls>')) {
    console.error('web_accessible_resources matches must include <all_urls> for on-demand injection on any page');
    process.exit(1);
  }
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
