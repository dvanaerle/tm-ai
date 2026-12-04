// Screenshots of a live product at 2x, driven by a JSON config (used from references/bento/images.md).
// Usage: node capture.mjs <config.json>
//
// The config ("out" is relative to the config file; "settle" in ms, default 3000; "locale", default en-GB):
// {
//   "out": "<dir>/assets/screens",
//   "dismiss": "#CybotCookiebotDialogBodyButtonDecline",
//   "hide": "#CybotCookiebotDialog, .chat-widget",
//   "shots": [
//     { "name": "desktop", "url": "https://example.com/app", "viewport": [1440, 900] },
//     { "name": "mobile", "url": "https://example.com/app", "viewport": [390, 844], "mobile": true },
//     { "name": "drawer", "url": "https://example.com/app", "viewport": [1440, 1000],
//       "steps": [{ "click": "main [role=radio]" }, { "click": "role=button[name=/Next/]" }, { "click": "role=button[name=/overview/i]" }],
//       "element": "dialog[open]" }
//   ]
// }
// "steps" run in order: "click" (with "force"), "fill" with "value", then "wait" in ms (default 2500).
// "element" screenshots that one element instead of the viewport.
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { playwright } from '../lib.mjs';

const configPath = resolve(process.argv[2]);
const config = JSON.parse(readFileSync(configPath, 'utf8'));
const out = resolve(dirname(configPath), config.out || '.');
mkdirSync(out, { recursive: true });
const { chromium } = await playwright();
const browser = await chromium.launch();

for (const shot of config.shots) {
  const [width, height] = shot.viewport || [1440, 900];
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: !!shot.mobile, hasTouch: !!shot.mobile, ignoreHTTPSErrors: true, locale: config.locale || 'en-GB' });
  const page = await ctx.newPage();
  try {
    await page.goto(shot.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (config.dismiss) await page.locator(config.dismiss).first().click({ timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(config.settle ?? 3000);
    if (config.hide) await page.addStyleTag({ content: `${config.hide} { display: none !important; }` });
    for (const step of shot.steps || []) {
      if (step.click) await page.locator(step.click).first().click({ timeout: 10000, force: !!step.force });
      if (step.fill) await page.locator(step.fill).first().fill(step.value ?? '');
      await page.waitForTimeout(step.wait ?? 2500);
    }
    const target = shot.element ? page.locator(shot.element).first() : page;
    await target.screenshot({ path: join(out, `${shot.name}.png`) });
    console.log('ok', shot.name);
  } catch (e) {
    console.log('failed', shot.name, e.message.split('\n')[0]);
  }
  await ctx.close();
}
await browser.close();
