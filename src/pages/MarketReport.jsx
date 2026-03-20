import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, TrendingUp, ArrowRight, Download, Sun, CircleDollarSign, Trophy } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { areas } from '../data/areas';
import { rates } from '../data/rates';

const highlights = [
    { icon: <TrendingUp size={18} />, label: 'YoY Revenue Growth', value: '10.52%' },
    { icon: <Sun size={18} />, label: 'Simhastha Year', value: '2028' },
    { icon: <CircleDollarSign size={18} />, label: 'Lowest Entry Rate', value: '₹1,800/sqft' },
    { icon: <Trophy size={18} />, label: 'Highest Rate Zone', value: '₹9,000/sqft' },
];

const insights = [
    { heading: 'Overall Market Outlook', body: 'Ujjain\'s real estate market is in a strong secular bull phase. The combination of religious tourism (Mahakal Lok Corridor + Simhastha 2028), industrial proximity (DMIC corridor), and improving connectivity (Indore–Ujjain Metro) is creating a multi-year demand cycle that is generating consistent appreciation across all property types and localities.' },
    { heading: 'Residential Segment', body: 'Demand for residential plots and independent houses has never been higher. First-time buyers from Indore, Bhopal, and even Mumbai NRIs are actively looking at Ujjain as a secondary home market. Plot sizes of 1,000–2,400 sqft in Nanakheda, Sethi Nagar, and Indore Road are the most sought-after. Prices have risen 18–35% in these corridors since 2022.' },
    { heading: 'Commercial Segment', body: 'The Mahakal Lok Corridor has transformed commercial property demand near Mahakaleshwar Temple. Dharamshalas, homestays, restaurants, and retail shops targeting the 3+ crore annual pilgrim footfall are in unprecedented demand. Freeganj continues to be Ujjain\'s primary commercial hub, with shop rates at ₹4,500–6,500/sqft.' },
    { heading: 'Investment Segment (Plots)', body: 'Long-term plot investment on growth corridors  -  Agar Road (₹1,800–2,500/sqft), Nagziri (₹1,800–2,800/sqft), and outer Dewas Road  -  offers the highest upside potential. Buyers buying now ahead of Simhastha 2028 are expected to see 50–80% appreciation by 2028–2030 based on historical Simhastha-year patterns.' },
    { heading: 'Simhastha 2028 Impact Analysis', body: 'The 2016 Simhastha saw Ujjain property rates rise 25–40% in the 2 years preceding and 1 year following the event. With ₹5,000+ crore in pre-Simhastha government spending already underway, the 2028 cycle is expected to be significantly more impactful. The key corridors are Mahakal Area, Nanakheda (entry route), and Dewas Road (pilgrim housing).' },
    { heading: 'DMIC & Industrial Growth', body: 'The Delhi-Mumbai Industrial Corridor has created industrial clusters around Maksi, Tarana, and Nagda which are within 30–60 km of Ujjain. Growing employment in these clusters is creating sustained rental and buying demand from industrial workers and management professionals relocating to Ujjain.' },
];

const faqs = [
    { question: 'Is Ujjain real estate a good investment in 2026?', answer: 'Ujjain is one of Central India\'s stronger property markets in 2026, backed by real infrastructure spending rather than speculation. The ₹5,000 crore Simhastha 2028 rollout, Mahakal Lok Corridor expansion, and the proposed Indore-Ujjain Metro are creating lasting demand. Property registration revenue is growing at 10.52% annually. Investors entering in 2026 can position ahead of the demand peak expected around the 2028 Kumbh Mela.' },
    { question: 'Which area in Ujjain will appreciate the most by 2028?', answer: 'Indore Road and Dewas Road corridors offer the strongest combination of affordability and growth potential ahead of 2028. Emerging entry-level zones like Agar Road and Badnagar Road offer lower land costs with room to grow as infrastructure improves. The Mahakal Temple Area already commands the highest absolute prices (above ₹9,000/sqft) and will see slower percentage gains from this higher base.' },
    { question: 'What is the Simhastha effect on Ujjain property rates?', answer: 'The 12-year Simhastha cycle has a consistent impact on Ujjain real estate. The 2016 event saw property values rise 25–40% in the two years before it, and prices held at that higher level afterward. The 2028 edition is supported by over ₹5,000 crore in government infrastructure, including new roads and bypasses that open up additional land for development. Areas like Nanakheda and Dewas Road are historically among the biggest beneficiaries.' },
    { question: 'How does the Indore-Ujjain Metro impact property rates?', answer: 'Once operational, the Metro will cut the Indore-Ujjain commute to around 30 minutes, making Ujjain a practical option for Indore-based professionals seeking more affordable housing. The Indore Road corridor and Tirupati Silicon City area are already seeing buying interest based on this expectation. Properties along the Metro alignment have tracked 20–25% annual appreciation since the project was announced.' },
    { question: 'What are the risks of investing in Ujjain property?', answer: 'The main risk is buying un-diverted agricultural land marketed as residential plots on the city\'s outer edges  -  these often lack clear title and basic infrastructure. Plots in areas like Nagziri or Makdon Road can also be difficult to resell quickly if your holding period is under three years. Stick to TNCP and MP-RERA certified properties within established gated colonies to reduce legal and liquidity risk.' },
    { question: 'What are the current commercial property rates near Mahakal Lok?', answer: 'Prime commercial frontage on the main pilgrim routes near Mahakal Lok is currently priced between ₹8,000 and ₹15,000 per sqft, well above government collector rates. This premium is driven by hospitality and retail demand from the 3+ crore annual visitors to the temple. Secondary lanes slightly off the main artery offer entry points in the ₹5,000–8,000/sqft range.' },
    { question: 'Are agricultural lands around Ujjain seeing price inflation?', answer: 'Yes, particularly on the proposed Outer Ring Road and along Maksi Road near DMIC industrial zones. Investors are purchasing un-diverted agricultural tracts expecting that municipal expansion and Simhastha infrastructure will eventually convert them to residential or commercial use. This is a longer-term play  -  typically 5 to 10 years  -  and carries conversion risk if approvals are delayed.' },
    { question: 'Is the rental market in Ujjain growing?', answer: 'The rental market is split into two tiers. Standard residential colonies like Indira Nagar yield around 2–3% annually. Short-term rentals near the Mahakal temple  -  homestays, Airbnb units, and pilgrim accommodation  -  generate 8–12% yields due to year-round tourist footfall. Investors focused on rental income are increasingly looking at the hospitality rental segment over traditional long-term leasing.' },
    { question: 'Have government guideline values increased recently?', answer: 'Yes, the MP government periodically revises Collector Guideline Values (circle rates) to bring them closer to actual market prices, which directly increases stamp duty costs for buyers. In high-demand areas like Freeganj, Nanakheda, and Indore Road, actual transaction prices already exceed the revised collector rates by 30–50%. Buyers should budget for this gap when calculating total acquisition costs.' },
    { question: 'How do Ujjain property trends compare to neighboring Dewas?', answer: 'Dewas is primarily an industrial city with steady but slow residential growth. Ujjain benefits from both religious tourism and an expanding industrial base, which together drive faster property absorption and higher appreciation. Between 2022 and 2026, Ujjain significantly outperformed Dewas in percentage price growth, largely because of the Mahakal Lok impact and upcoming Simhastha spending.' }
];

export default function MarketReport() {
    return (
        <>
            <SEOHead
                title="Ujjain Real Estate Market Report 2026  -  Property Trends & Investment Guide"
                description="Comprehensive Ujjain real estate market analysis 2026. Property rate trends, Simhastha 2028 impact, Mahakal Lok effect, Metro outlook, and area-wise investment guide. By Rajendra Kumawat."
                canonicalUrl="/ujjain-real-estate-market-report-2026"
                keywords="ujjain real estate market 2026, ujjain property investment report, ujjain property market analysis, simhastha 2028 property, mahakal lok property rates, ujjain property trends"
                breadcrumbs={[{ name: 'Market Report 2026', url: '/ujjain-real-estate-market-report-2026' }]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.question, answer: f.answer })) }} />
            <SchemaMarkup type="BreadcrumbList" data={{ breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Market Report 2026', url: '/ujjain-real-estate-market-report-2026' }] }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a 0%,#16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ maxWidth: '820px' }}>
                        <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>FEBRUARY 2026 · ANNUAL ANALYSIS</p>
                        <h1 style={{ color: 'white', marginBottom: '18px' }}>
                            Ujjain Real Estate Market Report <span style={{ color: 'var(--accent)' }}>2026</span>
                        </h1>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />

                        <p style={{ color: '#94a3b8', fontSize: 'clamp(0.95rem,2vw,1.1rem)', lineHeight: '1.85', marginBottom: '36px', maxWidth: '680px' }}>
                            A comprehensive analysis of Ujjain\'s property market  -  area-wise rate trends, Simhastha 2028 impact assessment, Metro outlook, and investment recommendations by <strong style={{ color: 'white' }}>Rajendra Kumawat</strong>, senior property advisor with 15+ years of Ujjain market experience.
                        </p>
                        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                            <a href="tel:+919826644597" className="btn btn-primary"><Phone size={16} style={{ marginRight: '8px' }} /> Talk to Expert</a>
                            <Link to="/ujjain-property-rates" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>View All Rates →</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Metrics */}
            <section style={{ background: 'linear-gradient(135deg,#1a1a2e,#2d2d44)', padding: 'clamp(36px,6vw,60px) 0', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
                <div className="container">
                    <dl className="grid grid-cols-4" style={{ textAlign: 'center' }}>
                        {highlights.map((h, idx) => (
                            <div key={idx}>
                                <dt style={{ fontSize: 'clamp(1.8rem,4.5vw,2.8rem)', fontWeight: '800', background: 'linear-gradient(135deg,#c9a961,#e5d4a6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: "'Playfair Display',serif", marginBottom: '6px' }}>{h.value}</dt>
                                <dd style={{ color: '#94a3b8', fontSize: 'clamp(0.78rem,1.6vw,0.9rem)', fontWeight: '500' }}>
                                    <span aria-hidden="true" style={{ marginRight: '6px' }}>{h.icon}</span>{h.label}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Market Insights */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 52px' }}>
                        <h2>Ujjain Real Estate Market Analysis  -  2026</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">In-depth analysis across residential, commercial, and investment segments</p>
                    </header>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '900px', margin: '0 auto' }}>
                        {insights.map((item, idx) => (
                            <article key={idx} className="card">
                                <div className="card-body">
                                    <h3 style={{ fontSize: 'clamp(1rem,2.2vw,1.2rem)', marginBottom: '12px', borderLeft: '3px solid var(--accent)', paddingLeft: '14px' }}>{item.heading}</h3>
                                    <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.96rem' }}>{item.body}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Rate Summary Table */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Ujjain Property Rate Summary  -  February 2026</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid var(--border)' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.82rem,1.7vw,0.95rem)' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.07)', borderBottom: '1px solid var(--border)' }}>
                                    {['Area', '₹/sqft Range', 'Trend', 'Investment Rating'].map(h => (
                                        <th key={h} style={{ padding: '14px 18px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rates.map((r, idx) => {
                                    const rating = { 'nanakheda': '⭐⭐⭐⭐⭐', 'mahakal-area': '⭐⭐⭐⭐⭐', 'dewas-road': '⭐⭐⭐⭐', 'indore-road': '⭐⭐⭐⭐⭐', 'freeganj': '⭐⭐⭐⭐', 'agar-road': '⭐⭐⭐⭐', 'sethi-nagar': '⭐⭐⭐', 'nagziri': '⭐⭐⭐' };
                                    return (
                                        <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                                            <td style={{ padding: '14px 18px' }}><Link to={`/areas/${r.slug}`} style={{ color: 'var(--text-main)', fontWeight: '600' }}>{r.area}</Link></td>
                                            <td style={{ padding: '14px 18px', color: 'var(--accent)', fontWeight: '700' }}>{r.priceRange}</td>
                                            <td style={{ padding: '14px 18px', color: '#22c55e', fontWeight: '600' }}>▲ {r.trend}</td>
                                            <td style={{ padding: '14px 18px', fontSize: '0.9rem' }}>{rating[r.slug] || '⭐⭐⭐'}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '24px' }}>
                        <Link to="/ujjain-property-rates" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            Full Rate Details with History <ArrowRight size={14} style={{ marginLeft: '8px' }} />
                        </Link>
                    </div>
                </div>
            </section>


            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                            heading="Market Insights: Ujjain Real Estate Market Dynamics 2026"
                            content="The 2026 Ujjain property market is characterized by constrained supply in the core temple zones and rapid horizontal expansion along state highways. A 10.52% YoY revenue growth confirms robust institutional and retail capital inflows ahead of the 2028 Simhastha."
                            keyFacts={[
                                "Market Phase: Secular Bull / Pre-Event Accumulation",
                                "Top Performing Segment: Commercial Retail near Mahakal Lok",
                                "Emerging Hotspot: Indore Road (Metro Corridor)",
                                "Supply Constraint: 1,000-1,500 sqft RERA-approved plots in high demand"
                            ]}
                        />
                </div>
            </section>
            {/* FAQs */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Ujjain Real Estate Market 2026</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {faqs.map((faq, idx) => (
                            <details key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '18px 24px' }}>
                                <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: '600', fontSize: 'clamp(0.88rem,2vw,1rem)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none' }}>
                                    {faq.question}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '12px', flexShrink: 0 }}>+</span>
                                </summary>
                                <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.92rem', marginTop: '12px' }}>{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(52px,8vw,96px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <h2 style={{ color: 'white', marginBottom: '14px' }}>Invest in Ujjain with Expert Guidance</h2>
                    <p style={{ color: '#94a3b8', maxWidth: '580px', margin: '0 auto 32px', lineHeight: '1.8' }}>
                        Get personalised investment advice based on your budget and goals. Rajendra Kumawat will help you identify the right property at the right price  -  whether it\'s a plot, house, or commercial space.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary"><Phone size={17} style={{ marginRight: '8px' }} /> +91 98266 44597</a>
                        <Link to="/property-for-sale-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>View Listings →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}




