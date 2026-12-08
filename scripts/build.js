import fs from 'fs';
import path from 'path';

const siteDir = path.resolve('_site');
if (fs.existsSync(siteDir)) {
  fs.rmSync(siteDir, { recursive: true, force: true });
}
fs.mkdirSync(siteDir, { recursive: true });

// Copy static project files and folders if they exist
['index.html', 'css', 'js', 'assets'].forEach(item => {
  if (fs.existsSync(item)) {
    fs.cpSync(item, path.join(siteDir, item), { recursive: true });
  }
});

// Copy Three.js modules required by importmap (including three.core.js)
const threeBuildSrc = path.resolve('node_modules/three/build');
const threeBuildDest = path.join(siteDir, 'node_modules/three/build');
if (fs.existsSync(threeBuildSrc)) {
  fs.mkdirSync(path.dirname(threeBuildDest), { recursive: true });
  fs.cpSync(threeBuildSrc, threeBuildDest, { recursive: true });
}

const threeJsmSrc = path.resolve('node_modules/three/examples/jsm');
const threeJsmDest = path.join(siteDir, 'node_modules/three/examples/jsm');
if (fs.existsSync(threeJsmSrc)) {
  fs.mkdirSync(path.dirname(threeJsmDest), { recursive: true });
  fs.cpSync(threeJsmSrc, threeJsmDest, { recursive: true });
}

console.log('Build completed successfully for _site');
