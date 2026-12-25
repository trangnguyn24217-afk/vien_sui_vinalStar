import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUB_IMG = path.join(ROOT, 'public/images');
const OPT_DIR = path.join(PUB_IMG, 'optimized');
const PUB_MEDIA = path.join(ROOT, 'public/media');

fs.mkdirSync(OPT_DIR, { recursive: true });

function run(cmd, args) {
  execFileSync(cmd, args, { stdio: 'inherit' });
}

function getLqipDataUrl(filePath) {
  const buf = execFileSync('convert', [
    filePath,
    '-resize',
    '24x24>',
    '-strip',
    '-quality',
    '45',
    'webp:-',
  ]);
  return `data:image/webp;base64,${buf.toString('base64')}`;
}

/**
 * Unified cool-studio editorial color grade applied across contextual & macro photography
 * (matches the deep navy + slate studio lighting of the real VINALSTAR bottle photo).
 */
const EDITORIAL_GRADE_ARGS = [
  '-modulate',
  '99,92,100',
  '-sigmoidal-contrast',
  '3.2,48%',
  '-fill',
  '#0B1E47',
  '-colorize',
  '4,4,8',
];

/**
 * Lighter touch for the REAL product bottle photo so box/tube colors and labels stay 100% faithful.
 */
const PRODUCT_CLEAN_ARGS = ['-unsharp', '0x0.75+0.75+0.008'];

function writeResponsivePair({
  id,
  sourceAbs,
  cropArgs,
  width2x,
  height2x,
  width1x,
  height1x,
  gradeArgs,
  qualityAvif = 62,
  qualityWebp = 84,
}) {
  const base2xAvif = path.join(OPT_DIR, `${id}-2x.avif`);
  const base2xWebp = path.join(OPT_DIR, `${id}-2x.webp`);
  const base1xAvif = path.join(OPT_DIR, `${id}-1x.avif`);
  const base1xWebp = path.join(OPT_DIR, `${id}-1x.webp`);

  const tmpMaster = path.join(OPT_DIR, `.__tmp_${id}.png`);

  run('convert', [
    sourceAbs,
    ...cropArgs,
    '-resize',
    `${width2x}x${height2x}^`,
    '-gravity',
    'center',
    '-extent',
    `${width2x}x${height2x}`,
    ...gradeArgs,
    '-strip',
    tmpMaster,
  ]);

  run('convert', [tmpMaster, '-quality', String(qualityWebp), base2xWebp]);
  run('convert', [tmpMaster, '-quality', String(qualityAvif), base2xAvif]);
  run('convert', [
    tmpMaster,
    '-resize',
    `${width1x}x${height1x}!`,
    '-quality',
    String(qualityWebp),
    base1xWebp,
  ]);
  run('convert', [
    tmpMaster,
    '-resize',
    `${width1x}x${height1x}!`,
    '-quality',
    String(qualityAvif),
    base1xAvif,
  ]);

  const blurDataUrl = getLqipDataUrl(base1xWebp);
  fs.unlinkSync(tmpMaster);

  return {
    width: width2x,
    height: height2x,
    width1x,
    src: `/images/optimized/${id}-2x.webp`,
    webpSrcSet: `/images/optimized/${id}-1x.webp ${width1x}w, /images/optimized/${id}-2x.webp ${width2x}w`,
    avifSrcSet: `/images/optimized/${id}-1x.avif ${width1x}w, /images/optimized/${id}-2x.avif ${width2x}w`,
    blurDataUrl,
  };
}

const HERO_ONLY = process.argv.includes('--hero-only');

/**
 * 1. Build clean real-product master without the bottom-right sparkle corner
 * Original vinalstar-product.png is 2336x1752:
 * - Studio wall occupies y: 0..740, horizon line ~y: 745, dark slate floor y: 745..1752
 * - Box + tube + 2 tablets occupy x: 540..1710, y: 265..1655
 */
const productSrc = path.join(PUB_IMG, 'vinalstar-product.png');
const cleanProductTmp = path.join(OPT_DIR, '.__tmp_product_clean.png');

run('convert', [
  productSrc,
  '(',
  productSrc,
  '-crop',
  '140x140+1940+1550',
  '+repage',
  ')',
  '-geometry',
  '+2145+1550',
  '-compose',
  'over',
  '-composite',
  cleanProductTmp,
]);

/**
 * 2. HERO DESKTOP 16:9 (2560x1440 2x & 1280x720 1x)
 * Seamless pixel-aligned studio cyclorama extension:
 * - Left extension uses exact left edge columns (x=0..380, full 1752px height), stretched horizontally
 *   so the studio wall/table horizon matches to the exact pixel with zero seams!
 * - Top & bottom extension uses pure top wall strip and bottom floor strip so the real bottle+box
 *   occupies ~48-50% of the final 16:9 viewport height with crisp focus and natural shadow.
 */
const heroDesktopTmp = path.join(OPT_DIR, '.__tmp_hero_desktop.png');
const leftExtTmp = path.join(OPT_DIR, '.__tmp_left_ext.png');
const rightExtTmp = path.join(OPT_DIR, '.__tmp_right_ext.png');
const wideRowTmp = path.join(OPT_DIR, '.__tmp_wide_row.png');
const topWallTmp = path.join(OPT_DIR, '.__tmp_top_wall.png');
const botFloorTmp = path.join(OPT_DIR, '.__tmp_bot_floor.png');

// Left extension: take leftmost 360px of real studio, mirror+blend cleanly to 1600px wide x 1752px tall
run('convert', [
  cleanProductTmp,
  '-crop',
  '360x1752+0+0',
  '+repage',
  '-flop',
  '-resize',
  '1600x1752!',
  '-blur',
  '0x3',
  leftExtTmp,
]);

// Right extension: take rightmost 320px of real studio, mirror cleanly to 280px wide x 1752px tall
run('convert', [
  cleanProductTmp,
  '-crop',
  '320x1752+2016+0',
  '+repage',
  '-flop',
  '-resize',
  '280x1752!',
  '-blur',
  '0x3',
  rightExtTmp,
]);

// Stitch horizontally: 1600 + 2336 + 280 = 4216 x 1752 (exact 1:1 horizon alignment!)
run('convert', [
  leftExtTmp,
  cleanProductTmp,
  rightExtTmp,
  '+append',
  wideRowTmp,
]);

// Extend top wall (+380px) and bottom floor (+240px) so total = 4216 x 2372 (exact 16:9!)
// Product height inside 2372 is ~1350px -> wait: 1350/2372 = 57%; let's add +480 top & +320 bottom -> 2552 tall,
// and widen left by +320 -> total 4536 x 2552 (exact 16:9, bottle occupies 50% of viewport height!)
run('convert', [
  leftExtTmp,
  '-resize',
  '1920x1752!',
  leftExtTmp,
]);
run('convert', [
  leftExtTmp,
  cleanProductTmp,
  rightExtTmp,
  '+append',
  wideRowTmp,
]);
// Top wall strip from top 180px of wideRow, stretched vertically to 520px (zero horizon seam!)
run('convert', [
  wideRowTmp,
  '-crop',
  '4536x180+0+0',
  '+repage',
  '-resize',
  '4536x520!',
  '-blur',
  '0x6',
  topWallTmp,
]);
// Bottom floor strip from bottom 70px of wideRow (y=1682..1752 is 100% pure slate floor below the tablets!), flipped so edge pixels match seamlessly
run('convert', [
  wideRowTmp,
  '-crop',
  '4536x70+0+1682',
  '+repage',
  '-flip',
  '-resize',
  '4536x280!',
  '-blur',
  '0x4',
  botFloorTmp,
]);
// Stitch vertically: 520 + 1752 + 280 = 2552 (4536 x 2552 = exact 16:9!)
run('convert', [
  topWallTmp,
  wideRowTmp,
  botFloorTmp,
  '-append',
  ...PRODUCT_CLEAN_ARGS,
  heroDesktopTmp,
]);

const heroDesktop = writeResponsivePair({
  id: 'hero-desktop',
  sourceAbs: heroDesktopTmp,
  cropArgs: [],
  width2x: 2560,
  height2x: 1440,
  width1x: 1280,
  height1x: 720,
  gradeArgs: [],
  qualityAvif: 66,
  qualityWebp: 86,
});

/**
 * 3. HERO MOBILE 4:5 (1080x1350 2x & 540x675 1x)
 * Seamless vertical studio extension from cleanProductTmp:
 * - Crop horizontally centered on box+tube+tablets (2000px wide, full 1752px tall)
 * - Extend pure dark studio wall upward (+660px) and pure slate floor downward (+88px) -> 2000 x 2500 (exact 4:5!)
 */
const heroMobileTmp = path.join(OPT_DIR, '.__tmp_hero_mobile.png');
const mobCenterTmp = path.join(OPT_DIR, '.__tmp_mob_center.png');
const mobTopTmp = path.join(OPT_DIR, '.__tmp_mob_top.png');
const mobBotTmp = path.join(OPT_DIR, '.__tmp_mob_bot.png');

run('convert', [
  cleanProductTmp,
  '-crop',
  '2000x1752+130+0',
  '+repage',
  mobCenterTmp,
]);
run('convert', [
  mobCenterTmp,
  '-crop',
  '2000x180+0+0',
  '+repage',
  '-flip',
  '-resize',
  '2000x660!',
  '-blur',
  '0x6',
  mobTopTmp,
]);
run('convert', [
  mobCenterTmp,
  '-crop',
  '2000x70+0+1682',
  '+repage',
  '-flip',
  '-resize',
  '2000x88!',
  '-blur',
  '0x3',
  mobBotTmp,
]);
run('convert', [
  mobTopTmp,
  mobCenterTmp,
  mobBotTmp,
  '-append',
  ...PRODUCT_CLEAN_ARGS,
  heroMobileTmp,
]);

const heroMobile = writeResponsivePair({
  id: 'hero-mobile',
  sourceAbs: heroMobileTmp,
  cropArgs: [],
  width2x: 1080,
  height2x: 1350,
  width1x: 540,
  height1x: 675,
  gradeArgs: [],
  qualityAvif: 66,
  qualityWebp: 86,
});

// Cleanup intermediate hero temps
for (const f of [
  heroDesktopTmp,
  leftExtTmp,
  rightExtTmp,
  wideRowTmp,
  topWallTmp,
  botFloorTmp,
  heroMobileTmp,
  mobCenterTmp,
  mobTopTmp,
  mobBotTmp,
]) {
  if (fs.existsSync(f)) fs.unlinkSync(f);
}

/**
 * 10 (helper). Social share OG Image (1200x630)
 * Uses the exact seamless hero-desktop composition + crisp rounded white logo badge + "1 viên pha 4 lít"!
 */
function buildOgImage() {
  const ogLogoTmp = path.join(OPT_DIR, '.__tmp_og_logo.png');
  const ogLogoMask = path.join(OPT_DIR, '.__tmp_og_logo_mask.png');
  const ogOut = path.join(PUB_IMG, 'og-vinalstar.jpg');
  const fontBold = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
  const fontRegular = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';

  // Build crisp rounded-rectangle white card holding the real VINALSTAR logo
  run('convert', [
    path.join(PUB_IMG, 'vinalstar-logo.png'),
    '-resize',
    'x62',
    '-bordercolor',
    'white',
    '-border',
    '18x12',
    ogLogoTmp,
  ]);
  const logoDims = execFileSync('identify', ['-format', '%wx%h', ogLogoTmp], {
    encoding: 'utf8',
  }).trim();
  const [lw, lh] = logoDims.split('x').map(Number);

  run('convert', [
    '-size',
    `${lw}x${lh}`,
    'xc:black',
    '-fill',
    'white',
    '-draw',
    `roundrectangle 0,0 ${lw - 1},${lh - 1} 12,12`,
    ogLogoMask,
  ]);

  run('convert', [
    path.join(OPT_DIR, 'hero-desktop-2x.webp'),
    '-resize',
    '1200x630^',
    '-gravity',
    'east',
    '-extent',
    '1200x630',
    // Smooth dark navy directional scrim from left for crisp typography (ZERO seam!)
    '(',
    '-size',
    '760x630',
    'gradient:rgba(7,19,43,0.92)-rgba(7,19,43,0)',
    '-rotate',
    '-90',
    '-resize',
    '760x630!',
    ')',
    '-gravity',
    'west',
    '-compose',
    'over',
    '-composite',
    // Rounded white logo badge
    '(',
    ogLogoTmp,
    ogLogoMask,
    '-alpha',
    'off',
    '-compose',
    'CopyOpacity',
    '-composite',
    ')',
    '-gravity',
    'northwest',
    '-geometry',
    '+68+64',
    '-compose',
    'over',
    '-composite',
    // Turquoise accent rule from real tablet color
    '-fill',
    '#38B6C6',
    '-draw',
    'rectangle 68,188 128,192',
    // Product title
    '-font',
    fontBold,
    '-pointsize',
    '44',
    '-fill',
    '#FFFFFF',
    '-gravity',
    'northwest',
    '-annotate',
    '+68+214',
    'Viên Sủi Nước\nRửa Kính Ô Tô',
    // Required highlight text: "1 viên pha 4 lít"
    '-font',
    fontBold,
    '-pointsize',
    '34',
    '-fill',
    '#56D4E3',
    '-annotate',
    '+68+356',
    '1 viên pha 4 lít',
    // Specification line
    '-font',
    fontRegular,
    '-pointsize',
    '21',
    '-fill',
    '#CBD5E1',
    '-annotate',
    '+68+418',
    '15 viên x 4g  ·  1 lọ pha 60 lít nước sạch',
    '-quality',
    '90',
    '-strip',
    ogOut,
  ]);

  for (const f of [ogLogoTmp, ogLogoMask]) {
    if (fs.existsSync(f)) fs.unlinkSync(f);
  }
}

if (HERO_ONLY) {
  buildOgImage();
  if (fs.existsSync(cleanProductTmp)) fs.unlinkSync(cleanProductTmp);
  // Update heroDesktop & heroMobile blurDataUrls in mediaManifest.ts
  const manifestPath = path.join(ROOT, 'src/constants/mediaManifest.ts');
  let manifestSrc = fs.readFileSync(manifestPath, 'utf8');
  manifestSrc = manifestSrc.replace(
    /("heroDesktop":\s*\{[\s\S]*?"blurDataUrl":\s*")[^"]*(")/,
    `$1${heroDesktop.blurDataUrl}$2`
  );
  manifestSrc = manifestSrc.replace(
    /("heroMobile":\s*\{[\s\S]*?"blurDataUrl":\s*")[^"]*(")/,
    `$1${heroMobile.blurDataUrl}$2`
  );
  fs.writeFileSync(manifestPath, manifestSrc, 'utf8');
  console.log('Rebuilt seamless heroDesktop, heroMobile, and OG 1200x630');
  process.exit(0);
}

/**
 * 4. Story Chapter 1 — Real Product Studio 3:2 (1800x1200 2x, 900x600 1x)
 */
const productStudio = writeResponsivePair({
  id: 'product-studio',
  sourceAbs: cleanProductTmp,
  cropArgs: ['-gravity', 'center', '-crop', '2280x1520+0+60', '+repage'],
  width2x: 1800,
  height2x: 1200,
  width1x: 900,
  height1x: 600,
  gradeArgs: PRODUCT_CLEAN_ARGS,
  qualityAvif: 66,
  qualityWebp: 86,
});

/**
 * 5. Macro 1:1 #1 — REAL turquoise effervescent tablets cropped straight from vinalstar-product.png!
 * In 2336x1752, the 2 real tablets sit around x=1040..1420, y=1470..1670.
 * Cropping a balanced 720x720 centered at x=1220, y=1440 showcases the real turquoise tablets + lower navy box edge with authentic studio texture!
 */
const macroTablet = writeResponsivePair({
  id: 'macro-tablet',
  sourceAbs: cleanProductTmp,
  cropArgs: ['-crop', '760x760+850+992', '+repage'],
  width2x: 1200,
  height2x: 1200,
  width1x: 600,
  height1x: 600,
  gradeArgs: PRODUCT_CLEAN_ARGS,
  qualityAvif: 66,
  qualityWebp: 86,
});

/**
 * 6. Macro 1:1 #2 — Effervescent bubbles (macro-dissolve.jpg, 1376x768 -> square 1:1)
 */
const macroBubbles = writeResponsivePair({
  id: 'macro-bubbles',
  sourceAbs: path.join(PUB_IMG, 'macro-dissolve.jpg'),
  cropArgs: [],
  width2x: 1200,
  height2x: 1200,
  width1x: 600,
  height1x: 600,
  gradeArgs: EDITORIAL_GRADE_ARGS,
});

/**
 * 7. Macro 1:1 #3 — Micro-foam & water droplets on glass (uses/03-bot-sach.webp -> square 1:1)
 */
const macroDroplets = writeResponsivePair({
  id: 'macro-droplets',
  sourceAbs: path.join(PUB_IMG, 'uses/03-bot-sach.webp'),
  cropArgs: [],
  width2x: 1200,
  height2x: 1200,
  width1x: 600,
  height1x: 600,
  gradeArgs: EDITORIAL_GRADE_ARGS,
});

/**
 * 8. Dissolve Story Scroll-Scrubbed Video (clean crop removing burned-in subtitle & sparkle)
 * Source: public/media/vinalstar-demo.mp4, segment 13.20s to 15.10s (1.90s of tablet drop -> splash -> fizz!)
 * All-keyframe (-g 1), muted (-an), faststart, clean cool-studio color grade.
 */
const dissolveVideoOut = path.join(PUB_MEDIA, 'vinalstar-dissolve-scroll.mp4');
run('ffmpeg', [
  '-y',
  '-v',
  'error',
  '-ss',
  '13.22',
  '-t',
  '1.88',
  '-i',
  path.join(PUB_MEDIA, 'vinalstar-demo.mp4'),
  '-vf',
  'crop=960:640:160:0,scale=1200:800:flags=lanczos,eq=contrast=1.04:saturation=0.92',
  '-an',
  '-c:v',
  'libx264',
  '-preset',
  'medium',
  '-crf',
  '20',
  '-g',
  '1',
  '-keyint_min',
  '1',
  '-pix_fmt',
  'yuv420p',
  '-movflags',
  '+faststart',
  dissolveVideoOut,
]);

// Extract clean 3:2 poster frame from mid-dissolve for SSR / reduced-motion / instant load
const dissolvePosterTmp = path.join(OPT_DIR, '.__tmp_dissolve_poster.png');
run('ffmpeg', [
  '-y',
  '-v',
  'error',
  '-ss',
  '0.95',
  '-i',
  dissolveVideoOut,
  '-frames:v',
  '1',
  dissolvePosterTmp,
]);

const dissolvePoster = writeResponsivePair({
  id: 'dissolve-poster',
  sourceAbs: dissolvePosterTmp,
  cropArgs: [],
  width2x: 1500,
  height2x: 1000,
  width1x: 750,
  height1x: 500,
  gradeArgs: [],
});
fs.unlinkSync(dissolvePosterTmp);

/**
 * 9. Contextual 3:2 photos (unified editorial grade, 2x Retina 1440x960 + 1x 720x480)
 */
const contextSpecs = [
  ['context-windshield', path.join(PUB_IMG, 'uses/01-kinh-lai.webp')],
  ['context-window-mirror', path.join(PUB_IMG, 'uses/02-cua-so-guong.webp')],
  ['context-wiper', path.join(PUB_IMG, 'uses/04-can-gat.webp')],
  ['context-foam', path.join(PUB_IMG, 'uses/03-bot-sach.webp')],
  ['context-rain-pass', path.join(PUB_IMG, 'hero-suv-rain.jpg')],
  ['context-dusty-road', path.join(PUB_IMG, 'dusty-road.jpg')],
  ['context-sun-glare', path.join(PUB_IMG, 'sun-glare.jpg')],
  ['step-1', path.join(PUB_IMG, 'steps/step-1.webp')],
  ['step-2', path.join(PUB_IMG, 'steps/step-2.webp')],
  ['step-3', path.join(PUB_IMG, 'steps/step-3.webp')],
  ['before-photo', path.join(PUB_IMG, 'before-after/01-before.webp')],
  ['after-photo', path.join(PUB_IMG, 'before-after/01-after.webp')],
];

const contextAssets = {};
for (const [id, srcAbs] of contextSpecs) {
  contextAssets[id] = writeResponsivePair({
    id,
    sourceAbs: srcAbs,
    cropArgs: [],
    width2x: 1440,
    height2x: 960,
    width1x: 720,
    height1x: 480,
    gradeArgs: EDITORIAL_GRADE_ARGS,
  });
}

/**
 * 10. Social share OG Image (1200x630)
 * Real VINALSTAR product photo + real VINALSTAR logo + "1 viên pha 4 lít" on deep packaging navy canvas!
 */
const ogBgTmp = path.join(OPT_DIR, '.__tmp_og_bg.png');
const ogProdTmp = path.join(OPT_DIR, '.__tmp_og_prod.png');
const ogMaskTmp = path.join(OPT_DIR, '.__tmp_og_mask.png');
const ogLogoTmp = path.join(OPT_DIR, '.__tmp_og_logo.png');
const ogOut = path.join(PUB_IMG, 'og-vinalstar.jpg');

// Base 1200x630 matching packaging dark studio slate-navy
run('convert', [
  '-size',
  '1200x630',
  'radial-gradient:#132B5E-#07132B',
  ogBgTmp,
]);

// Scale real product cleanly (height 590, width 787) and soft-blend left edge
run('convert', [cleanProductTmp, '-resize', 'x590', ogProdTmp]);

run('convert', [
  '-size',
  '787x590',
  'xc:white',
  '(',
  '-size',
  '220x590',
  'gradient:black-white',
  ')',
  '-gravity',
  'west',
  '-compose',
  'multiply',
  '-composite',
  '(',
  '-size',
  '787x50',
  'gradient:black-white',
  ')',
  '-gravity',
  'north',
  '-compose',
  'multiply',
  '-composite',
  '(',
  '-size',
  '787x50',
  'gradient:white-black',
  ')',
  '-gravity',
  'south',
  '-compose',
  'multiply',
  '-composite',
  ogMaskTmp,
]);

// Prepare clean white badge for the real VINALSTAR logo
run('convert', [
  path.join(PUB_IMG, 'vinalstar-logo.png'),
  '-resize',
  'x68',
  '-bordercolor',
  'white',
  '-border',
  '18x12',
  ogLogoTmp,
]);

const fontBold = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf';
const fontRegular = '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf';

run('convert', [
  ogBgTmp,
  '(',
  ogProdTmp,
  ogMaskTmp,
  '-alpha',
  'off',
  '-compose',
  'CopyOpacity',
  '-composite',
  ')',
  '-gravity',
  'east',
  '-geometry',
  '+0+20',
  '-compose',
  'over',
  '-composite',
  // Subtle left dark scrim for guaranteed crisp typography legibility
  '(',
  '-size',
  '640x630',
  'gradient:rgba(7,19,43,0.88)-rgba(7,19,43,0)',
  '-rotate',
  '-90',
  '-resize',
  '640x630!',
  ')',
  '-gravity',
  'west',
  '-compose',
  'over',
  '-composite',
  // Place real VINALSTAR logo top-left
  ogLogoTmp,
  '-gravity',
  'northwest',
  '-geometry',
  '+68+64',
  '-compose',
  'over',
  '-composite',
  // Accent line
  '-fill',
  '#38B6C6',
  '-draw',
  'rectangle 68,200 132,204',
  // Main product title
  '-font',
  fontBold,
  '-pointsize',
  '44',
  '-fill',
  '#FFFFFF',
  '-gravity',
  'northwest',
  '-annotate',
  '+68+226',
  'Viên Sủi Nước\nRửa Kính Ô Tô',
  // Required phrase: "1 viên pha 4 lít"
  '-font',
  fontBold,
  '-pointsize',
  '34',
  '-fill',
  '#56D4E3',
  '-annotate',
  '+68+366',
  '1 viên pha 4 lít',
  // Supporting specification line
  '-font',
  fontRegular,
  '-pointsize',
  '22',
  '-fill',
  '#CBD5E1',
  '-annotate',
  '+68+430',
  '15 viên x 4g  ·  1 lọ pha 60 lít nước sạch',
  '-quality',
  '90',
  '-strip',
  ogOut,
]);

// Also update video-poster.webp to use clean dissolve poster
run('convert', [
  path.join(OPT_DIR, 'dissolve-poster-1x.webp'),
  '-resize',
  '1280x720^',
  '-gravity',
  'center',
  '-extent',
  '1280x720',
  path.join(PUB_IMG, 'video-poster.webp'),
]);

// Cleanup remaining temps
for (const f of [cleanProductTmp, ogBgTmp, ogProdTmp, ogMaskTmp, ogLogoTmp]) {
  if (fs.existsSync(f)) fs.unlinkSync(f);
}

// Write typed manifest with blur placeholders and responsive srcSets
const manifest = {
  heroDesktop,
  heroMobile,
  productStudio,
  macroTablet,
  macroBubbles,
  macroDroplets,
  dissolvePoster,
  contextWindshield: contextAssets['context-windshield'],
  contextWindowMirror: contextAssets['context-window-mirror'],
  contextWiper: contextAssets['context-wiper'],
  contextFoam: contextAssets['context-foam'],
  contextRainPass: contextAssets['context-rain-pass'],
  contextDustyRoad: contextAssets['context-dusty-road'],
  contextSunGlare: contextAssets['context-sun-glare'],
  step1: contextAssets['step-1'],
  step2: contextAssets['step-2'],
  step3: contextAssets['step-3'],
  beforePhoto: contextAssets['before-photo'],
  afterPhoto: contextAssets['after-photo'],
};

const tsOut = `// Auto-generated responsive Retina 2x/1x AVIF & WebP asset manifest with LQIP blur placeholders.
export interface ResponsiveImageAsset {
  width: number;
  height: number;
  width1x: number;
  src: string;
  webpSrcSet: string;
  avifSrcSet: string;
  blurDataUrl: string;
}

export const MEDIA_MANIFEST = ${JSON.stringify(manifest, null, 2)} as const satisfies Record<string, ResponsiveImageAsset>;
`;

fs.writeFileSync(path.join(ROOT, 'src/constants/mediaManifest.ts'), tsOut, 'utf8');
console.log('Generated all responsive AVIF/WebP 2x/1x assets, dissolve scroll clip, OG 1200x630, and mediaManifest.ts');
