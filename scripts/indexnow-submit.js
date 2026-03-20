/**
 * IndexNow Submission Script
 * Submits URLs to IndexNow API (Bing/Yandex — fast indexing)
 *
 * SETUP:
 * 1. Go to https://www.bing.com/indexnow/getstarted
 * 2. Generate an API key
 * 3. Replace INDEXNOW_KEY below with your key
 * 4. Place <key>.txt file at https://propertyujjain.com/<key>.txt
 * 5. Run: node scripts/indexnow-submit.js
 *
 * Run after deploying new content to get fast Bing/Yandex indexing.
 * Google picks up URLs from your sitemap + IndexNow signals.
 */

const INDEXNOW_KEY = 'REPLACE_WITH_YOUR_KEY'; // Get from bing.com/indexnow
const HOST = 'propertyujjain.com';

// URLs to submit — add new pages here after each deployment
const urlsToSubmit = [
    // Core pages
    'https://propertyujjain.com/',
    'https://propertyujjain.com/property-for-sale-ujjain',
    'https://propertyujjain.com/plot-for-sale-ujjain',
    'https://propertyujjain.com/house-for-sale-ujjain',
    'https://propertyujjain.com/flat-for-sale-ujjain',
    'https://propertyujjain.com/commercial-property-ujjain',

    // Programmatic SEO — top areas
    'https://propertyujjain.com/plots-in/nanakheda',
    'https://propertyujjain.com/plots-in/freeganj',
    'https://propertyujjain.com/plots-in/dewas-road',
    'https://propertyujjain.com/plots-in/indore-road',
    'https://propertyujjain.com/plots-in/mahakal-area',
    'https://propertyujjain.com/houses-in/nanakheda',
    'https://propertyujjain.com/houses-in/freeganj',
    'https://propertyujjain.com/houses-in/dewas-road',
    'https://propertyujjain.com/houses-in/indore-road',
    'https://propertyujjain.com/flats-in/nanakheda',
    'https://propertyujjain.com/flats-in/freeganj',
    'https://propertyujjain.com/flats-in/indore-road',
    'https://propertyujjain.com/commercial-property-in/nanakheda',
    'https://propertyujjain.com/commercial-property-in/freeganj',

    // Rates & market
    'https://propertyujjain.com/ujjain-property-rates',
    'https://propertyujjain.com/ujjain-plot-rates',
    'https://propertyujjain.com/ujjain-real-estate-market-report-2026',
    'https://propertyujjain.com/ujjain-property-price-prediction-2030',
    'https://propertyujjain.com/best-areas-to-invest-in-ujjain',
];

async function submitToIndexNow() {
    if (INDEXNOW_KEY === 'REPLACE_WITH_YOUR_KEY') {
        console.error('❌ Set your IndexNow API key first. Get one at https://www.bing.com/indexnow/getstarted');
        process.exit(1);
    }

    const payload = {
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
        urlList: urlsToSubmit,
    };

    console.log(`📤 Submitting ${urlsToSubmit.length} URLs to IndexNow...`);

    try {
        const response = await fetch('https://api.indexnow.org/indexnow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify(payload),
        });

        if (response.ok || response.status === 202) {
            console.log(`✅ IndexNow: ${urlsToSubmit.length} URLs submitted successfully (HTTP ${response.status})`);
        } else {
            const body = await response.text();
            console.error(`❌ IndexNow error: HTTP ${response.status} — ${body}`);
        }
    } catch (err) {
        console.error('❌ Network error:', err.message);
    }
}

submitToIndexNow();
