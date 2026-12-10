const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');

for (const language of ['es', 'eu', 'en']) {
  const file = path.join(root, 'assets', `header-${language}.svg`);
  let svg = fs.readFileSync(file, 'utf8');
  if (!svg.includes('id="avatarClip"')) {
    svg = svg.replace('</defs>', '<clipPath id="avatarClip"><circle cx="1025" cy="160" r="130"/></clipPath></defs>');
    svg = svg.replace(/(<image xlink:href="data:image\/png;base64,[^"]+")/, '$1 clip-path="url(#avatarClip)"');
    fs.writeFileSync(file, svg);
  }
}
