import fs from 'fs';
import path from 'path';

// Manual import of static data structures to prevent ES module resolution issues in vanilla Node.
// We replicate the minimal necessary structure of areas and colonies to generate correct slugs.

const areas = [
  { slug: 'nanakheda' },
  { slug: 'freeganj' },
  { slug: 'dewas-road' },
  { slug: 'agar-road' },
  { slug: 'mahakal-area' },
  { slug: 'sethi-nagar' },
  { slug: 'indore-road' },
  { slug: 'nagziri' },
  { slug: 'sanwer-road' },
  { slug: 'daudkhedi' },
  { slug: 'rishi-nagar' },
];

const colonies = [
  { slug: 'nanakheda-main-property-ujjain' },
  { slug: 'alaknanda-nagar-property-ujjain' },
  { slug: 'vasant-vihar-property-ujjain' },
  { slug: 'mahesh-vihar-property-ujjain' },
  { slug: 'tirupati-vista-park-colony-ujjain' },
  { slug: 'tirupati-crystal-premium-ujjain' },
  { slug: 'tirupati-silicon-city-ujjain' },
  { slug: 'tirupati-infinity-ujjain' },
  { slug: 'tirupati-nirvana-city-ujjain' },
  { slug: 'tirupati-emerald-park-ujjain' },
  { slug: 'tirupati-royal-park-ujjain' },
  { slug: 'tirupati-vistara-ujjain' },
  { slug: 'tirupati-town-ujjain' },
  { slug: 'tirupati-casa-green-ujjain' },
  { slug: 'tirupati-silicon-city-extension-ujjain' },
  { slug: 'tirupati-dreams-e-block-ujjain' },
  { slug: 'rishi-nagar-property-ujjain' },
  { slug: 'sindhi-colony-property-ujjain' },
  { slug: 'sethi-nagar-property-ujjain' },
  { slug: 'indira-nagar-property-ujjain' },
  { slug: 'ved-nagar-property-ujjain' },
  { slug: 'kanipura-property-ujjain' },
  { slug: 'adarsh-nagar-dewas-road-property-ujjain' },
  { slug: 'nagziri-property-ujjain' },
  { slug: 'daudkhedi-property-ujjain' },
  { slug: 'pandyakhedi-property-ujjain' },
  { slug: 'sandipani-nagar-property-ujjain' },
  { slug: 'lalpur-property-ujjain' },
  { slug: 'jawahar-nagar-property-ujjain' },
  { slug: 'abhilasha-colony-property-ujjain' },
  { slug: 'jiwankhedi-property-ujjain' },
  { slug: 'agar-kota-road-property-ujjain' },
  { slug: 'malipura-property-ujjain' },
  { slug: 'barnagar-property-ujjain' },
  { slug: 'begambagh-property-ujjain' },
];

const domain = 'https://propertyujjain.com';

// Define core static routes
const staticRoutes = [
  '',
  '/property-for-sale-ujjain',
  '/plot-for-sale-ujjain',
  '/house-for-sale-ujjain',
  '/flat-for-sale-ujjain',
  '/commercial-property-ujjain',
  '/colonies-in-ujjain',
  '/premium-colonies-in-ujjain',
  '/growing-colonies-in-ujjain',
  '/tirupati-colonies-in-ujjain',
  '/new-township-colonies-in-ujjain',
  '/ujjain-property-rates',
  '/ujjain-plot-rates',
  '/ujjain-house-rates',
  '/ujjain-flat-rates',
  '/property-price-trend-ujjain-2020-2026',
  '/colonisers-in-ujjain',
  '/top-colonisers-in-ujjain',
  '/township-projects-in-ujjain',
  '/new-projects-in-ujjain',
  '/rera-approved-projects-in-ujjain',
  '/sell-property-ujjain',
  '/sell-plot-in-ujjain',
  '/sell-house-in-ujjain',
  '/sell-commercial-property-in-ujjain',
  '/post-property-requirement-ujjain',
  '/property-dealers-ujjain',
  '/real-estate-agents-in-ujjain',
  '/best-property-broker-in-ujjain',
  '/construction-services-ujjain',
  '/house-construction-in-ujjain',
  '/building-contractors-in-ujjain',
  '/architects-in-ujjain',
  '/interior-designers-in-ujjain',
  '/ujjain-real-estate-market-report-2026',
  '/is-ujjain-good-for-property-investment',
  '/ujjain-property-price-prediction-2030',
  '/best-areas-to-invest-in-ujjain',
  '/property-verification-checklist-ujjain',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/disclaimer',
  '/sitemap',
  '/blog',
];

function addUrl(xmlParts, loc, lastmod, changefreq, priority) {
  xmlParts.push('  <url>');
  xmlParts.push(`    <loc>${loc}</loc>`);
  xmlParts.push(`    <lastmod>${lastmod}</lastmod>`);
  xmlParts.push(`    <changefreq>${changefreq}</changefreq>`);
  xmlParts.push(`    <priority>${priority}</priority>`);
  xmlParts.push('  </url>');
}

function generateSitemapXml() {
  const today = new Date().toISOString().split('T')[0];
  const xmlParts = [];

  xmlParts.push('<?xml version="1.0" encoding="UTF-8"?>');
  xmlParts.push('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');

  // Static routes
  for (const route of staticRoutes) {
    const priority = route === '' ? '1.0' : '0.8';
    const changefreq = route === '' ? 'daily' : 'weekly';
    addUrl(xmlParts, `${domain}${route}`, today, changefreq, priority);
  }

  // Area routes (+ rates)
  for (const area of areas) {
    addUrl(xmlParts, `${domain}/areas/${area.slug}`, today, 'weekly', '0.9');
    addUrl(xmlParts, `${domain}/areas/${area.slug}/rates`, today, 'weekly', '0.7');
  }

  // Colony routes
  for (const colony of colonies) {
    addUrl(xmlParts, `${domain}/colonies/${colony.slug}`, today, 'monthly', '0.8');
  }

  xmlParts.push('</urlset>');
  return { xml: `${xmlParts.join('\n')}\n`, today };
}

function writeIfPossible(outPath, xml) {
  try {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, xml);
    return true;
  } catch {
    return false;
  }
}

function main() {
  const { xml } = generateSitemapXml();
  const publicPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
  const distPath = path.resolve(process.cwd(), 'dist', 'sitemap.xml');

  const wrotePublic = writeIfPossible(publicPath, xml);

  // Dist may not exist yet depending on build order. Writing is still safe.
  const wroteDist = writeIfPossible(distPath, xml);

  const totalUrls = staticRoutes.length + (areas.length * 2) + colonies.length;
  if (wrotePublic) console.log(`OK: sitemap written to ${publicPath}`);
  if (wroteDist) console.log(`OK: sitemap written to ${distPath}`);
  console.log(`OK: total URLs ${totalUrls}`);
}

main();

