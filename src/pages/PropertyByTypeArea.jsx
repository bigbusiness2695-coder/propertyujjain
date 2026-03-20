/**
 * PropertyByTypeArea.jsx  -  Programmatic SEO pages
 * Generates: /plots-in/:areaSlug, /houses-in/:areaSlug,
 *             /flats-in/:areaSlug, /commercial-property-in/:areaSlug
 *
 * Each area × type = unique, fully optimized page targeting
 * long-tail keywords like "plots in nanakheda ujjain"
 */
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { MapPin, Phone, ArrowRight, CheckCircle, TrendingUp, Shield } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import { areas } from '../data/areas';
import { rates } from '../data/rates';

/* ── Type config ─────────────────────────────────────────── */
const typeConfig = {
    plot: {
        label: 'Plots',
        labelSingular: 'Plot',
        urlPrefix: 'plots-in',
        urlFull: 'plot-for-sale-ujjain',
        keywords: (area) => `plots in ${area.name.toLowerCase()} ujjain, plot for sale ${area.name.toLowerCase()}, residential plots ${area.name.toLowerCase()}, NA plot ${area.name.toLowerCase()} ujjain`,
        h1: (area) => `Plots for Sale in ${area.name}, Ujjain`,
        desc: (area, rate) => `Buy verified residential plots in ${area.name}, Ujjain. Current rate: ₹${area.avgRate}/sqft. ${area.description.substring(0, 100)}. Free valuation by Rajendra Kumawat.`,
        metaDesc: (area) => `Verified residential plots for sale in ${area.name} Ujjain. RERA-approved, clear title, freehold land. Current rates & expert guidance by Rajendra Kumawat.`,
        schemaType: 'ResidentialProperty',
        priceNote: 'per sqft',
        faqs: (area, rateData) => [
            { question: `What is the plot rate in ${area.name}, Ujjain in 2026?`, answer: `Current plot rates in ${area.name} range from ₹${area.avgRate}/sqft depending on road width, plot size, and exact location within the colony. Contact Rajendra Kumawat on +91 98266 44597 for the latest rate.` },
            { question: `Are plots in ${area.name} RERA-approved?`, answer: `All newly developed township plots in ${area.name} exceeding 500 sqm area must be MP-RERA registered. Always verify the RERA number at mprera.mp.gov.in before purchase.` },
            { question: `Can I get a home loan for a plot in ${area.name}?`, answer: `Yes, banks finance 70% of the plot cost if the layout is TNCP/Municipality approved and the diversion certificate is in place. SBI, HDFC, and ICICI all operate active home loan branches in Ujjain.` },
            { question: `What is the minimum plot size available in ${area.name}?`, answer: `Plot sizes in ${area.name} typically start from 600 sqft for smaller residential plots, going up to 3,600 sqft for premium bungalow sites. Availability changes frequently  -  call for current inventory.` },
            { question: `Is a diversion certificate required for plots in ${area.name}?`, answer: `If the land is classified as agricultural (which is common on the periphery of ${area.name}), a Diversion Certificate (Parivartan Patra) under MP Land Revenue Code Section 172 is legally mandatory before any construction.` },
        ],
    },
    house: {
        label: 'Houses',
        labelSingular: 'House',
        urlPrefix: 'houses-in',
        urlFull: 'house-for-sale-ujjain',
        keywords: (area) => `houses in ${area.name.toLowerCase()} ujjain, house for sale ${area.name.toLowerCase()}, bungalow ${area.name.toLowerCase()} ujjain, independent house ${area.name.toLowerCase()}`,
        h1: (area) => `Houses for Sale in ${area.name}, Ujjain`,
        desc: (area) => `Buy verified independent houses & bungalows in ${area.name}, Ujjain. 2BHK–5BHK options available. Current rate: ₹${area.avgRate}/sqft. Expert guidance by Rajendra Kumawat.`,
        metaDesc: (area) => `Independent houses & bungalows for sale in ${area.name} Ujjain. 2BHK to 5BHK, verified title, all budgets. Call Rajendra Kumawat: +91 98266 44597.`,
        schemaType: 'House',
        priceNote: 'per sqft',
        faqs: (area) => [
            { question: `What is the price of a house in ${area.name}, Ujjain?`, answer: `House prices in ${area.name} range from ₹${area.avgRate}/sqft depending on construction quality, BHK configuration, and road access. A standard 2BHK independent house starts around ₹35–50 Lakh; premium villas range from ₹1 Crore upwards.` },
            { question: `Are 2BHK houses available in ${area.name} Ujjain?`, answer: `Yes, ${area.name} has a range of 2BHK and 3BHK independent houses and row houses available across multiple budget levels. New construction and resale inventory both exist. Contact us for current availability.` },
            { question: `Can I get a home loan for a house in ${area.name}?`, answer: `Banks finance up to 80–85% of the registered value for houses in ${area.name} built on TNCP-approved layouts with UDA-sanctioned building plans. Major banks like SBI, HDFC, and Axis Bank are active in Ujjain.` },
            { question: `How do I verify a house legally before buying in ${area.name}?`, answer: `You need: (1) 30-year Title Search Report, (2) Encumbrance Certificate, (3) Municipal Mutation in seller\'s name, (4) Property tax receipts, (5) Building Plan Sanction from UDA. PropertyUjjain handles full legal due diligence.` },
            { question: `Which is the best residential area near ${area.name} for a family home?`, answer: `${area.name} itself is rated "${area.type}"  -  ideal for ${area.type.includes('VIP') ? 'premium buyers wanting the best address in Ujjain' : area.type.includes('Premium') ? 'families seeking established infrastructure with consistent appreciation' : 'budget-conscious buyers seeking value with long-term growth potential'}.` },
        ],
    },
    flat: {
        label: 'Flats',
        labelSingular: 'Flat',
        urlPrefix: 'flats-in',
        urlFull: 'flat-for-sale-ujjain',
        keywords: (area) => `flats in ${area.name.toLowerCase()} ujjain, flat for sale ${area.name.toLowerCase()}, 2bhk flat ${area.name.toLowerCase()}, apartment ${area.name.toLowerCase()} ujjain`,
        h1: (area) => `Flats for Sale in ${area.name}, Ujjain`,
        desc: (area) => `Buy RERA-registered flats & apartments in ${area.name}, Ujjain. 1BHK, 2BHK, 3BHK options. Current rate: ₹${area.avgRate}/sqft. Expert guidance by Rajendra Kumawat.`,
        metaDesc: (area) => `RERA-registered 1BHK, 2BHK & 3BHK flats for sale in ${area.name} Ujjain. Verified inventory, bank-loan ready. Call Rajendra Kumawat: +91 98266 44597.`,
        schemaType: 'Apartment',
        priceNote: 'per sqft',
        faqs: (area) => [
            { question: `What is the flat price in ${area.name}, Ujjain?`, answer: `Flat prices in ${area.name} average ₹${area.avgRate}/sqft. A 1BHK flat (400–600 sqft) costs ₹15–30 Lakh; a 2BHK (800–1,100 sqft) ranges ₹35–65 Lakh depending on the project. Premium 3BHKs go above ₹80 Lakh.` },
            { question: `Are RERA-registered flats available in ${area.name} Ujjain?`, answer: `Yes. Any apartment project in ${area.name} with more than 8 units must be MP-RERA registered. Always verify the project registration at mprera.mp.gov.in before paying any token amount.` },
            { question: `Is ${area.name} good for renting out a flat in Ujjain?`, answer: `${area.name} offers rental yields of 3–6% depending on the flat size and exact colony. Proximity to Vikram University, AIIMS Ujjain, and the industrial belt creates consistent rental demand.` },
            { question: `What documents are needed to buy a flat in ${area.name}?`, answer: `Key documents: Sale Agreement, RERA registration number, Allotment Letter, Society NOC, Title Search Report, Encumbrance Certificate, and OC/CC certificate for completed projects.` },
            { question: `Which builders offer flats in ${area.name}, Ujjain?`, answer: `Several local and regional developers have active projects near ${area.name}. Contact PropertyUjjain on +91 98266 44597 for the latest verified project inventory with RERA numbers and pricing.` },
        ],
    },
    commercial: {
        label: 'Commercial Property',
        labelSingular: 'Commercial Property',
        urlPrefix: 'commercial-property-in',
        urlFull: 'commercial-property-ujjain',
        keywords: (area) => `commercial property in ${area.name.toLowerCase()} ujjain, shop for sale ${area.name.toLowerCase()}, office space ${area.name.toLowerCase()}, commercial plot ${area.name.toLowerCase()} ujjain`,
        h1: (area) => `Commercial Property in ${area.name}, Ujjain`,
        desc: (area) => `Buy verified commercial property in ${area.name}, Ujjain. Shops, offices, showrooms & warehouses. Current rate: ₹${area.avgRate}/sqft. Expert guidance by Rajendra Kumawat.`,
        metaDesc: (area) => `Verified commercial property in ${area.name} Ujjain  -  shops, offices, showrooms & warehouses. Strong rental yields 6–9%. Call Rajendra Kumawat: +91 98266 44597.`,
        schemaType: 'CommercialProperty',
        priceNote: 'per sqft',
        faqs: (area) => [
            { question: `What is the commercial property rate in ${area.name}, Ujjain?`, answer: `Commercial property in ${area.name} ranges from ₹${area.avgRate}/sqft for shops on main roads. Ground floor commercial showrooms command a premium of 20–40% over residential rates in the same locality.` },
            { question: `What is the rental yield for commercial property in ${area.name}?`, answer: `Well-located commercial shops in ${area.name} deliver 6–9% annual rental yield  -  significantly higher than residential (3–5%). High-footfall ground floor units near main roads command the best yields.` },
            { question: `Is commercial property investment good in ${area.name} Ujjain?`, answer: `${area.name} is classified as "${area.type}". Commercial properties here benefit from ${area.corridorReason || 'steady footfall and growing economic activity'}. The Simhastha 2028 effect is projected to boost commercial demand across all Ujjain zones.` },
            { question: `What types of commercial property are available in ${area.name}?`, answer: `Available options include retail shops (120–600 sqft), showroom units (600–2,400 sqft), office spaces, go-downs/warehouses (for industrial zones), and mixed-use commercial-residential developments.` },
            { question: `Are there RERA-approved commercial projects in ${area.name}?`, answer: `Yes. Commercial projects over 500 sqm require MP-RERA registration. Always demand the RERA registration certificate before booking any commercial unit. Verify at mprera.mp.gov.in.` },
        ],
    },
};

/* ── Component ───────────────────────────────────────────── */
export default function PropertyByTypeArea({ propertyType }) {
    const { areaSlug } = useParams();
    const area = areas.find(a => a.slug === areaSlug || a.id === areaSlug);

    if (!area) return <Navigate to="/property-for-sale-ujjain" replace />;

    const cfg = typeConfig[propertyType];
    if (!cfg) return <Navigate to="/property-for-sale-ujjain" replace />;

    const rateData = rates.find(r => r.slug === area.slug);
    const canonicalUrl = `/${cfg.urlPrefix}/${area.slug}`;
    const faqs = cfg.faqs(area, rateData);

    return (
        <>
            <SEOHead
                title={`${cfg.h1(area)}  -  Rates, Verified Listings 2026`}
                description={cfg.metaDesc(area)}
                canonicalUrl={canonicalUrl}
                keywords={cfg.keywords(area)}
                lastModified="2026-03-14"
                breadcrumbs={[
                    { name: 'Property for Sale', url: '/property-for-sale-ujjain' },
                    { name: area.name, url: `/areas/${area.slug}` },
                    { name: cfg.label, url: canonicalUrl },
                ]}
            />
            <SchemaMarkup
                type="BreadcrumbList"
                data={{
                    breadcrumbs: [
                        { name: 'Home', url: '/' },
                        { name: 'Property for Sale', url: '/property-for-sale-ujjain' },
                        { name: `Property in ${area.name}`, url: `/areas/${area.slug}` },
                        { name: `${cfg.label} in ${area.name}`, url: canonicalUrl },
                    ],
                }}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs }} />
            <SchemaMarkup type="LocalBusiness" />
            <SchemaMarkup
                type="Place"
                data={{ name: area.name, description: area.description }}
            />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a 0%,#16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <nav aria-label="Breadcrumb" style={{ marginBottom: '20px' }}>
                        <ol style={{ display: 'flex', gap: '6px', listStyle: 'none', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            <li><Link to="/" style={{ color: 'var(--accent)' }}>Home</Link></li>
                            <li style={{ color: 'var(--text-muted)' }}>/</li>
                            <li><Link to="/property-for-sale-ujjain" style={{ color: 'var(--accent)' }}>Property for Sale</Link></li>
                            <li style={{ color: 'var(--text-muted)' }}>/</li>
                            <li><Link to={`/areas/${area.slug}`} style={{ color: 'var(--accent)' }}>{area.name}</Link></li>
                            <li style={{ color: 'var(--text-muted)' }}>/</li>
                            <li style={{ color: 'white' }}>{cfg.label}</li>
                        </ol>
                    </nav>

                    <span style={{ display: 'inline-block', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', padding: '5px 16px', borderRadius: '30px', marginBottom: '16px', fontSize: '0.78rem', fontWeight: '700', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {area.type}
                    </span>

                    <h1 style={{ color: 'white', marginBottom: '16px' }}>
                        {cfg.label} for Sale in <span style={{ color: 'var(--accent)' }}>{area.name}</span>, Ujjain
                    </h1>
                    <div className="accent-line" style={{ marginBottom: '20px' }} />

                    <p style={{ color: '#94a3b8', maxWidth: '680px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)', marginBottom: '28px' }}>
                        {cfg.desc(area, rateData)}
                    </p>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
                        <div style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', padding: '10px 20px', borderRadius: '10px', color: 'white' }}>
                            <span style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1.1rem' }}>₹{area.avgRate}</span>
                            <span style={{ color: '#64748b', fontSize: '0.8rem', marginLeft: '5px' }}>/ sqft</span>
                        </div>
                        <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', padding: '10px 20px', borderRadius: '10px' }}>
                            <span style={{ color: '#22c55e', fontWeight: '700' }}>↑ Trending Up</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary">
                            <Phone size={16} style={{ marginRight: '8px' }} aria-hidden="true" /> Call: +91 98266 44597
                        </a>
                        <a href={`https://wa.me/919826644597?text=I am interested in ${cfg.labelSingular} in ${area.name}, Ujjain.`} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            💬 WhatsApp Inquiry
                        </a>
                    </div>
                </div>
            </section>

            {/* Area Overview */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '32px' }}>
                        <div>
                            <h2>{area.name}  -  Area Overview</h2>
                            <div className="accent-line" style={{ marginBottom: '16px' }} />
                            <p className="text-muted" style={{ lineHeight: '1.85' }}>{area.description}</p>

                            <div style={{ marginTop: '24px' }}>
                                <h3 style={{ fontSize: '1rem', marginBottom: '12px' }}>Key Landmarks Near {area.name}</h3>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {area.landmarks.map((lm, i) => (
                                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#94a3b8', fontSize: '0.92rem' }}>
                                            <MapPin size={14} color="var(--accent)" aria-hidden="true" />
                                            {lm}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>Why Buy {cfg.label} in {area.name}?</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {[
                                    { icon: TrendingUp, text: area.corridorReason || `${area.type}  -  strong appreciation potential` },
                                    { icon: Shield, text: 'All properties personally verified by Rajendra Kumawat' },
                                    { icon: CheckCircle, text: 'RERA-registered projects available' },
                                    { icon: CheckCircle, text: 'Complete documentation support & legal guidance' },
                                ].map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                        <item.icon size={16} color="var(--accent)" style={{ marginTop: '3px', flexShrink: 0 }} aria-hidden="true" />
                                        <span style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: '1.6' }}>{item.text}</span>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginTop: '24px', padding: '20px', background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.15)', borderRadius: '12px' }}>
                                <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '8px' }}>Government guideline rate</p>
                                <p style={{ color: 'white', fontWeight: '700' }}>{area.guidelineRate || 'Market Linked'}</p>
                                <p style={{ color: '#64748b', fontSize: '0.78rem', marginTop: '6px' }}>Actual market rates are {area.type.includes('VIP') ? '3–4x' : '2–3x'} higher</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Type Pages */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>More Property Types in {area.name}</h2>
                    <div className="accent-line" style={{ margin: '0 auto 32px' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: '16px' }}>
                        {Object.entries(typeConfig)
                            .filter(([k]) => k !== propertyType)
                            .map(([k, tc]) => (
                                <Link key={k} to={`/${tc.urlPrefix}/${area.slug}`} className="card" style={{ textDecoration: 'none', textAlign: 'center', padding: '20px' }}>
                                    <p style={{ color: 'var(--accent)', fontWeight: '700', marginBottom: '6px' }}>{tc.label}</p>
                                    <p className="text-muted" style={{ fontSize: '0.82rem' }}>in {area.name}, Ujjain</p>
                                    <ArrowRight size={14} color="var(--accent)" style={{ marginTop: '8px' }} aria-hidden="true" />
                                </Link>
                            ))}
                        <Link to={`/areas/${area.slug}`} className="card" style={{ textDecoration: 'none', textAlign: 'center', padding: '20px' }}>
                            <p style={{ color: 'var(--accent)', fontWeight: '700', marginBottom: '6px' }}>All Property</p>
                            <p className="text-muted" style={{ fontSize: '0.82rem' }}>in {area.name}, Ujjain</p>
                            <ArrowRight size={14} color="var(--accent)" style={{ marginTop: '8px' }} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '860px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>FAQs  -  {cfg.label} in {area.name}, Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 32px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {faqs.map((faq, idx) => (
                            <details key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: 'clamp(16px,3vw,24px)' }}>
                                <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: '600', fontSize: 'clamp(0.9rem,2vw,1rem)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none' }}>
                                    {faq.question}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '12px', flexShrink: 0 }}>+</span>
                                </summary>
                                <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.92rem', marginTop: '12px' }}>{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: 'var(--surface)', padding: 'clamp(48px,7vw,80px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '14px' }}>Find Verified {cfg.label} in {area.name} Today</h2>
                    <p className="text-muted" style={{ maxWidth: '560px', margin: '0 auto 28px', lineHeight: '1.8' }}>
                        Rajendra Kumawat will shortlist verified {cfg.label.toLowerCase()} in {area.name} matching your budget within 24 hours.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary">
                            <Phone size={16} style={{ marginRight: '8px' }} /> Call Now
                        </a>
                        <Link to={`/${cfg.urlFull}`} className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            All {cfg.label} in Ujjain →
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}




