import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());
const dryRun = process.argv.includes('--dry-run');
const queue = dryRun && process.argv[3] ? process.argv[3] : `content/daily-queue/${date}.json`;
if (!existsSync(queue)) throw new Error(`No reviewed two-guide batch is ready for ${date}.`);
const guides = JSON.parse(readFileSync(queue, 'utf8'));
if (!Array.isArray(guides) || guides.length !== 2) throw new Error('The daily batch must contain exactly two guides.');
const locales = { '': 'en', 'es/': 'es', 'pt-br/': 'pt-BR', 'ar/': 'ar' };
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const routes = new Set();
const images = new Set();
let publishedCount = 0;
for (const guide of guides) {
  const {prefix, lang, slug, product, label, title, source, sections} = guide;
  if (!Object.hasOwn(locales, prefix) || lang !== locales[prefix] || !slugPattern.test(slug) || !slugPattern.test(product)) {
    throw new Error('Invalid guide locale or product route.');
  }
  const market = new URL(source);
  if (market.protocol !== 'https:' || !guide.citation?.trim()) throw new Error(`Missing terminology reference for ${slug}.`);
  const productPage = readFileSync(`${prefix}products/${product}.html`, 'utf8');
  const currentName = productPage.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1].trim()
    .replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&lt;', '<');
  if (!currentName || currentName !== label || !title.toLowerCase().includes(label.toLowerCase())) {
    throw new Error(`Review the current product name for ${slug}. The product page says "${currentName}".`);
  }
  if (!guide.desc?.trim() || !guide.intro?.trim() || !Array.isArray(sections) || sections.length < 2 ||
    sections.some(section => !Array.isArray(section) || section.length !== 2 || section.some(text => typeof text !== 'string' || !text.trim()))) {
    throw new Error(`Incomplete guide ${slug}.`);
  }
  const route = `${prefix}articles/field-guides/${slug}.html`;
  const image = `assets/articles/${slug}.webp`;
  if (routes.has(route) || images.has(image) || !existsSync(image)) throw new Error(`Missing or duplicate article asset for ${slug}.`);
  if (existsSync(route)) {
    const published = readFileSync(route, 'utf8');
    if (!published.includes(`property="article:published_time" content="${date}"`)) {
      throw new Error(`Article URL has already been used: ${route}.`);
    }
    publishedCount++;
  }
  routes.add(route);
  images.add(image);
}
if (publishedCount === 2) {
  console.log(`Both guides for ${date} are already published.`);
} else {
  if (publishedCount !== 0) throw new Error(`Found a partial batch for ${date}.`);
  console.log(`${dryRun ? 'Would publish' : 'Publishing'} two guides for ${date}:\n${[...routes].join('\n')}`);
  if (!dryRun) execFileSync(process.execPath, ['scripts/build-dec21-guides.mjs', queue, date], {stdio: 'inherit'});
}
