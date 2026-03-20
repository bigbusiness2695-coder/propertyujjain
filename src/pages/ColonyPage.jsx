import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, CheckCircle, ArrowRight, Building2, Shield, MessageCircle, TrendingUp, Landmark, Star } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';
import { getColonyBySlug, coloniesData } from '../data/coloniesData';

const tierMeta = {
    premium: { color: '#f59e0b', Icon: Star, label: 'Premium Established Colony', catLink: '/premium-colonies-in-ujjain', catLabel: 'Premium Colonies' },
    corridor: { color: '#22c55e', Icon: TrendingUp, label: 'Growing Corridor Colony', catLink: '/growing-colonies-in-ujjain', catLabel: 'Growing Corridors' },
    tirupati: { color: '#3b82f6', Icon: Building2, label: 'Tirupati Township Colony', catLink: '/tirupati-colonies-in-ujjain', catLabel: 'Tirupati Colonies' },
};

const whyByTier = {
    premium: [
        { title: 'Stability & Demand-Supply Balance', body: 'Established zones have limited fresh inventory  -  supply scarcity defends prices and ensures consistent buyer demand across market cycles.' },
        { title: 'Proven Livability', body: 'Mature civic infrastructure, maintained parks, quality schools, and established community fabric create a high-quality residential environment.' },
        { title: 'Consistent Appreciation', body: '10–15% annual appreciation with low volatility. The reliable growth choice for families, NRIs, and long-term hold investors.' },
    ],
    corridor: [
        { title: 'Infrastructure-Driven Appreciation', body: 'Road expansion, Simhastha 2028 arterial upgrades, and Metro connectivity are directly compounding land values across this corridor.' },
        { title: 'Early-Entry Advantage', body: 'Pre-infrastructure pricing is still available on most growth corridors. Entry returns are highest before the full infrastructure impact is priced in.' },
        { title: 'Simhastha 2028 Spillover', body: '₹18,840 crore of permanent Simhastha infrastructure creates lasting civic improvement that continues to benefit corridor colonies long after 2028.' },
    ],
    tirupati: [
        { title: 'RERA Registration  -  Full Buyer Protection', body: 'RERA (Madhya Pradesh) mandates delivery timelines, specification compliance, and developer financial accountability. Your investment is legally protected.' },
        { title: 'Gated Community Amenities', body: 'Clubhouses, parks, security, underground electricity, and roads are built upfront  -  not promised later. Transparent, verified infrastructure.' },
        { title: 'Developer Brand & Resale Liquidity', body: 'Tirupati Builders\' brand name creates independent buyer demand in the resale market  -  branded colony plots are significantly more liquid than standalone plots.' },
    ],
};

export default function ColonyPage() {
    const { slug } = useParams();
    const col = getColonyBySlug(slug);

    if (!col) {
        return (
            <div className="container section" style={{ textAlign: 'center' }}>
                <h1>Colony Not Found</h1>
                <p className="text-muted">This colony page is under development.</p>
                <Link to="/colonies-in-ujjain" className="btn btn-primary" style={{ marginTop: '16px' }}>View All Colonies</Link>
            </div>
        );
    }

    const tm = tierMeta[col.tier];
    const why = whyByTier[col.tier];
    const related = coloniesData.filter(c => c.tier === col.tier && c.id !== col.id).slice(0, 3);

    return (
        <>
            <SEOHead
                title={`${col.name} Ujjain  -  Colony Guide, Property Rates & Investment Analysis (2026)`}
                description={`${col.name} is a ${col.category} in Ujjain. Current rates: ${col.avgRate}. ${col.description.slice(0, 130)}...`}
                canonicalUrl={`/colonies/${col.slug}`}
                keywords={`${col.name.toLowerCase()} ujjain, ${col.name.toLowerCase()} property, ${col.name.toLowerCase()} plot rate, colonies in ujjain`}
            />
            <SchemaMarkup type="BreadcrumbList" data={{
                breadcrumbs: [
                    { name: 'Home', url: '/' },
                    { name: 'Colonies', url: '/colonies-in-ujjain' },
                    { name: tm.catLabel, url: tm.catLink },
                    { name: col.name, url: `/colonies/${col.slug}` },
                ]
            }} />
            <SchemaMarkup type="FAQPage" data={{
                faqs: [
                    { q: `What is the current property rate in ${col.name}?`, a: `Current 2026 rates in ${col.name} are around ${col.avgRate}. Park-facing plots or corner plots on wide roads typically command a 10–15% premium over the base rate.` },
                    { q: `Is ${col.name} a good investment in 2026?`, a: `Yes. ${col.name} is classified as a ${col.category} and shows ${col.trend} growth momentum. It benefits from Ujjain\'s Simhastha 2028 infrastructure pipeline and strong end-user demand.` },
                    { q: `Is property in ${col.name} legally safe to buy?`, a: `Legal safety depends on verifying a clear 30-year title chain, TNCP master layout approval, and ${col.rera ? 'MP-RERA registration (' + col.rera + ')' : 'Town & Country Planning approval'}. Our team audits every listing before recommending it.` },
                    { q: `Can I get a bank loan to buy in ${col.name}?`, a: `Yes. Plots in organized colonies like ${col.name} with verified TNCP/RERA clearances are pre-approved by SBI, HDFC, ICICI, and Axis Bank. Banks typically finance 75–80% of the registered value.` },
                    { q: `How can I arrange a site visit to ${col.name}?`, a: `Call or WhatsApp +91 98266 44597 (Rajendra Kumawat) to schedule a guided, zero-pressure site visit to available plots in ${col.name}.` },
                ]
            }} />
            <SchemaMarkup type="LocalBusiness" />

            {/* Hero */}
            <section style={{ background: `linear-gradient(160deg,rgba(5,5,16,0.88) 0%,rgba(10,10,26,0.75) 100%), url("/images/plot-land.webp") center/cover no-repeat`, padding: 'clamp(48px,7vw,90px) 0 clamp(36px,5vw,64px)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,1fr) minmax(260px,360px)', gap: 'clamp(28px,5vw,56px)', alignItems: 'start' }}>
                        <div>
                            <nav aria-label="Breadcrumb" style={{ marginBottom: '14px' }}>
                                <ol style={{ display: 'flex', gap: '6px', listStyle: 'none', fontSize: '0.78rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                                    <li><Link to="/" style={{ color: 'var(--accent)' }}>Home</Link></li><li>/</li>
                                    <li><Link to="/colonies-in-ujjain" style={{ color: 'var(--accent)' }}>Colonies</Link></li><li>/</li>
                                    <li><Link to={tm.catLink} style={{ color: 'var(--accent)' }}>{tm.catLabel}</Link></li><li>/</li>
                                    <li style={{ color: 'white' }}>{col.name}</li>
                                </ol>
                            </nav>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '7px 14px', borderRadius: '20px', background: `${tm.color}15`, border: `1px solid ${tm.color}30`, marginBottom: '14px' }}>
                                <tm.Icon size={13} color={tm.color} />
                                <span style={{ color: tm.color, fontSize: '0.73rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{tm.label}</span>
                            </div>
                            <h1 style={{ color: 'white', marginBottom: '12px' }}>
                                {col.name}  -  <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                            </h1>

                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '16px', marginTop: '16px' }}>
                                <div style={{ background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: '8px', padding: '10px 16px' }}>
                                    <p style={{ color: '#94a3b8', fontSize: '0.72rem', margin: '0 0 2px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Current Rate</p>
                                    <strong style={{ color: 'var(--accent)', fontSize: '1.05rem' }}>{col.avgRate}</strong>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 16px' }}>
                                    <p style={{ color: '#94a3b8', fontSize: '0.72rem', margin: '0 0 2px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Market Trend</p>
                                    <strong style={{ color: col.trendDir === 'up' ? '#22c55e' : '#94a3b8', fontSize: '1.05rem' }}>{col.trend}</strong>
                                </div>
                                {col.rera && (
                                    <div style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: '8px', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <CheckCircle size={14} color="#22c55e" />
                                        <strong style={{ color: '#22c55e', fontSize: '0.87rem' }}>{col.rera}</strong>
                                    </div>
                                )}
                            </div>
                            <p style={{ color: '#94a3b8', fontSize: 'clamp(0.93rem,2vw,1.05rem)', lineHeight: '1.85', marginBottom: '24px', maxWidth: '560px' }}>{col.description}</p>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                <a href="tel:+919826644597" className="btn btn-primary mobile-full"><Phone size={14} style={{ marginRight: '7px' }} /> Call For Latest Rates</a>
                                <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-outline mobile-full" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.4)' }}><MessageCircle size={14} style={{ marginRight: '7px' }} /> WhatsApp Enquiry</a>
                            </div>
                        </div>
                        <div className="card" style={{ backdropFilter: 'blur(20px)', background: 'rgba(10,10,26,0.92)', border: '1px solid var(--border)' }}>
                            <div className="card-body" style={{ padding: 'clamp(18px,3vw,28px)' }}>
                                <LeadForm title={`Enquire  -  ${col.name}`} subtitle="Get latest rates and available plots within 24 hours." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Details */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(28px,4vw,52px)', alignItems: 'start' }}>
                        <div>
                            <h2 style={{ marginBottom: '14px' }}>{col.name}  -  Key Highlights</h2>
                            <div className="accent-line" style={{ marginBottom: '20px' }} />
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                                {col.highlights.map((h, i) => (
                                    <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                        <CheckCircle size={15} color="var(--accent)" style={{ marginTop: '2px', flexShrink: 0 }} />
                                        <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.6' }}>{h}</span>
                                    </li>
                                ))}
                            </ul>
                            {col.amenities && (
                                <>
                                    <h3 style={{ fontSize: '0.97rem', marginBottom: '12px' }}>Township Amenities</h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        {col.amenities.map((a, i) => (
                                            <span key={i} style={{ fontSize: '0.78rem', padding: '4px 12px', borderRadius: '16px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', color: '#93c5fd' }}>{a}</span>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                        <div>
                            <div className="card" style={{ background: `linear-gradient(135deg,${tm.color}10,${tm.color}03)`, border: `1px solid ${tm.color}20` }}>
                                <div className="card-body">
                                    <h3 style={{ marginBottom: '14px', fontSize: '0.97rem' }}>Why Buy in {col.name}?</h3>
                                    <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '0.88rem' }}>{col.whyBuy}</p>
                                    {col.plotSizes && (
                                        <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--border)' }}>
                                            <p style={{ color: '#94a3b8', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Typical Plot Sizes</p>
                                            <p style={{ color: 'var(--text-main)', fontWeight: '600', fontSize: '0.9rem', margin: 0 }}>{col.plotSizes}</p>
                                        </div>
                                    )}
                                    {col.developer && (
                                        <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                                            <p style={{ color: '#94a3b8', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Developer</p>
                                            <p style={{ color: 'var(--text-main)', fontWeight: '600', fontSize: '0.87rem', margin: 0 }}>{col.developer}</p>
                                        </div>
                                    )}
                                    {col.booking && (
                                        <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                                            <p style={{ color: '#94a3b8', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Booking Status</p>
                                            <p style={{ color: '#22c55e', fontWeight: '700', fontSize: '0.87rem', margin: 0 }}>{col.booking}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why this tier */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Investment Rationale  -  {tm.catLabel}</h2>
                    <div className="accent-line" style={{ margin: '0 auto 32px' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', maxWidth: '900px', margin: '0 auto' }}>
                        {why.map((pt, i) => (
                            <div key={i} className="card">
                                <div className="card-body">
                                    <Shield size={18} color={tm.color} style={{ marginBottom: '10px' }} />
                                    <h3 style={{ fontSize: '0.9rem', marginBottom: '7px' }}>{pt.title}</h3>
                                    <p className="text-muted" style={{ fontSize: '0.83rem', lineHeight: '1.7', margin: 0 }}>{pt.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Similar colonies */}
            {related.length > 0 && (
                <section className="section" style={{ background: 'var(--background)' }}>
                    <div className="container">
                        <h2 style={{ marginBottom: '14px' }}>Similar {tm.catLabel} in Ujjain</h2>
                        <div className="accent-line" style={{ marginBottom: '28px' }} />
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                            {related.map(c => (
                                <Link key={c.id} to={`/colonies/${c.slug}`} className="card" style={{ textDecoration: 'none', borderLeft: `3px solid ${tm.color}` }}>
                                    <div className="card-body">
                                        <h3 style={{ fontSize: '0.95rem', marginBottom: '6px' }}>{c.name}</h3>
                                        <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', margin: '0 0 6px' }}>{c.avgRate}</p>
                                        <p className="text-muted" style={{ fontSize: '0.78rem', lineHeight: '1.6', margin: '0 0 8px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{c.description}</p>
                                        <span style={{ color: tm.color, fontSize: '0.75rem', fontWeight: '600' }}>View Colony →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Internal links */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {[
                            { label: 'All Colonies', link: '/colonies-in-ujjain' },
                            { label: tm.catLabel, link: tm.catLink },
                            { label: 'Plots for Sale', link: '/plot-for-sale-ujjain' },
                            { label: 'Property Rates', link: '/ujjain-property-rates' },
                            { label: 'Sell Your Property', link: '/sell-property-ujjain' },
                            { label: `Area: ${col.linkedArea ? col.linkedArea.replace(/-/g, ' ') : 'Ujjain'}`, link: `/areas/${col.linkedArea || 'nanakheda'}` },
                        ].map((l, i) => (
                            <Link key={i} to={l.link} className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.3)', fontSize: '0.8rem', padding: '9px 16px' }}>{l.label} →</Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* dynamic FAQs */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Buying Property in {col.name}</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { q: `What is the current property rate in ${col.name}?`, a: `Current 2026 rates in ${col.name} average around ${col.avgRate}. This is the baseline  -  park-facing plots, corner plots, or those on wider roads (40+ ft) typically command a 10–15% premium. Rates also vary by plot size and exact phase within the colony.` },
                            { q: `Is ${col.name} a good investment in 2026?`, a: `Yes. ${col.name} is classified as a ${col.category} and is showing ${col.trend} growth momentum. The Simhastha 2028 infrastructure push is driving demand across Ujjain, and organized colonies like this one benefit from strong end-user demand and limited fresh supply.` },
                            { q: `Are there plots available for immediate construction in ${col.name}?`, a: `Availability depends on the colony\'s phase. Mature sectors have limited fresh developer stock, so buyers typically look at the resale market. In newer phases, builder inventory may still be available. We track all current listings in ${col.name} and can connect you with build-ready options.` },
                            { q: `Is property in ${col.name} legally safe to buy?`, a: `Legal safety depends on verifying a clear 30-year title chain and ${col.rera ? `MP-RERA registration (${col.rera})` : 'TNCP layout approval'}. We audit every listing for encumbrances, bank liens, and mutation status before recommending it to any buyer.` },
                            { q: `Can I get a bank loan to buy in ${col.name}?`, a: `Yes. Properties in organized colonies like ${col.name} with TNCP/RERA clearances are eligible for loans from SBI, HDFC, ICICI, and Axis Bank. Banks typically finance 75–80% of the registered value, provided your CIBIL score is above 700 and documents are clean.` },
                            { q: `What plot sizes are available in ${col.name}?`, a: `Plot sizes vary by phase and master plan. Generally, options range from compact 800–1,000 sqft plots suitable for duplex construction to larger 1,500–2,000+ sqft plots for full bungalows. We can shortlist options based on your specific size requirement and budget.` },
                            { q: `How far is ${col.name} from major Ujjain landmarks?`, a: `${col.name} is located within Ujjain\'s compact municipal boundary. Most core areas are within 15–25 minutes of Mahakaleshwar Temple, the main city market, and the Railway Station. Specific distances depend on the exact colony block  -  call us for a precise proximity assessment.` },
                            { q: `Are there commercial plots in ${col.name}?`, a: `Most of ${col.name} is designated for residential use. However, perimeter plots facing main arterial roads may have commercial or mixed-use zoning. Commercial use requires a Diversion Certificate from UDA. We will check zoning compliance before showing any commercial option.` },
                            { q: `What makes ${col.name} better than nearby colonies?`, a: `Its classification as a ${tm.catLabel} means organized infrastructure  -  wide internal roads, planned green spaces, and regulated layouts. This creates stronger resale demand compared to unorganized localities. The ${why[0]?.title || 'consistent appreciation'} is a direct result of this structured development approach.` },
                            { q: `How can I arrange a site visit to ${col.name}?`, a: `Call or WhatsApp +91 98266 44597 to book a guided site visit with Rajendra Kumawat. We\'ll show you available plots in ${col.name}, explain the master plan, and handle any negotiations  -  at zero cost and zero pressure.` }
                        ].map((faq, idx) => (
                            <details key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '18px 24px' }}>
                                <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: '600', fontSize: 'clamp(0.88rem,2vw,1rem)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none' }}>
                                    {faq.q}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '12px', flexShrink: 0 }}>+</span>
                                </summary>
                                <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.92rem', marginTop: '12px' }}>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading={`Market Insights: ${col.name} Investment Potential`}
                        content={`${col.name} is classified as a ${tm.catLabel} within Ujjain\'s real estate ecosystem. With current rates hovering around ${col.avgRate}, property here represents a targeted play on ${col.tier === 'premium' ? 'stable appreciation and high livability' : col.tier === 'corridor' ? 'infrastructure-driven growth' : 'branded township security'}.`}
                        keyFacts={[
                            `Current Market Rate: ${col.avgRate}`,
                            `Growth Trend: ${col.trend} momentum`,
                            `Classification: ${tm.catLabel}`,
                            `Legal Status: ${col.rera ? col.rera + ' verified' : 'Requires standard title verification'}`
                        ]}
                    />
                </div>
            </section>
        </>
    );
}




