const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const avatar = `data:image/png;base64,${fs.readFileSync(path.join(root, 'assets', 'branding', 'Skaira_Avatar_Original.png')).toString('base64')}`;

for (const language of ['es', 'eu', 'en']) {
  const file = path.join(root, 'assets', `header-${language}.svg`);
  const svg = fs.readFileSync(file, 'utf8').replace(/xlink:href="[^"]+Skaira_Avatar_Original\.png"/, `xlink:href="${avatar}"`);
  fs.writeFileSync(file, svg);
}
