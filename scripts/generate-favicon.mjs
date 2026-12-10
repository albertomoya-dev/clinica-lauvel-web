// Genera los favicons a partir del LV vectorial sin el marco del logo
// (src/assets/images/logo-lv.svg, vectorizado con potrace desde logo-icon-green.png).
//
// - favicon.svg: LV verde de marca; en modo oscuro pasa a blanco para que se lea en
//   pestañas oscuras, igual que el logo de la cabecera sobre las fotos.
// - favicon.ico (16/32/48), favicon.png, favicon-48.png y favicon-192.png: LV verde
//   sobre transparente. Google exige iconos de lado múltiplo de 48 (o SVG).
// - apple-touch-icon.png (180): fondo blanco, porque iOS rellena de negro la transparencia.
//
// En los tamaños pequeños se engorda el trazo para que las serifas no desaparezcan.
//
// Uso: npm run generate-favicon

import { readFile, writeFile } from 'node:fs/promises';

import sharp from 'sharp';

const SRC = 'src/assets/images/logo-lv.svg';
const GREEN = '#49523b';
const DARK_MODE_FILL = '#ffffff';
const PADDING = 0.03;
const TOUCH_ICON_PADDING = 0.16;
const SVG_BOLD = 0.02;

// Grosor extra del trazo, como fracción del alto del LV, según el tamaño en píxeles.
const boldFor = (size) => (size <= 16 ? 0.035 : size <= 32 ? 0.025 : size <= 48 ? 0.015 : 0);

const source = await readFile(SRC, 'utf8');
const [, , glyphWidth, glyphHeight] = source.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
const pathData = source.match(/ d="([^"]+)"/)[1];

const squareViewBox = (padding, bold) => {
  const glyph = Math.max(glyphWidth, glyphHeight) + bold * glyphHeight;
  const side = glyph / (1 - padding * 2);
  const round = (n) => Math.round(n * 10) / 10;
  return [round(-(side - glyphWidth) / 2), round(-(side - glyphHeight) / 2), round(side), round(side)].join(' ');
};

const strokeAttrs = (bold, fill) =>
  bold > 0 ? ` stroke="${fill}" stroke-width="${Math.round(bold * glyphHeight)}" stroke-linejoin="round"` : '';

const renderPng = async (size, { padding = PADDING, background } = {}) => {
  const bold = boldFor(size);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${squareViewBox(padding, bold)}">` +
    `<path fill="${GREEN}" fill-rule="evenodd"${strokeAttrs(bold, GREEN)} d="${pathData}"/></svg>`;
  const icon = sharp(Buffer.from(svg));
  return (background ? icon.flatten({ background }) : icon).png().toBuffer();
};

const faviconSvg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${squareViewBox(PADDING, SVG_BOLD)}">` +
  `<style>path{fill:${GREEN};stroke:${GREEN}}@media (prefers-color-scheme:dark){path{fill:${DARK_MODE_FILL};stroke:${DARK_MODE_FILL}}}</style>` +
  `<path fill-rule="evenodd" stroke-width="${Math.round(SVG_BOLD * glyphHeight)}" stroke-linejoin="round" d="${pathData}"/></svg>\n`;
await writeFile('public/favicon.svg', faviconSvg);

const png48 = await renderPng(48);
await writeFile('public/favicon-48.png', png48);
await writeFile('public/favicon.png', png48);
await writeFile('public/favicon-192.png', await renderPng(192));
await writeFile('public/apple-touch-icon.png', await renderPng(180, { padding: TOUCH_ICON_PADDING, background: '#ffffff' }));

const sizes = [16, 32, 48];
const frames = await Promise.all(sizes.map((size) => renderPng(size)));
const header = Buffer.alloc(6);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(frames.length, 4);
const entries = Buffer.alloc(16 * frames.length);
let offset = 6 + 16 * frames.length;
frames.forEach((png, i) => {
  entries.writeUInt8(sizes[i], i * 16);
  entries.writeUInt8(sizes[i], i * 16 + 1);
  entries.writeUInt16LE(1, i * 16 + 4);
  entries.writeUInt16LE(32, i * 16 + 6);
  entries.writeUInt32LE(png.length, i * 16 + 8);
  entries.writeUInt32LE(offset, i * 16 + 12);
  offset += png.length;
});
await writeFile('public/favicon.ico', Buffer.concat([header, entries, ...frames]));

console.log(
  'Generados: favicon.svg, favicon.ico (16/32/48), favicon.png, favicon-48.png, favicon-192.png, apple-touch-icon.png',
);
