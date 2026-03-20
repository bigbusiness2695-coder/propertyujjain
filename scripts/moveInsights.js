import fs from 'fs';
import path from 'path';

const dir = 'C:/Users/KSHITU/Desktop/Antigraviti/Propertyujjain/src/pages';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    const snippetRegex = /<AIFeaturedSnippet[\s\S]*?\/>/;
    const match = content.match(snippetRegex);

    if (match) {
        const snippetCode = match[0];

        // Remove the snippet from its old position
        content = content.replace(snippetCode, '');

        const wrappedSnippet = `
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    ${snippetCode}
                </div>
            </section>
`;

        let placed = false;
        const possibleFaqAnchors = [
            '{/* FAQ Section */}',
            '{/* FAQs */}',
            '{/* FAQ',
            '<section className="section" aria-labelledby="faq-heading">',
            '<section className="section" aria-labelledby="faqs-heading">'
        ];

        for (const anchor of possibleFaqAnchors) {
            if (content.includes(anchor) && !placed) {
                content = content.replace(anchor, wrappedSnippet + '            ' + anchor);
                placed = true;
            }
        }

        if (!placed) {
            // fallback before </main> or </>
            if (content.includes('</main>')) {
                content = content.replace('</main>', wrappedSnippet + '        </main>');
            } else {
                const endRegex = /(<\/>\s*)$/;
                if (endRegex.test(content)) {
                    content = content.replace(endRegex, wrappedSnippet + '        $1');
                } else {
                    content = content + wrappedSnippet;
                }
            }
        }

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Moved Market Insights in ${file}`);
    }
});
