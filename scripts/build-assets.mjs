import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const publicDir = resolve(process.cwd(), 'public');
const imagesDir = resolve(publicDir, 'images');
mkdirSync(imagesDir, { recursive: true });

const profileSrc = resolve(process.cwd(), 'src/images/profile.png');
const meta = await sharp(profileSrc).metadata();
console.log(`Source profile.png: ${meta.width}x${meta.height}`);

// Detect the exact outer boundary of the gold ring so circular clipping never shows black corners.
const { data, info } = await sharp(profileSrc)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

let minX = info.width;
let maxX = 0;
let minY = info.height;
let maxY = 0;

for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const idx = (y * info.width + x) * info.channels;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    // Gold/bright pixels have elevated luminance
    if (r > 60 || g > 50 || b > 40) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

const boxW = maxX - minX + 1;
const boxH = maxY - minY + 1;
// Inset slightly (4px) so the outer edge of the resized WebP sits solidly inside the gold ring.
const inset = Math.round(Math.min(boxW, boxH) * 0.005);
const side = Math.min(boxW, boxH) - inset * 2;
const left = Math.round(minX + (boxW - side) / 2);
const top = Math.round(minY + (boxH - side) / 2);
console.log(`Gold ring bounds: (${minX},${minY})-(${maxX},${maxY}) -> square crop ${left},${top} ${side}x${side}`);

const croppedBuffer = await sharp(profileSrc)
  .extract({ left, top, width: side, height: side })
  .toBuffer();

for (const size of [400, 640, 800]) {
  // Apply circular alpha mask so corners are truly transparent on any background.
  const circleMask = Buffer.from(
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff" />
    </svg>`,
  );

  const outPath = resolve(imagesDir, `profile-${size}.webp`);
  await sharp(croppedBuffer)
    .resize(size, size, { fit: 'cover' })
    .ensureAlpha()
    .composite([{ input: circleMask, blend: 'dest-in' }])
    .webp({ quality: 86, alphaQuality: 90, effort: 6 })
    .toFile(outPath);

  const outMeta = await sharp(outPath).metadata();
  console.log(`Wrote ${outPath} (${outMeta.width}x${outMeta.height})`);
}

// Generate crisp PNG favicons/PWA icons matching favicon.svg
const iconSvg = (size) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="${size}" height="${size}">
    <rect width="512" height="512" rx="112" fill="#080808" />
    <circle cx="256" cy="256" r="196" fill="#080808" stroke="#FFC400" stroke-width="26" />
    <text x="256" y="314" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="168" font-weight="700" letter-spacing="-6" fill="#F5F3EC">AV</text>
  </svg>`,
);

await sharp(iconSvg(192)).png({ compressionLevel: 9 }).toFile(resolve(publicDir, 'icon-192.png'));
await sharp(iconSvg(512)).png({ compressionLevel: 9 }).toFile(resolve(publicDir, 'icon-512.png'));
console.log('Wrote public/icon-192.png and public/icon-512.png');

// Generate 1200x630 OG card using the real cropped circular portrait
const portraitSize = 360;
const portraitMask = Buffer.from(
  `<svg width="${portraitSize}" height="${portraitSize}" viewBox="0 0 ${portraitSize} ${portraitSize}">
    <circle cx="${portraitSize / 2}" cy="${portraitSize / 2}" r="${portraitSize / 2}" fill="#fff" />
  </svg>`,
);
const ogPortrait = await sharp(croppedBuffer)
  .resize(portraitSize, portraitSize, { fit: 'cover' })
  .ensureAlpha()
  .composite([{ input: portraitMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

const ogBackgroundSvg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <radialGradient id="glow" cx="79%" cy="50%" r="42%">
        <stop offset="0%" stop-color="#FFC400" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#080808" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="#080808" />
    <rect width="1200" height="630" fill="url(#glow)" />
    <rect x="0" y="0" width="1200" height="6" fill="#FFC400" />
    <rect x="64" y="64" width="1072" height="502" rx="28" fill="none" stroke="#252420" stroke-width="1.5" />

    <text x="116" y="182" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="1.5" fill="#FFC400">FULL STACK DEVELOPER · .NET CORE &amp; ANGULAR</text>
    <text x="116" y="274" font-family="Helvetica Neue, Arial, sans-serif" font-size="82" font-weight="700" letter-spacing="-2.5" fill="#F5F3EC">Abhay Verma</text>
    <text x="116" y="340" font-family="Helvetica Neue, Arial, sans-serif" font-size="27" font-weight="400" fill="#ABA698">5+ years building enterprise apps in .NET Core,</text>
    <text x="116" y="378" font-family="Helvetica Neue, Arial, sans-serif" font-size="27" font-weight="400" fill="#ABA698">Angular &amp; SQL Server · Python, GenAI &amp; Agentic AI</text>

    <line x1="116" y1="432" x2="680" y2="432" stroke="#252420" stroke-width="1.5" />
    <text x="116" y="480" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="700" fill="#F5F3EC">96% accuracy</text>
    <text x="116" y="508" font-family="Helvetica Neue, Arial, sans-serif" font-size="16" fill="#918C7E">GenAI PDF pipeline</text>

    <text x="346" y="480" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="700" fill="#F5F3EC">Claude Certified</text>
    <text x="346" y="508" font-family="Helvetica Neue, Arial, sans-serif" font-size="16" fill="#918C7E">Anthropic Associate</text>

    <text x="580" y="480" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="700" fill="#F5F3EC">Noida, India</text>
    <text x="580" y="508" font-family="Helvetica Neue, Arial, sans-serif" font-size="16" fill="#918C7E">vermaabhay734.github.io/abhay</text>
  </svg>`,
);

await sharp(ogBackgroundSvg)
  .composite([{ input: ogPortrait, left: 740, top: 135 }])
  .png({ compressionLevel: 9 })
  .toFile(resolve(publicDir, 'og-card.png'));

console.log('Wrote public/og-card.png (1200x630)');
