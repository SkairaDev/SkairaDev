const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const headerOld = [
  'M0 245 C190 180 260 290 450 220 S760 170 930 245 S1120 290 1200 205',
  'M0 220 C190 290 260 180 450 245 S760 290 930 205 S1120 170 1200 245',
  'M0 275 C180 235 300 315 480 260 S780 215 950 275 S1110 300 1200 255',
  'M0 255 C180 300 300 215 480 275 S780 315 950 255 S1110 235 1200 275'
];
const headerNew = [
  'M0 285 C190 235 260 320 450 270 S760 225 930 285 S1120 320 1200 245',
  'M0 270 C190 320 260 235 450 285 S760 320 930 245 S1120 225 1200 285',
  'M0 305 C180 270 300 330 480 290 S780 255 950 305 S1110 330 1200 275',
  'M0 285 C180 330 300 270 480 305 S780 330 950 275 S1110 255 1200 305'
];

for (const language of ['es', 'eu', 'en']) {
  const file = path.join(root, 'assets', `header-${language}.svg`);
  let svg = fs.readFileSync(file, 'utf8');
  headerOld.forEach((value, index) => { svg = svg.replaceAll(value, headerNew[index]); });
  fs.writeFileSync(file, svg);
}

const footerFile = path.join(root, 'assets', 'ui', 'footer.svg');
let footer = fs.readFileSync(footerFile, 'utf8');
footer = footer.replace('height="180" viewBox="0 0 1200 180"', 'height="210" viewBox="0 0 1200 210"');
const footerOld = [
  'M0 94 C180 35 300 135 480 78 S780 34 960 94 S1110 125 1200 60',
  'M0 64 C180 135 300 35 480 94 S780 135 960 60 S1110 34 1200 94',
  'M0 122 C180 78 300 160 480 112 S780 75 960 122 S1110 145 1200 105',
  'M0 105 C180 160 300 78 480 122 S780 145 960 105 S1110 75 1200 122'
];
const footerNew = [
  'M0 155 C180 125 300 190 480 155 S780 125 960 155 S1110 190 1200 135',
  'M0 140 C180 190 300 125 480 155 S780 190 960 135 S1110 125 1200 155',
  'M0 180 C180 150 300 205 480 175 S780 145 960 180 S1110 210 1200 160',
  'M0 165 C180 205 300 150 480 180 S780 210 960 160 S1110 145 1200 180'
];
footerOld.forEach((value, index) => { footer = footer.replaceAll(value, footerNew[index]); });
fs.writeFileSync(footerFile, footer);
