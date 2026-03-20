const fs = require('fs');
const housePath = 'src/pages/HouseForSale.jsx';
const lines = fs.readFileSync(housePath, 'utf-8').split('\n');
const newLines = lines.slice(0, 219);
newLines.push(
    '            {/* ── MARKET INSIGHTS SECTION ── */}',
    '            <section className="section" aria-labelledby="market-insights-heading">',
    '                <div className="container" style={{ padding: \'0 16px\' }}>',
    '                    <AIFeaturedSnippet',
    '                        heading="Market Insights: Independent Houses & Villas (2026)"',
    '                        content="Ujjain\'s independent housing market is recording unprecedented demand from high-net-worth local families and NRIs seeking outright, freehold land ownership in mature, fully-developed civic zones like Vasant Vihar and Sethi Nagar."',
    '                        keyFacts={[',
    '                            "Land Appreciation: Independent homes in Ujjain compound at 15-22% YoY strictly due to underlying land value.",',
    '                            "Premium Corridors: 4BHK luxury villas on Indore Road routinely cross the ₹1.5 Crore valuation mark.",',
    '                            "Spiritual Proximity: Bungalows within 2 km of Mahakal Lok command massive premiums for homestay conversion.",',
    '                            "Vastu Compliance: 90% of new independent home buyers heavily prioritize East and North-facing structures."',
    '                        ]}',
    '                    />',
    '                </div>',
    '            </section>',
    '',
    '            {/* FAQs */}',
    '            <section className="section" style={{ background: \'var(--background)\' }}>',
    '                <div className="container">',
    '                    <h2 style={{ textAlign: \'center\', marginBottom: \'14px\' }}>FAQs — Houses for Sale in Ujjain</h2>',
    '                    <div className="accent-line" style={{ margin: \'0 auto 36px\' }} />',
    '                    <div style={{ display: \'flex\', flexDirection: \'column\', gap: \'16px\' }}>',
    '                        {faqs.map((faq, i) => (',
    '                            <div key={i} className="card" style={{ borderLeft: \'3px solid var(--accent)\' }}>',
    '                                <div className="card-body" style={{ padding: \'clamp(14px,2vw,22px)\' }}>',
    '                                    <h3 style={{ fontSize: \'0.98rem\', marginBottom: \'10px\', color: \'white\' }}>{faq.q}</h3>',
    '                                    <p style={{ color: \'#94a3b8\', lineHeight: \'1.75\', margin: 0, fontSize: \'0.9rem\' }}>{faq.a}</p>',
    '                                </div>',
    '                            </div>',
    '                        ))}',
    '                    </div>',
    '                </div>',
    '            </section>',
    ''
);
newLines.push(...lines.slice(438));
fs.writeFileSync(housePath, newLines.join('\n'), 'utf-8');
console.log('Fixed HouseForSale.jsx');

const flatPath = 'src/pages/FlatForSale.jsx';
const flatLines = fs.readFileSync(flatPath, 'utf-8').split('\n');
const fixedFlatLines = [...flatLines.slice(0, 266), ...flatLines.slice(275)];
fs.writeFileSync(flatPath, fixedFlatLines.join('\n'), 'utf-8');
console.log('Fixed FlatForSale.jsx');
