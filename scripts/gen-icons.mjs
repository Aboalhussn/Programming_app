// Generates every app icon from public/icon.svg (the master art): `npm run icons`
// - PWA: public/icons/icon-192.png, icon-512.png, maskable-512.png, apple-touch-icon.png
// - In-app logo: src/assets/app-icon.svg
// - Android (Capacitor): resources/icon-only.png, icon-foreground.png, icon-background.png, splash.png, splash-dark.png
//   consumed in CI by `npx capacitor-assets generate --android`
import sharp from 'sharp';
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';

const master = readFileSync('public/icon.svg', 'utf8');
const EMBLEM_START = master.indexOf('<!-- emblem -->');
const END = master.lastIndexOf('</svg>');
const head = master.slice(0, EMBLEM_START);
const emblem = master.slice(EMBLEM_START, END);
const scaled = (s) => `<g transform="translate(512 512) scale(${s}) translate(-512 -512)">${emblem}</g>`;

// full-bleed square (no rounded clip) with the emblem inside the maskable safe zone
const fullBleed = (s) => head.replace('rx="228"', 'rx="0"') + scaled(s) + '</svg>';
// adaptive-icon foreground: emblem only, transparent background
const bgStart = head.indexOf('<g clip-path="url(#sq)">');
const defsOnly = head.slice(0, bgStart);
const foreground = (s) => defsOnly + scaled(s) + '</svg>';
const background = head.replace('rx="228"', 'rx="0"') + '</svg>';

const png = (svg, size, file) => sharp(Buffer.from(svg), { density: 144 }).resize(size, size).png().toFile(file);

mkdirSync('public/icons', { recursive: true });
mkdirSync('resources', { recursive: true });
mkdirSync('src/assets', { recursive: true });
copyFileSync('public/icon.svg', 'src/assets/app-icon.svg');
writeFileSync('public/icons/maskable.svg', fullBleed(0.78));

await png(master, 192, 'public/icons/icon-192.png');
await png(master, 512, 'public/icons/icon-512.png');
await png(fullBleed(0.78), 512, 'public/icons/maskable-512.png');
await png(fullBleed(0.86), 180, 'public/icons/apple-touch-icon.png');
await png(fullBleed(0.86), 1024, 'resources/icon-only.png');
await png(foreground(0.6), 1024, 'resources/icon-foreground.png');
await png(background, 1024, 'resources/icon-background.png');

// splash screens: centered rounded icon on the app background
const icon600 = await sharp(Buffer.from(master), { density: 144 }).resize(600, 600).png().toBuffer();
for (const [file, bg] of [
  ['resources/splash.png', '#EEF4FF'],
  ['resources/splash-dark.png', '#070F24'],
]) {
  await sharp({ create: { width: 2732, height: 2732, channels: 4, background: bg } })
    .composite([{ input: icon600, gravity: 'center' }])
    .png()
    .toFile(file);
}
console.log('icons generated');
