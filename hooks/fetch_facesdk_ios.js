#!/usr/bin/env node
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const root = path.join(__dirname, '..');
const script = path.join(root, 'ios', 'Scripts', 'fetch_facesdk_ios.sh');
if (!fs.existsSync(path.join(root, 'ios', 'Frameworks', 'facefullsdk.xcframework'))) {
  const r = spawnSync('bash', [script], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status || 1);
}
