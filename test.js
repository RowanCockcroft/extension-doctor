'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { auditManifest } = require('./index');
test('accepts a minimal MV3 manifest', () => assert.deepEqual(auditManifest({ manifest_version: 3, name: 'Demo', version: '1.0' }), []));
test('flags broad host access', () => assert.ok(auditManifest({ manifest_version: 3, name: 'Demo', version: '1.0', host_permissions: ['<all_urls>'] }).some(x => x.includes('every website'))));
test('rejects MV2', () => assert.ok(auditManifest({ manifest_version: 2 }).includes('Only Manifest V3 is supported')));
