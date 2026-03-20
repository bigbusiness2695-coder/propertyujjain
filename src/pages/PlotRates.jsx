import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, CheckCircle, ArrowRight, TrendingUp, MapPin, Shield } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';

const plotRates = [
    { area: 'Freeganj', range: '₹22,485–30,000', size: '500–2,400 sqft', type: 'VIP Commercial Center' },
    { area: 'Nanakheda', range: '₹12,871–23,148', size: '1,000–3,600 sqft', type: 'VIP Residential / Gated' },
    { area: 'Mahakal Area', range: '₹7,000–15,000', size: '500–1,800 sqft', type: 'VIP Heritage & Hospitality' },
    { area: 'Rishi Nagar (Ext)', range: '₹9,000–13,500', size: '1,000–3,000 sqft', type: 'VIP Residential NA' },
    { area: 'Dewas Road', range: '₹5,500–10,000', size: '1,200–5,000 sqft', type: 'Premium Township Growth' },
    { area: 'Indore Road', range: '₹5,500–9,000', size: '1,500–7,200 sqft', type: 'Premium Pre-Metro Commuter' },
    { area: 'Mahananda Nagar', range: '₹6,000–8,000', size: '900–2,400 sqft', type: 'Established Premium' },
    { area: 'Daudkhedi', range: '₹2,608–5,948', size: '1,200–3,600 sqft', type: 'Common Emerging Bypass' },
    { area: 'Sanwer Road (Lalpur)', range: '₹2,400–3,750', size: '1,200–5,000 sqft', type: 'Common Developing Suburban' },
    { area: 'Ujjain Outer Ring', range: '₹1,200–2,000', size: 'Large / Agricultural', type: 'Common Future Boundary' },
];

const faqs = [
    { q: 'What is the exact plot rate in Ujjain in 2026?', a: 'Plot rates in Ujjain vary widely by location. In 2026, prices range from ₹1,200/sqft on the Outer Ring to ₹9,000+/sqft near the Mahakal Area. A standard residential plot in Nanakheda typically costs ₹3,500–5,500/sqft, while entry-level plots on Agar Road start from around ₹1,800/sqft.' },
    { q: 'Which area has the most affordable land and plot rates in Ujjain?', a: 'The Ujjain Outer Ring (₹1,200–2,000/sqft), Badnagar Road (₹1,600–2,500/sqft), and Makdon Road (₹1,500–2,400/sqft) offer the lowest plot prices in the city. These areas suit investors with a 5–7 year horizon who want to hold land while surrounding infrastructure develops.' },
    { q: 'Why are Mahakal Area plot rates so expensive?', a: 'Mahakal Area plot rates range from ₹7,000 to ₹9,000/sqft, driven by the demand created by the Mahakal Lok Corridor. Over 3 crore visitors come to Ujjain annually, which has generated strong commercial and hospitality demand within a 2 km radius of the temple, pushing up land prices.' },
    { q: 'Are Ujjain plot rates increasing faster than other cities?', a: 'Ujjain plot rates have risen 18–35% across key corridors since 2022, with overall market revenue growth of 10.52% year-on-year. Infrastructure spending ahead of Simhastha 2028 and the proposed Indore-Ujjain Metro are the main drivers of this appreciation.' },
    { q: 'What is the difference between an approved and unapproved plot in Ujjain?', a: 'A TNCP and RERA-approved plot has clear title, bank loan eligibility, and confirmed infrastructure like roads and drainage. Unapproved plots (often sold as agricultural land) are cheaper but carry legal risks, may require lengthy approval processes before construction, and are difficult to finance through banks.' },
    { q: 'How does the proposed Ujjain Metro affect plot rates?', a: 'The proposed Indore-Ujjain Metro has increased buyer interest along Indore Road and NH-52. Plots in this corridor have seen 25–30% appreciation over the last 18 months, as investors from both cities look to secure land near proposed station locations before prices adjust further.' },
    { q: 'What is the Collector Guideline or Circle Rate in Ujjain?', a: 'The Collector Guideline is the minimum property valuation set by the Madhya Pradesh government for stamp duty calculation. In Ujjain, actual market rates are typically 15–40% above the official guideline values, particularly in high-demand areas like Nanakheda and Freeganj.' },
    { q: 'Can NRIs invest in Ujjain residential plots?', a: 'NRIs with a valid Indian Passport or OCI card can legally purchase residential and commercial plots in Ujjain. NRIs are not permitted to buy agricultural land without specific RBI approval.' },
    { q: 'Is it better to buy a plot from a coloniser or an individual resale?', a: 'Buying from a RERA-registered coloniser gives you new infrastructure (roads, drainage, utilities) and a direct title chain. Resale plots in established colonies like Sethi Nagar offer a developed neighborhood but are often priced 15–20% higher than comparable new project launches.' },
    { q: 'What are the stamp duty charges on plot registration in Ujjain?', a: 'Stamp duty and registration fees in Madhya Pradesh total roughly 9.5% to 12% of the transaction value or the Collector Guideline rate, whichever is higher. Properties within UDA limits may also carry an additional municipal surcharge.' },
];

export default function PlotRates() {
    return (
        <>
            <SEOHead
                title="Ujjain Plot Rates 2026  -  Area-Wise Price & Investment Guide"
                description="Comprehensive guide to the current plot rate in Ujjain. Compare area-wise prices (Dewas Road, Nanakheda, Indore Road), historical trends, and Simhastha 2028 market forecasts."
                canonicalUrl="/ujjain-plot-rates"
                keywords="plot rate in ujjain, ujjain plot rates, land price in ujjain, agricultural land rates in ujjain, dewas road plot rate, nanakheda plot price, ujjain real estate rate"
                breadcrumbs={[{ name: 'Rates', url: '/ujjain-property-rates' }, { name: 'Plot Rates', url: '/ujjain-plot-rates' }]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero Section */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>FEBRUARY 2026 · VERIFIED RATES</p>
                    <h1 style={{ color: 'white', marginBottom: '18px', fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)' }}>
                        Plot Rates in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '0 auto 24px' }} />
                    
                    <p style={{ color: '#94a3b8', maxWidth: '750px', margin: '0 auto 32px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Comprehensive market intelligence regarding the current <strong>plot rate in Ujjain</strong>. Area-wise ₹/sqft breakdown across all major localities  -  from premium residential zones near Nanakheda to emerging, high-growth investment land on Dewas and Indore Road.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '14px 28px' }}>
                            <Phone size={18} style={{ marginRight: '8px' }} /> Verify Today\'s Plot Price
                        </a>
                        <Link to="/ujjain-property-rates" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '14px 28px' }}>
                            All Property Rates →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Long-Form Content Container */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>

                    {/* Introduction & Market Context */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>Understanding Ujjain Plot Pricing in 2026</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            Tracking the exact <strong>plot rate in Ujjain</strong> is essential for both end-users looking to build a family home and pure-play investors seeking capital appreciation. Over the past five years, Ujjain has fundamentally transformed from a regional religious center to an urban growth engine within Madhya Pradesh. Driven by state-level urban planning and the staggering success of the Mahakal Lok corridor, the real estate terrain - specifically raw plotted land - has become the most lucrative asset class in the city.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            Unlike buying a constructed flat or house, purchasing a vacant plot provides an investor with supreme flexibility. However, land valuations in Ujjain are highly stratified. The defining characteristic of the 2026 market is the 'infrastructure premium.' Plots situated along the proposed Metro corridor, inside TNCP and RERA approved gated townships developed by top colonisers like Tirupati Builders, or within walking distance of commercial hubs like C21 Mall command massive, undeniable premiums.
                        </p>
                        <div style={{ background: 'var(--surface)', padding: '24px', borderRadius: '12px', borderLeft: '4px solid var(--accent)', margin: '32px 0' }}>
                            <h3 style={{ margin: '0 0 12px 0', fontWeight: '700', color: 'var(--text-main)', fontSize: '1.25rem' }}>The Ujjain Land Appreciation Model</h3>
                            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.7' }}>
                                While central plots in Sethi Nagar and Freeganj offer immediate security and construction readiness, the highest percentage returns are actively being generated on the city\'s fringes. The Dewas Road and Indore Road corridors, where massive township projects are anchoring new satellite communities, are providing investors with steady 15% to 25% annual appreciation.
                            </p>
                        </div>
                    </div>

                    {/* Plot Rates Table Section */}
                    <div style={{ marginBottom: '56px' }}>
                        <h2 id="table" style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px', textAlign: 'center' }}>Residential Plot Rates Table  -  February 2026</h2>
                        <div className="accent-line" style={{ margin: '0 auto 40px' }} />

                        <div style={{ overflowX: 'auto', borderRadius: '14px', border: '1px solid var(--border)', marginBottom: '24px' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.85rem,1.7vw,0.95rem)' }}>
                                <thead>
                                    <tr style={{ background: 'rgba(212,175,55,0.07)', borderBottom: '1px solid var(--border)' }}>
                                        {['Area', 'Plot Rate (₹/sqft)', 'Typical Size', 'Zone Type'].map(h => (
                                            <th key={h} style={{ padding: '16px 20px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {plotRates.map((r, idx) => (
                                        <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.04)'}
                                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <td style={{ padding: '16px 20px', fontWeight: '700', color: 'var(--text-main)' }}>{r.area}</td>
                                            <td style={{ padding: '16px 20px', color: 'var(--accent)', fontWeight: '800' }}>{r.range}</td>
                                            <td style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>{r.size}</td>
                                            <td style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>{r.type}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-muted" style={{ fontSize: '0.85rem', textAlign: 'center' }}>* Rates updated February 2026. Actual property values vary heavily based on legal approval (TNCP/RERA), road width, corner positioning, and exact coloniser brand. <a href="tel:+919826644597" style={{ color: 'var(--accent)', fontWeight: '600', textDecoration: 'underline' }}>Call PropertyUjjain.com for an exact valuation.</a></p>
                    </div>

                    {/* Growth Drivers & Historical Context */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>What is Driving Ujjain Plot Rates Higher?</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            The relentless upward trajectory of plot rates in Ujjain cannot be attributed to mere inflation or speculative bubbles. Unlike many Tier-2 and Tier-3 Indian cities, Ujjain is experiencing historic, tangible capital injections. Real, massive-scale civic projects are altering the geographical wealth map of the region. Understanding these growth drivers is key to selecting the correct location for your plot investment.
                        </p>

                        <div className="grid grid-cols-2" style={{ gap: '24px', marginTop: '32px' }}>
                            <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                <TrendingUp color="var(--accent)" size={32} style={{ marginBottom: '16px' }} />
                                <h4 style={{ color: 'var(--text-main)', fontSize: '1.3rem', marginBottom: '12px' }}>1. Simhastha Kumbh 2028 Infrastructure</h4>
                                <p style={{ margin: 0, fontSize: '0.95rem' }}>The state government has allocated over ₹5,000 crore specifically for urban upgrades preceding the 2028 festival. This includes multi-lane bypasses, advanced drainage networks, and new bridges. Plots located on these expanding arteries, especially on Agar Road and Makdon Road, are witnessing rapid, government-funded appreciation.</p>
                            </div>
                            <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                                <MapPin color="var(--accent)" size={32} style={{ marginBottom: '16px' }} />
                                <h4 style={{ color: 'var(--text-main)', fontSize: '1.3rem', marginBottom: '12px' }}>2. The Indore-Ujjain Metro Expansion</h4>
                                <p style={{ margin: 0, fontSize: '0.95rem' }}>The confirmed feasibility studies for the Indore-Ujjain Metro network have supercharged the Indore Road corridor. Investors are actively purchasing villa plots and large layouts along this line, anticipating that Ujjain will soon function as a high-end, culturally rich satellite suburb for Indore\'s massive corporate workforce.</p>
                            </div>
                            <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: '12px', border: '1px solid var(--border)', gridColumn: '1 / -1' }}>
                                <Shield color="var(--accent)" size={32} style={{ marginBottom: '16px' }} />
                                <h4 style={{ color: 'var(--text-main)', fontSize: '1.3rem', marginBottom: '12px' }}>3. Mahakal Lok & Commercial Yields</h4>
                                <p style={{ margin: 0, fontSize: '0.95rem' }}>With the completion of the Mahakal Lok corridor, Ujjain hosts over 3 crore visitors annually. This sheer volume of human traffic has created an insatiable demand for hospitality infrastructure. Commercial plots in Freeganj, Nanakheda, and near the temple are transacting at record premiums as investors scramble to build hotels, premium dormitories, and multi-cuisine restaurant chains to service this affluent tourist base.</p>
                            </div>
                        </div>
                    </div>

                    {/* How to Value a Plot (Factors) */}
                    <div style={{ marginBottom: '56px', background: 'rgba(255,255,255,0.02)', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px' }}>Key Valuation Factors: Why Plots Differ in Price</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem', marginBottom: '32px' }}>
                            You might find two plots in the exact same colony with wildly different per-square-foot rates. In Ujjain\'s real estate market, hyper-local variables drastically affect final transaction prices. Here is exactly what moves the needle:
                        </p>

                        <div style={{ display: 'grid', gap: '16px' }}>
                            {[
                                { title: 'Legal Clarity (TNCP & RERA)', desc: 'This is the biggest price driver. A plot that holds Town & Country Planning (TNCP) approval and a valid RERA registration will cost 20% to 30% more than an unapproved "agricultural" land slice. The premium is worth it; it guarantees bank loan eligibility and absolute safety against demolition.' },
                                { title: 'Road Width & Corner Alignment', desc: 'A standard plot usually faces a 20ft or 30ft internal road. However, plots facing 40ft+ wide roads, or "Corner Plots" which offer ventilation on two sides, always command a non-negotiable 10% to 15% rate premium. They are highly coveted for building premium bungalows.' },
                                { title: 'Builder & Development Quality', desc: 'The brand name of the coloniser matters. Plots inside a gated community developed by elite groups like Tirupati Builders (YDA Real Estate) will naturally trade at a higher base rate than plots developed by unknown entities, simply due to the guaranteed delivery of high-quality internal roads, underground cables, and elite neighbor profiles.' },
                                { title: 'Commercial vs. Residential Zoning', desc: 'Plots holding commercial diversion (Non-Agricultural Commercial status) or "mixed-use" permission are vastly more expensive - often double the rate of strictly residential land - because of their ability to generate massive retail rental yields.' }
                            ].map((item, idx) => (
                                <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: 'var(--surface)', padding: '20px', borderRadius: '12px' }}>
                                    <CheckCircle size={22} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                    <div>
                                        <h4 style={{ color: 'var(--text-main)', fontSize: '1.15rem', marginBottom: '6px' }}>{item.title}</h4>
                                        <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Investment Strategy: Plot vs House */}
                    <div style={{ marginBottom: '64px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '20px' }}>Investment Strategy: Plot vs. Built House</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            For investors charting their capital allocation, the debate between purchasing a vacant plot versus a ready-to-move-in house is common. In the current Ujjain expansion phase, <strong>vacant residential plots inside approved, gated communities offer the greatest un-leveraged capital appreciation</strong>.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            A plot allows an investor to hold a physical asset with near-zero recurring maintenance costs. As the surrounding colony develops and density increases, the absolute scarcity of open land forces the plot rate aggressively upward. Unlike a constructed house, which experiences physical depreciation and requires upkeep, raw land in a growing corridor like Dewas Road acts as a flawless, passive hedge against inflation, consistently tracking Ujjain\'s macro-economic growth.
                        </p>
                        <div style={{ background: 'linear-gradient(145deg, rgba(212,175,55,0.1) 0%, rgba(10,10,26,0.8) 100%)', borderRadius: '16px', padding: '32px', border: '1px solid rgba(212,175,55,0.2)', textAlign: 'center', marginTop: '32px' }}>
                            <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '16px' }}>Ready to Invest in Ujjain Land?</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', maxWidth: '600px', margin: '0 auto 24px' }}>To explore thoroughly verified, TNCP-approved plots available for immediate bank loan and registry, browse our active property inventory.</p>
                            <Link to="/plot-for-sale-ujjain" className="btn btn-primary" style={{ padding: '14px 28px' }}>
                                View Available Plots for Sale <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                            </Link>
                        </div>
                    </div>

                    
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading="Market Insights: Ujjain Plot & Land Rates 2026"
                        content="Ujjain\'s land market is experiencing unprecedented appreciation (18-35% YoY) fueled by the Mahakal Lok corridor and Simhastha 2028 projects. Plot rates average from ₹1,800/sqft on emerging corridors like Agar Road to peak valuations of ₹9,000/sqft in the immediate Mahakal Temple zone."
                        keyFacts={[
                            "Premium Market (Mahakal Area, Freeganj): ₹5,000 – ₹9,000 / sqft",
                            "Mid-Market (Nanakheda, Indore Road): ₹3,000 – ₹5,500 / sqft",
                            "High-Growth Corridors: Indore Road (Metro Route) and Dewas Road",
                            "Risk Mitigation: Always buy TNCP & MP-RERA approved plotted layouts"
                        ]}
                    />
                </div>
            </section>
            {/* FAQ Section */}
                    <div style={{ marginBottom: '64px' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '32px', textAlign: 'center' }}>Frequently Asked Questions</h2>
                        <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                        <div style={{ display: 'grid', gap: '20px' }}>
                            {faqs.map((faq, idx) => (
                                <details key={idx} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px 24px', cursor: 'pointer' }}>
                                    <summary style={{ listStyle: 'none', fontWeight: '600', fontSize: '1.05rem', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'var(--accent)' }}>Q.</span> {faq.q}</span>
                                        <span aria-hidden="true" style={{ color: 'var(--accent)', flexShrink: 0, fontSize: '1.4rem', fontWeight: '400' }}>+</span>
                                    </summary>
                                    <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.95rem', marginTop: '16px', paddingLeft: '28px', marginBottom: 0 }}>{faq.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Final CTA Strip */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(48px,7vw,90px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '16px', color: 'white', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>Find Your Ideal Plot in Ujjain</h2>
                    <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.8', fontSize: '1.05rem' }}>
                        Tell us your budget and preferred corridor. Rajendra Kumawat will shortlist the most legally secure, high-ROI plots available in the city today.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '16px 32px' }}>
                            <Phone size={18} style={{ marginRight: '10px' }} /> +91 98266 44597
                        </a>
                        <Link to="/colonies-in-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '16px 32px' }}>
                            Explore Top Colonies →
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}




