import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle, ArrowRight, TrendingUp, Star, Building2, Globe, Phone, MessageCircle } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';
import { premiumColonies, corridorColonies, tirupatiColonies } from '../data/coloniesData';

const trendColor = { up: '#22c55e', flat: '#94a3b8', down: '#ef4444' };

function ColonyCard({ col, accentColor }) {
    return (
        <Link to={`/colonies/${col.slug}`} className="card" style={{ textDecoration: 'none', borderLeft: `3px solid ${accentColor}` }}>
            <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px', gap: '8px' }}>
                    <h3 style={{ fontSize: '0.97rem', margin: 0 }}>{col.name}</h3>
                    <span style={{ fontSize: '0.68rem', fontWeight: '700', padding: '2px 8px', borderRadius: '12px', background: `${trendColor[col.trendDir]}15`, color: trendColor[col.trendDir], border: `1px solid ${trendColor[col.trendDir]}25`, flexShrink: 0 }}>{col.trend}</span>
                </div>
                <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', margin: '0 0 6px' }}>{col.avgRate}</p>
                {col.rera && <p style={{ color: '#22c55e', fontSize: '0.72rem', fontWeight: '600', margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle size={10} /> {col.rera}</p>}
                <p className="text-muted" style={{ fontSize: '0.8rem', lineHeight: '1.6', margin: '0 0 10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{col.description}</p>
                <span style={{ color: accentColor, fontSize: '0.77rem', fontWeight: '600' }}>View Colony Details →</span>
            </div>
        </Link>
    );
}

function CategoryPage({ tier, title, metaTitle, metaDesc, canonical, heroSubtitle, accentColor, Icon, data, whyPoints, relatedLinks }) {
    return (
        <>
            <SEOHead title={metaTitle} description={metaDesc} canonicalUrl={canonical} keywords={`${tier} colonies ujjain, ${title.toLowerCase()}, ujjain residential areas 2026`} />
            <SchemaMarkup type="BreadcrumbList" data={{ breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Colonies', url: '/colonies-in-ujjain' }, { name: title, url: canonical }] }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(160deg,rgba(5,5,16,0.88) 0%,rgba(10,10,26,0.75) 100%), url("/images/hero-ujjain.webp") center/cover no-repeat', padding: 'clamp(48px,7vw,90px) 0 clamp(36px,5vw,64px)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,1fr) minmax(260px,360px)', gap: 'clamp(28px,5vw,56px)', alignItems: 'start' }}>
                        <div>
                            <nav aria-label="Breadcrumb" style={{ marginBottom: '14px' }}>
                                <ol style={{ display: 'flex', gap: '6px', listStyle: 'none', fontSize: '0.78rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                                    <li><Link to="/" style={{ color: 'var(--accent)' }}>Home</Link></li><li>/</li>
                                    <li><Link to="/colonies-in-ujjain" style={{ color: 'var(--accent)' }}>Colonies</Link></li><li>/</li>
                                    <li style={{ color: 'white' }}>{title}</li>
                                </ol>
                            </nav>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '14px', padding: '8px 16px', borderRadius: '20px', background: `${accentColor}15`, border: `1px solid ${accentColor}30` }}>
                                <Icon size={14} color={accentColor} />
                                <span style={{ color: accentColor, fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{title}</span>
                            </div>
                            <h1 style={{ color: 'white', marginBottom: '14px' }}>{title} in <span style={{ color: 'var(--accent)' }}>Ujjain</span></h1>

                            <p style={{ color: '#94a3b8', fontSize: 'clamp(0.93rem,2vw,1.08rem)', lineHeight: '1.85', margin: '20px 0 24px', maxWidth: '580px' }}>{heroSubtitle}</p>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                <a href="tel:+919826644597" className="btn btn-primary"><Phone size={14} style={{ marginRight: '7px' }} /> Call Expert</a>
                                <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.4)' }}><MessageCircle size={14} style={{ marginRight: '7px' }} /> WhatsApp</a>
                            </div>
                        </div>
                        <div className="card" style={{ backdropFilter: 'blur(20px)', background: 'rgba(10,10,26,0.92)', border: '1px solid var(--border)' }}>
                            <div className="card-body" style={{ padding: 'clamp(18px,3vw,28px)' }}>
                                <LeadForm title={`Find ${title.split(' ')[0]} Colony`} subtitle="Share your budget  -  we\'ll suggest the best match." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why section */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '0' }}>
                        {whyPoints.map((pt, i) => (
                            <div key={i} className="card">
                                <div className="card-body">
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${accentColor}15`, border: `1px solid ${accentColor}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                                        <CheckCircle size={18} color={accentColor} />
                                    </div>
                                    <h3 style={{ fontSize: '0.92rem', marginBottom: '6px' }}>{pt.title}</h3>
                                    <p className="text-muted" style={{ fontSize: '0.83rem', lineHeight: '1.7', margin: 0 }}>{pt.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Colony grid */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '14px' }}>All {title} in Ujjain ({data.length})</h2>
                    <div className="accent-line" style={{ marginBottom: '32px' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                        {data.map(col => <ColonyCard key={col.id} col={col} accentColor={accentColor} />)}
                    </div>
                </div>
            </section>

            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading={`Market Insights: ${title} Market 2026`}
                        content={`An in-depth look at ${title.toLowerCase()} in Ujjain. These areas represent strategic investments combining strong livability fundamentals with validated property appreciation. Current market conditions heavily favor early entry into these specific colonies.`}
                        keyFacts={[
                            "Investment Profile: High demand, stable appreciation",
                            "Regulatory Status: Fully TNCP / RERA approved",
                            "Target Buyer: Families, NRIs, and Long-Term Investors",
                            "Market Verdict: Strong Buy signal for 2026-2030 cycle"
                        ]}
                    />
                </div>
            </section>
            {/* FAQs */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  {title}</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { q: `What exactly defines ${title.toLowerCase()} in Ujjain?`, a: `These are specific residential zones characterized by ${whyPoints[0].body} They offer a higher standard of living and investment security compared to unorganized developments.` },
                            { q: `Are plots available for immediate registration here?`, a: `Yes, the majority of properties listed under this category have clear titles and are ready for immediate registry at the Ujjain Sub-Registrar office.` },
                            { q: `How do property rates here compare to the city average?`, a: `Because of their premium nature and established infrastructure, rates in these colonies generally command a 15-25% premium over the Ujjain city average, but they also appreciate much faster.` },
                            { q: `What is the typical profile of buyers in these colonies?`, a: `Buyers are typically established professionals, business owners from Indore/Ujjain, and NRIs looking for safe, high-quality residential environments for their families or long-term investment portfolios.` },
                            { q: `Is Narmada water supply available?`, a: `Yes, established and premium townships in Ujjain prioritize basic civic amenities. Most of these colonies are fully integrated with the municipal Narmada water supply network.` },
                            { q: `Do these colonies have active Resident Welfare Associations (RWAs)?`, a: `Absolutely. A key feature of premium and established townships is an active RWA that manages security, park maintenance, and festival celebrations, ensuring a strong community fabric.` },
                            { q: `Are there commercial shops inside these townships?`, a: `Most large master-planned townships (like those on Dewas road) feature dedicated commercial blocks or convenience stores at the entrance, ensuring residents have easy access to daily necessities.` },
                            { q: `How strictly are building bylaws enforced here?`, a: `Very strictly. To maintain the colony\'s premium aesthetic and legal standing, all construction must adhere to Ujjain Development Authority (UDA) approved elevations and setback margins.` },
                            { q: `Is the environment quiet and pollution-free?`, a: `Yes, these colonies are intentionally situated away from heavy industrial zones and chaotic wholesale markets, offering a peaceful, low-pollution residential sanctuary.` },
                            { q: `How can I schedule a guided tour of these colonies?`, a: `You can contact Rajendra Kumawat directly to schedule a curated tour of the best plots and houses currently available for sale in this specific category.` }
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

            {/* Related */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Related Pages</h2>
                    <div className="accent-line" style={{ margin: '0 auto 28px' }} />
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {relatedLinks.map((l, i) => (
                            <Link key={i} to={l.link} className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.3)', fontSize: '0.82rem', padding: '10px 18px' }}>{l.label} →</Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

const sharedLinks = [
    { label: 'All Colonies Hub', link: '/colonies-in-ujjain' },
    { label: 'Plot for Sale', link: '/plot-for-sale-ujjain' },
    { label: 'Property Rates', link: '/ujjain-property-rates' },
    { label: 'Sell Your Property', link: '/sell-property-ujjain' },
    { label: 'Colonisers Hub', link: '/colonisers-in-ujjain' },
];

export function PremiumColonies() {
    return <CategoryPage
        tier="premium" title="Premium Established Colonies" accentColor="#f59e0b" Icon={Star}
        metaTitle="Premium Colonies in Ujjain  -  Established Residential Localities (2026)"
        metaDesc="Explore Ujjain\'s premium established residential colonies  -  Nanakheda, Sethi Nagar, Freeganj, Vasant Vihar, Rishi Nagar and more. Verified 2026 pricing and investment analysis."
        canonical="/premium-colonies-in-ujjain"
        data={premiumColonies}
        heroSubtitle="Ujjain\'s most established and sought-after residential colonies  -  proven infrastructure, top livability, and consistent appreciation backed by decades of proven demand."
        whyPoints={[
            { title: 'Stability & Livability', body: 'Mature infrastructure, maintained roads, parks, and civic services make premium colonies the top choice for families and NRIs.' },
            { title: 'Demand-Supply Balance', body: 'Limited new inventory in established zones creates structural support for prices  -  values are defended by scarcity.' },
            { title: 'Consistent Appreciation', body: '10–15% annual appreciation without speculative risk. The reliable, steady growth play in Ujjain\'s market.' },
        ]}
        relatedLinks={sharedLinks}
    />;
}

export function GrowingColonies() {
    return <CategoryPage
        tier="corridor" title="Growing Corridor Colonies" accentColor="#22c55e" Icon={TrendingUp}
        metaTitle="Growing Colonies in Ujjain  -  Corridor Investment Areas 2026"
        metaDesc="Invest in Ujjain\'s fastest-growing corridor colonies  -  Dewas Road, Indore Road, Agar Road, Nagziri. Simhastha 2028, Metro impact and infrastructure upgrades driving appreciation."
        canonical="/growing-colonies-in-ujjain"
        data={corridorColonies}
        heroSubtitle="Ujjain\'s fastest-appreciating investment corridors  -  road expansion, Simhastha infrastructure investment, Metro connectivity, and industrial growth are compounding upside across these zones right now."
        whyPoints={[
            { title: 'Road Expansion Impact', body: 'Eight-lane highway upgrade and Simhastha arterial road works are directly improving every major corridor  -  infrastructure investment feeds into land values.' },
            { title: 'Metro Connectivity', body: 'The Indore–Ujjain Metro unlocks Indore\'s economic catchment for Ujjain. Pre-Metro pricing on Indore Road is still available in 2026.' },
            { title: 'Simhastha 2028 Spillover', body: '₹18,840 crore of permanent infrastructure is being built ahead of Simhastha 2028. Corridor colonies near the main entry routes benefit first.' },
        ]}
        relatedLinks={sharedLinks}
    />;
}

export function TirupatiColonies() {
    return <CategoryPage
        tier="tirupati" title="Tirupati Township Colonies" accentColor="#3b82f6" Icon={Building2}
        metaTitle="Tirupati Colonies in Ujjain  -  RERA-Registered Township Projects 2026"
        metaDesc="Complete guide to all Tirupati Builder colonies in Ujjain  -  Vista Park, Crystal Premium, Silicon City, Infinity, Nirvana City and more. RERA registered, verified pricing."
        canonical="/tirupati-colonies-in-ujjain"
        data={tirupatiColonies}
        heroSubtitle="All 10 RERA-registered gated township projects by Tirupati Builders / YDA Real Estate in Ujjain. From the largest master-planned township (Silicon City, 120+ acres) to luxury villa communities (Crystal Premium) and affordable branded colonies (Tirupati Town)."
        whyPoints={[
            { title: 'RERA Registered  -  Fully Protected', body: 'All Tirupati projects carry RERA registration  -  legal delivery timelines, specification protection, and builder accountability are legally mandated.' },
            { title: 'Gated Community & Amenities', body: 'Clubhouses, parks, internal roads, security, boundary walls  -  full infrastructure built upfront, not promised later.' },
            { title: 'Developer Brand Demand', body: 'Tirupati brand name drives independent buyer demand  -  resale market for Tirupati plots is significantly more liquid than standalone plots.' },
        ]}
        relatedLinks={sharedLinks}
    />;
}

export function NewTownshipColonies() {
    const newData = tirupatiColonies.filter(c => ['tirupati-silicon-city', 'tirupati-infinity', 'tirupati-nirvana-city', 'tirupati-crystal-premium', 'tirupati-vista-park', 'tirupati-vistara'].includes(c.id));
    return <CategoryPage
        tier="new-township" title="New Township Colonies" accentColor="#a78bfa" Icon={Globe}
        metaTitle="New Township Colonies in Ujjain  -  Latest Projects 2025–26"
        metaDesc="Explore the latest new township developments and gated communities in Ujjain  -  RERA-approved, fully planned, with pre-launch and Phase 2 booking open."
        canonical="/new-township-colonies-in-ujjain"
        data={newData}
        heroSubtitle="The newest and most strategically positioned township developments in Ujjain  -  pre-launch opportunities, Phase 2 openings, and emerging gated communities on Ujjain\'s fastest-growing corridors."
        whyPoints={[
            { title: 'Pre-Launch Pricing', body: 'New township launches offer the earliest entry pricing  -  the best time to invest is before the project reaches full capacity.' },
            { title: 'Planned Infrastructure', body: 'New townships come with full planned infrastructure  -  unlike older colonies, everything is built to a master plan from the start.' },
            { title: 'Growth Corridor Positioning', body: 'The newest townships are positioned on Dewas Road and Indore Road  -  the corridors with the strongest infrastructure tailwinds.' },
        ]}
        relatedLinks={sharedLinks}
    />;
}




