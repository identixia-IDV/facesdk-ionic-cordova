#!/usr/bin/env node
/**
 * Attempts to add facesdk-ios SPM (IdentixiaFaceEngine + IdentixiaFaceUI @ 1.3.0) to the Cordova iOS app.
 * Requires: gem install xcodeproj (macOS + Xcode). On failure, follow README manual steps.
 */
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

module.exports = function (context) {
  const platforms = context.opts.cordova?.platforms || context.opts.platforms || [];
  if (!platforms.includes('ios')) return;

  const projectRoot = context.opts.projectRoot;
  const iosDir = path.join(projectRoot, 'platforms', 'ios');
  if (!fs.existsSync(iosDir)) return;

  const rubyScript = path.join(__dirname, '..', 'ios', 'Scripts', 'add_facesdk_ios_spm.rb');
  if (!fs.existsSync(rubyScript)) return;

  const r = spawnSync('ruby', [rubyScript, iosDir], { stdio: 'inherit' });
  if (r.status !== 0) {
    console.warn(
      '[identixia-facesdk-cordova] SPM auto-setup skipped or failed. ' +
        'Add https://github.com/identixia-IDV/facesdk-ios.git @ 1.3.0 (IdentixiaFaceEngine + IdentixiaFaceUI) in Xcode.',
    );
  }
};