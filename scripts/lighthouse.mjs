import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import lighthouse from 'lighthouse';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const output = process.env.LIGHTHOUSE_OUTPUT || 'docs/qa/lighthouse';
const port = Number(process.env.LIGHTHOUSE_PORT) || 9337;
const pages = {
  home: '/tr', sector: '/tr/sektorler/rayli-sistemler', catalog: '/tr/urunler',
  product: '/tr/urunler/piston-marin', rfq: '/tr/teklif-al',
};
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ args: [`--remote-debugging-port=${port}`] });
const results = [];
try {
  for (const [name, path] of Object.entries(pages)) {
    const { lhr } = await lighthouse(new URL(path, base).href, {
      port, logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    if (lhr.runtimeError) throw new Error(lhr.runtimeError.message);
    const scores = Object.fromEntries(Object.values(lhr.categories).map(({ id, score }) => [id, score === null ? null : Math.round(score * 100)]));
    const result = { name, path, scores,
      lcp: Math.round(lhr.audits['largest-contentful-paint'].numericValue),
      cls: Number(lhr.audits['cumulative-layout-shift'].numericValue.toFixed(3)),
      tbt: Math.round(lhr.audits['total-blocking-time'].numericValue),
      throttlingMethod: lhr.configSettings.throttlingMethod, throttling: lhr.configSettings.throttling,
      userAgent: lhr.environment.hostUserAgent, lighthouseVersion: lhr.lighthouseVersion,
      timestamp: lhr.fetchTime, unscoredOrFailed: Object.values(lhr.categories).flatMap(({ auditRefs }) => auditRefs)
        .filter(({ id }) => lhr.audits[id]?.score !== null && lhr.audits[id]?.score !== 1)
        .map(({ id }) => id) };
    results.push(result);
    await writeFile(`${output}/${name}.json`, JSON.stringify(lhr) + '\n');
    console.log(name, scores, result.lcp, result.cls);
  }
  await writeFile(`${output}/summary.json`, JSON.stringify(results, null, 2) + '\n');
} finally {
  await browser.close();
}
