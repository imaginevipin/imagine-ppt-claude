import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';
import { spawn } from 'node:child_process';

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const root = process.cwd();
const outDir = resolve(root, 'experiment/outputs');
const tmpDir = resolve(root, '.tmp-pdf-export');

const printCss = `
<style id="pdf-export-print-css">
@page { size: 1920px 1080px; margin: 0; }
@media print {
  html, body {
    width: 1920px !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: visible !important;
    background: #fff !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  .deck-wrapper, #deck {
    position: static !important;
    width: 1920px !important;
    height: auto !important;
    transform: none !important;
    transform-origin: top left !important;
  }
  .slide {
    display: flex !important;
    position: relative !important;
    top: auto !important;
    left: auto !important;
    width: 1920px !important;
    height: 1080px !important;
    break-after: page !important;
    page-break-after: always !important;
    overflow: hidden !important;
  }
  .slide:last-child {
    break-after: auto !important;
    page-break-after: auto !important;
  }
  .nav, .nav-controls {
    display: none !important;
  }
}
</style>`;

function run(command, args) {
  return new Promise((resolveProcess, reject) => {
    const child = spawn(command, args, { stdio: 'inherit' });
    child.on('error', reject);
    child.on('close', code => {
      if (code === 0) {
        resolveProcess();
      } else {
        reject(new Error(`${basename(command)} exited with code ${code}`));
      }
    });
  });
}

async function exportDeck(htmlPath) {
  const sourcePath = resolve(root, htmlPath);
  const source = await readFile(sourcePath, 'utf8');
  const printable = source.replace('</head>', `${printCss}\n</head>`);
  const tmpHtml = join(tmpDir, `${basename(htmlPath, '.html')}.print.html`);
  const pdfPath = resolve(dirname(sourcePath), `${basename(htmlPath, '.html')}.pdf`);

  await writeFile(tmpHtml, printable, 'utf8');

  await run(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--allow-file-access-from-files',
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=10000',
    `--print-to-pdf=${pdfPath}`,
    '--print-to-pdf-no-header',
    `file://${tmpHtml}`,
  ]);

  return pdfPath;
}

await mkdir(tmpDir, { recursive: true });

const decks = [
  'experiment/outputs/brief-1-v2.html',
  'experiment/outputs/brief-1-v3.html',
];

for (const deck of decks) {
  const pdf = await exportDeck(deck);
  console.log(`Exported ${pdf}`);
}
