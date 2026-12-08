import { readFileSync, writeFileSync } from 'node:fs';

// Keep only the contribution calendar. Exclude radar, language pie and counters.
const source = readFileSync('profile-3d-contrib/profile-green.svg', 'utf8');
const blocks = [...source.matchAll(/<g transform="translate\([\d. ]+\)">(?:(?!<\/g>)[\s\S])*?class="cont-(?:(?!<\/g>)[\s\S])*?<\/g>/g)].map(match => match[0]);
if (blocks.length < 350 || blocks.length > 380) throw new Error('Unexpected calendar structure');
const shades = [46, 90, 135, 185, 225];
const css = shades.map((shade, level) =>
  [['top', 1], ['left', 0.78], ['right', 0.58]].map(([side, factor]) => {
    const value = Math.round(shade * factor);
    return '.cont-' + side + '-' + level + '{fill:rgb(' + [value, value, value].join(',') + ')}';
  }).join('')
).join('');
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1240" height="760" viewBox="0 50 1240 760" role="img"><title>GitHub contributions in 3D</title><style>' + css + '</style><rect x="0" y="50" width="1240" height="760" fill="#141414"/>' + blocks.join('') + '</svg>';
if (/radar|gradient|animate/i.test(svg)) throw new Error('Unexpected decorative elements');
writeFileSync('profile-3d-contrib/profile-mono.svg', svg);
