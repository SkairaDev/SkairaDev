const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const items = [
  ['csharp', 'C#'], ['dotnet', '.NET'], ['sql-server', 'SQL Server'], ['java', 'Java'],
  ['javascript', 'JavaScript'], ['git', 'Git'], ['home-assistant', 'Home Assistant'], ['wordpress', 'WordPress']
];

for (const [key, label] of items) {
  const raw = fs.readFileSync(path.join(root, 'assets', 'tech', `${key}.svg`), 'utf8');
  const viewBox = (raw.match(/viewBox="([^"]+)/) || [null, '0 0 128 128'])[1].split(/\s+/).map(Number);
  const inner = raw.replace(/^[\s\S]*?>/, '').replace(/<\/svg>\s*$/, '');
  const rootFill = (raw.match(/fill="([^"]+)/) || [null, null])[1];
  const sx = 64 / viewBox[2];
  const sy = 64 / viewBox[3];
  const fontSize = label.length > 11 ? 12 : 14;
  const inheritedFill = rootFill ? ` fill="${rootFill}"` : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="132" viewBox="0 0 132 132"><rect x="2" y="2" width="128" height="128" rx="20" fill="#21152F" stroke="#8B5CF6" stroke-width="2"/><g transform="translate(34 12) scale(${sx} ${sy})"${inheritedFill}>${inner}</g><text x="66" y="99" text-anchor="middle" fill="#F5F3FF" font-family="Arial,sans-serif" font-size="${fontSize}" font-weight="700">${label}</text></svg>`;
  fs.writeFileSync(path.join(root, 'assets', 'ui', `tech-${key}.svg`), svg);
}
