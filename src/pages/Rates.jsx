import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, MapPin, Phone, ArrowRight, CheckCircle, Sun, Landmark, Train, Factory } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { areas } from '../data/areas';
import { rates } from '../data/rates';

const faqs = [
    { question: 'What is the average property rate in Ujjain in 2026?', answer: 'Ujjain property rates range from ₹1,800/sqft (Nagziri) to ₹9,000/sqft (Mahakal Area). Mid-locality areas like Nanakheda average ₹3,500–5,500/sqft and Dewas Road ₹2,500–4,500/sqft. Rates are updated quarterly.' },
    { question: 'Which area in Ujjain has the highest property rate?', answer: 'Mahakal Area commands the highest property rates in Ujjain  -  ₹5,000–9,000/sqft  -  due to the Mahakal Lok Corridor and proximity to Mahakaleshwar Temple. Freeganj follows with ₹4,500–6,500/sqft for commercial properties.' },
    { question: 'Are Ujjain property prices rising in 2026?', answer: 'Yes. Ujjain\'s real estate market has recorded 10.52% annual revenue growth. The Simhastha 2028 preparation, Mahakal Lok Phase 2, Indore-Ujjain Metro proposal, and DMIC proximity are all driving demand and appreciation.' },
    { question: 'What is the plot rate in Ujjain?', answer: 'Plot rates in Ujjain range from ₹1,800/sqft (Nagziri, outskirts) to ₹7,000+/sqft (Mahakal Area). Residential plots in Nanakheda cost ₹3,500–5,500/sqft, while Dewas Road plots are ₹2,500–4,500/sqft.' },
    { question: 'How are Ujjain property rates expected to change by 2028?', answer: 'With Simhastha Kumbh 2028 approaching and ₹5,000 crore+ government investment in Ujjain infrastructure, property rates are forecast to appreciate 30–50% in high-demand corridors like Mahakal Area, Nanakheda, and Indore Road by 2028.' },
    { question: 'What is the cheapest area to buy land in Ujjain?', answer: 'Currently, the Ujjain Outer Ring, Makdon Road, and Badnagar Road offer the most affordable entry points, with raw plots and agricultural land available between ₹1,200 and ₹2,000/sqft.' },
    { question: 'How much does a 3BHK house cost in Ujjain?', answer: 'A newly constructed 3BHK independent duplex in standard areas of Ujjain typically ranges from ₹55 Lakh to ₹75 Lakh. In premium gated townships on Indore Road, luxury villas can exceed ₹1.2 Crore.' },
    { question: 'What is the rental yield in Ujjain?', answer: 'Standard residential properties in Ujjain offer a 3-4% rental yield. However, properties near the Mahakal corridor optimized for short-term tourist rentals (Airbnb) can achieve exceptionally high yields of 8-12% annually.' },
    { question: 'How do I check the government Collector Guideline rate for Ujjain?', answer: 'The official MP Collector Guideline (Circle Rate) can be verified on the MP IGRV / Sampada portal. Note that actual market transaction rates in Ujjain are often 20% to 40% higher than baseline government guidelines.' },
    { question: 'Who is the most reliable property dealer in Ujjain for current rates?', answer: 'Rajendra Kumawat (+91 98266 44597) is a trusted local expert providing accurate, verified, and transparent property valuations across all Ujjain micro-markets.' }
];

export default function Rates() {
    return (
        <>
            <SEOHead
                title="Ujjain Property Rates 2026  -  Plot Rate & House Price per Sqft"
                description="Current Ujjain property rates per sqft across all areas  -  Nanakheda, Freeganj, Dewas Road, Mahakal Area & more. Updated March 2026. Guided by Rajendra Kumawat."
                canonicalUrl="/ujjain-property-rates"
                keywords="ujjain property rates, plot rate in ujjain, house price in ujjain, property rate per sqft ujjain, ujjain real estate rates 2026, nanakheda property rate, dewas road property rate"
                breadcrumbs={[{ name: 'Ujjain Property Rates', url: '/ujjain-property-rates' }]}
                lastModified="2026-03-14"
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.question, answer: f.answer })) }} />
            <SchemaMarkup type="BreadcrumbList" data={{ breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Ujjain Property Rates', url: '/ujjain-property-rates' }] }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a 0%,#16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>UPDATED FEBRUARY 2026</p>
                    <h1 style={{ color: 'white', marginBottom: '18px' }}>Ujjain Property Rates  -  <span style={{ color: 'var(--accent)' }}>2026</span></h1>
                    <div className="accent-line" style={{ margin: '0 auto 24px' }} />
                    
                    <p style={{ color: '#94a3b8', maxWidth: '680px', margin: '0 auto 32px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Accurate, up-to-date ujjain property rates across all major localities. Use this guide to understand plot rates in Ujjain, house prices, and market trends before making a property decision.
                    </p>
                    <a href="tel:+919826644597" className="btn btn-primary">
                        <Phone size={17} style={{ marginRight: '8px' }} /> Get Free Valuation
                    </a>
                </div>
            </section>

            {/* Rate Table */}
            <section className="section" style={{ background: 'var(--background)' }} aria-labelledby="rates-table-heading">
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 id="rates-table-heading">Area-Wise Ujjain Property Rates  -  February 2026</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">All rates are per sqft and represent the prevailing market range. Exact rates depend on plot size, road width, and locality within the area.</p>
                    </header>

                    <div style={{ overflowX: 'auto', borderRadius: '14px', border: '1px solid var(--border)' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.82rem,1.8vw,0.97rem)' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.07)', borderBottom: '1px solid var(--border)' }}>
                                    {['Area / Locality', 'Rate Range (₹/sqft)', 'Trend', 'Type', 'Rate Details'].map(h => (
                                        <th key={h} style={{ padding: '16px 18px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rates.map((r, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.04)'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                        <td style={{ padding: '16px 18px' }}>
                                            <Link to={`/areas/${r.slug}`} style={{ color: 'var(--text-main)', fontWeight: '700' }}>{r.area}</Link>
                                        </td>
                                        <td style={{ padding: '16px 18px', color: 'var(--accent)', fontWeight: '700' }}>{r.priceRange}</td>
                                        <td style={{ padding: '16px 18px' }}>
                                            <span style={{ color: r.trendDir === 'up' ? '#22c55e' : '#94a3b8', fontWeight: '600' }}>
                                                {r.trendDir === 'up' ? '▲' : '→'} {r.trend}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px 18px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                            {areas.find(a => a.slug === r.slug)?.type || ' - '}
                                        </td>
                                        <td style={{ padding: '16px 18px' }}>
                                            <Link to={`/areas/${r.slug}/rates`} style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '600' }}>
                                                Rate History →
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="text-muted" style={{ marginTop: '14px', fontSize: '0.8rem', textAlign: 'center' }}>
                        * Rates are indicative. For exact valuation, <a href="tel:+919826644597" style={{ color: 'var(--accent)', fontWeight: '600' }}>contact Rajendra Kumawat</a>.
                    </p>
                </div>
            </section>

            {/* Market Analysis */}
            <section className="section" style={{ background: 'var(--surface)' }} aria-labelledby="market-heading">
                <div className="container">
                    <header style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 52px' }}>
                        <h2 id="market-heading">Why Ujjain Property Rates Are Rising in 2026</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Four structural factors are driving sustained appreciation in ujjain property rates across all localities:</p>
                    </header>
                    <div className="grid grid-cols-2" style={{ gap: '22px' }}>
                        {[
                            { icon: <Sun size={28} color="var(--accent)" />, title: 'Simhastha Kumbh 2028', body: 'Ujjain hosts the Simhastha Kumbh Mela in 2028  -  the world\'s largest human gathering. The government is spending ₹5,000+ crore on pre-Simhastha infrastructure including roads, ghats, hotels, and pilgrim facilities. This is creating massive demand for property along entry routes and near the temple zone.' },
                            { icon: <Landmark size={28} color="var(--accent)" />, title: 'Mahakal Lok Corridor Phase 2', body: 'Phase 1 of the ₹856 crore Mahakal Lok Corridor has already driven 35–50% price appreciation near Mahakaleshwar Temple. Phase 2 is underway. Commercial property and plot rates in Mahakal Area are the highest in Ujjain and forecast to rise further.' },
                            { icon: <Train size={28} color="var(--accent)" />, title: 'Indore–Ujjain Metro Rail', body: 'The proposed Metro corridor connecting Indore and Ujjain will reduce travel time to under 30 minutes. This is drawing Indore-based investors and professionals to Ujjain\'s more affordable property market. Indore Road and Dewas Road are seeing pre-Metro appreciation of 15–25.' },
                            { icon: <Factory size={28} color="var(--accent)" />, title: 'DMIC & Industrial Proximity', body: 'The Delhi-Mumbai Industrial Corridor (DMIC) influence zone extends to Ujjain\'s industrial belt. Growing industrial clusters in Maksi, Tarana, and Nagda are driving steady rental demand and employment-linked property demand across Ujjain.' },
                        ].map((item, idx) => (
                            <article key={idx} className="card">
                                <div className="card-body" style={{ display: 'flex', gap: '16px' }}>
                                    <span style={{ flexShrink: 0 }} aria-hidden="true">{item.icon}</span>
                                    <div>
                                        <h3 style={{ fontSize: 'clamp(1rem,2vw,1.15rem)', marginBottom: '10px' }}>{item.title}</h3>
                                        <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '0.92rem' }}>{item.body}</p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="card" style={{ marginTop: '28px', background: 'linear-gradient(135deg,rgba(212,175,55,0.08),rgba(212,175,55,0.02))', border: '1px solid rgba(212,175,55,0.2)' }}>
                        <div className="card-body" style={{ textAlign: 'center', padding: 'clamp(20px,4vw,36px)' }}>
                            <p style={{ fontSize: 'clamp(1rem,2.5vw,1.15rem)', color: 'var(--text-main)', lineHeight: '1.8', margin: 0 }}>
                                Ujjain real estate has recorded <strong style={{ color: 'var(--accent)' }}>10.52% annual revenue growth</strong>. With Simhastha 2028 and Metro connectivity approaching,{' '}
                                <strong style={{ color: 'var(--accent)' }}>ujjain property rates</strong> in premium corridors are forecast to appreciate 30–50% by 2028.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Per-Area Rate Links */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Detailed Property Rates by Area</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div className="grid grid-cols-4" style={{ gap: '24px' }}>
                        {areas.map(area => (
                            <Link key={area.id} to={`/areas/${area.slug}/rates`} className="luxury-card" style={{ textDecoration: 'none', overflow: 'hidden' }}>
                                {area.img && (
                                    <div style={{ height: '150px', width: '100%', position: 'relative' }}>
                                        <img src={area.img} alt={area.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,26,1) 0%, rgba(10,10,26,0) 100%)' }} />
                                    </div>
                                )}
                                <div className="card-body" style={{ padding: '24px', textAlign: 'center', marginTop: area.img ? '-45px' : '0', position: 'relative', zIndex: 2 }}>
                                    {!area.img && <MapPin size={28} color="var(--accent)" style={{ margin: '0 auto 16px' }} />}
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'white', fontFamily: "'Cinzel', serif" }}>{area.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontSize: '1rem', fontWeight: '800', margin: '0 0 6px', letterSpacing: '0.05em' }}>₹{area.avgRate}/sqft</p>
                                    <span style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{area.type || 'Full History →'}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading="Market Insights: Global Property Rates in Ujjain 2026"
                        content="Ujjain\'s real estate market in 2026 spans from affordable outskirts at ₹1,800/sqft to premium temple-corridor commercial zones exceeding ₹9,000/sqft. Average mid-segment residential plots trade firmly between ₹3,000 and ₹5,000 per sqft."
                        keyFacts={[
                            "Overall Market Trend: Upward (Driven by Simhastha 2028 preparations)",
                            "Highest Valuation Zone: Mahakal Temple Corridor (₹9,000+/sqft)",
                            "Fastest Growing Sector: Indore-Ujjain Highway / Metro Route",
                            "Affordable Investment Entry: Agar Road & Badnagar Road (₹1,500-₹2,500/sqft)"
                        ]}
                    />
                </div>
            </section>
            {/* FAQs */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Ujjain Property Rates</h2>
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
            <section style={{ background: 'var(--background)', padding: 'clamp(48px,7vw,90px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '14px' }}>Get a Free Property Valuation in Ujjain</h2>
                    <p className="text-muted" style={{ maxWidth: '580px', margin: '0 auto 32px', lineHeight: '1.8' }}>
                        Want to know the exact current rate for your property in Ujjain? Rajendra Kumawat provides FREE, accurate market valuations based on recent transactions.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary"><Phone size={17} style={{ marginRight: '8px' }} /> +91 98266 44597</a>
                        <Link to="/sell-property-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>Sell Your Property →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}




