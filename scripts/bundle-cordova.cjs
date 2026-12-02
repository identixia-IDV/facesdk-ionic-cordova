const esbuild = require('esbuild');
const fs = require('fs');
esbuild.buildSync({
  entryPoints: ['dist/esm/index.js'],
  bundle: true,
  format: 'iife',
  globalName: 'IdentixiaFaceSdkModule',
  outfile: 'www/plugin.js',
  platform: 'browser',
});
const shim = `var IdentixiaFaceSdk = IdentixiaFaceSdkModule.IdentixiaFaceSdk || IdentixiaFaceSdkModule.default;
module.exports = IdentixiaFaceSdk;
`;
fs.appendFileSync('www/plugin.js', '\n' + shim);
