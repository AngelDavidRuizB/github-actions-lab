// Script de build: copia src/ a dist/ y genera un manifest.json
// con metadata útil para verificar el artifact en CI.

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const files = fs.readdirSync(srcDir);
for (const file of files) {
  fs.copyFileSync(path.join(srcDir, file), path.join(distDir, file));
}

const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));

const manifest = {
  version: pkg.version,
  buildTime: new Date().toISOString(),
  files,
  nodeVersion: process.version
};

fs.writeFileSync(
  path.join(distDir, 'manifest.json'),
  JSON.stringify(manifest, null, 2)
);

console.log('Build completado');
console.log(`  versión:     ${manifest.version}`);
console.log(`  archivos:    ${files.join(', ')}`);
console.log(`  nodeVersion: ${manifest.nodeVersion}`);
console.log(`  destino:     ${distDir}`);
