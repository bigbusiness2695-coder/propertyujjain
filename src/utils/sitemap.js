import { areas } from '../data/areas';
import { colonies } from '../data/colonies';

export function generateSitemap() {
    const baseUrl = 'https://propertyujjain.com';

    const urls = [
        // Pillar Pages
        { loc: '/', priority: '1.0', changefreq: 'weekly' },
        { loc: '/house-for-sale-ujjain', priority: '0.9', changefreq: 'daily' },
        { loc: '/plot-for-sale-ujjain', priority: '0.9', changefreq: 'daily' },
        { loc: '/sell-property-ujjain', priority: '0.8', changefreq: 'weekly' },
        { loc: '/ujjain-property-rates', priority: '0.8', changefreq: 'weekly' },
        { loc: '/contact', priority: '0.7', changefreq: 'monthly' },

        // Area Pages (Level 2 Silos)
        ...areas.map(area => ({
            loc: `/areas/${area.slug}`,
            priority: '0.8',
            changefreq: 'weekly'
        })),

        // Colony Pages (Level 3 Silos)
        ...colonies.map(colony => ({
            loc: `/colonies/${colony.slug}`,
            priority: '0.7',
            changefreq: 'weekly'
        }))
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${baseUrl}${url.loc}</loc>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
  </url>`).join('\n')}
</urlset>`;

    return sitemap;
}

// For static generation (can be called during build)
export function saveSitemap() {
    const sitemap = generateSitemap();
    console.log('Generated Sitemap:\n', sitemap);
    return sitemap;
}
