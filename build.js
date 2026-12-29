const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const output = path.join(root, 'dist');
const siteFiles = ['index.html', 'style.css', 'app.js', 'curriculum.js', 'extra-lessons.js'];

fs.mkdirSync(output, { recursive: true });
for (const file of siteFiles) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}

console.log(`Built ${siteFiles.length} static files into dist/`);
