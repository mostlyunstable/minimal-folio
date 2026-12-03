// Builds public/og.png: the preview card shown when the site link is shared
// (LinkedIn, WhatsApp, X, Slack...). Run again after changing the name, headline or photo:
//   node scripts/og-image.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const W = 1200;
const H = 630;

const sans = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const mono = "Menlo, 'SF Mono', monospace";

// Pixel frame around the desk art, same stepped corners as on the site.
const art = { x: 700, y: 175, w: 440, h: 292, px: 4 };
const step = (x, y, w, h, p) =>
  [
    [x + 2 * p, y], [x + w - 2 * p, y], [x + w - 2 * p, y + p], [x + w - p, y + p],
    [x + w - p, y + 2 * p], [x + w, y + 2 * p], [x + w, y + h - 2 * p], [x + w - p, y + h - 2 * p],
    [x + w - p, y + h - p], [x + w - 2 * p, y + h - p], [x + w - 2 * p, y + h], [x + 2 * p, y + h],
    [x + 2 * p, y + h - p], [x + p, y + h - p], [x + p, y + h - 2 * p], [x, y + h - 2 * p],
    [x, y + 2 * p], [x + p, y + 2 * p], [x + p, y + p], [x + 2 * p, y + p],
  ].map((pt) => pt.join(',')).join(' ');

const fw = art.w + 2 * art.px;
const fh = art.h + 2 * art.px;
const fx = art.x - art.px;
const fy = art.y - art.px;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="100%" height="100%" fill="#1b1b1b"/>
  <rect x="0" y="0" width="${W}" height="1" fill="#2c2c2a"/>

  <text x="148" y="92" font-family="${sans}" font-size="26" font-weight="600" fill="#ececea" letter-spacing="-0.4">Mayank Kumar</text>
  <text x="148" y="122" font-family="${mono}" font-size="17" fill="#9a9a97">AI Engineer &amp; Developer</text>

  <g font-family="${sans}" font-weight="500" font-size="71" letter-spacing="-2.4">
    <text x="72" y="262" fill="#ececea">I build things.</text>
    <text x="72" y="344" fill="#ececea">I automate <tspan fill="#4a4a48">things.</tspan></text>
    <text x="72" y="426" fill="#363635">I make ideas work.</text>
  </g>

  <g font-family="${mono}" font-size="17" fill="#9a9a97">
    <text x="72" y="560"><tspan fill="#8fd17a">●</tspan>  Freelancing · AI tools and automations</text>
    <text x="${W - 60}" y="560" text-anchor="end" fill="#6b6b69">Greater Noida, India</text>
  </g>

  <polygon points="${step(fx + 4, fy + 4, fw, fh, art.px)}" fill="#000" fill-opacity="0.55"/>
  <polygon points="${step(fx, fy, fw, fh, art.px)}" fill="#8a8a86"/>
</svg>`;

// Round avatar.
const avatarSize = 56;
const avatar = await sharp(`${root}public/me.jpg`)
  .resize(avatarSize, avatarSize)
  .composite([
    {
      input: Buffer.from(
        `<svg width="${avatarSize}" height="${avatarSize}"><circle cx="${avatarSize / 2}" cy="${avatarSize / 2}" r="${avatarSize / 2}"/></svg>`,
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

// First frame of the desk GIF, corners cut to match the frame.
const p = art.px;
const innerMask = `<svg width="${art.w}" height="${art.h}"><polygon points="${[
  [p, 0], [art.w - p, 0], [art.w - p, p], [art.w, p], [art.w, art.h - p], [art.w - p, art.h - p],
  [art.w - p, art.h], [p, art.h], [p, art.h - p], [0, art.h - p], [0, p], [p, p],
].map((pt) => pt.join(',')).join(' ')}"/></svg>`;
const desk = await sharp(`${root}public/desk.gif`, { pages: 1 })
  .resize(art.w, art.h, { kernel: 'nearest' })
  .composite([{ input: Buffer.from(innerMask), blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(Buffer.from(svg))
  .composite([
    { input: avatar, left: 72, top: 70 },
    { input: desk, left: art.x, top: art.y },
  ])
  .png({ compressionLevel: 9 })
  .toFile(`${root}public/og.png`);

console.log('wrote public/og.png');
