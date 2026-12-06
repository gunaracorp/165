/* eslint-disable @typescript-eslint/no-require-imports */
const sharp = require('/home/z/my-project/node_modules/sharp');
const fs = require('fs');

const files = ['banner', 'sanad-flow', 'architecture', 'wave', 'divider'];
(async () => {
  fs.mkdirSync('/tmp/render-svg', { recursive: true });
  for (const f of files) {
    const p = `/home/z/my-project/assets/readme/${f}.svg`;
    // XML validity check
    const s = fs.readFileSync(p, 'utf8');
    // basic sanity: balanced tags via sharp render attempt
    await sharp(p, { density: 96 }).png().toFile(`/tmp/render-svg/${f}.png`);
    console.log('rendered', f, fs.statSync(`/tmp/render-svg/${f}.png`).size, 'bytes');
  }
  console.log('ALL OK');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
