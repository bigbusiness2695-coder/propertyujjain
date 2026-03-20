import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, Shield, Award, Users, CheckCircle, MessageCircle, TrendingUp, MapPin, Map, Home as HomeIcon, Building2, Store, BarChart3, Hammer, TrendingUp as Trend, Landmark, Train, Factory, Globe, Star, BadgeCheck } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';
import { areas } from '../data/areas';
import { rates } from '../data/rates';

/* ── Static data ─────────────────────────────────────────── */

const categories = [
    { Icon: Map, color: '#22c55e', img: '/images/plot-land.webp', label: 'Plots for Sale', link: '/plot-for-sale-ujjain', sub: 'Freehold residential & commercial' },
    { Icon: HomeIcon, color: '#3b82f6', img: '/images/house-bungalow.webp', label: 'Houses for Sale', link: '/house-for-sale-ujjain', sub: '2BHK – 5BHK independent homes' },
    { Icon: Building2, color: '#a78bfa', img: '/images/commercial-building.webp', label: 'Commercial Property', link: '/commercial-property-ujjain', sub: 'Shops, offices & warehouses' },
    { Icon: Landmark, color: '#f59e0b', img: '/images/township-colony.webp', label: 'Colonisers', link: '/colonisers-in-ujjain', sub: 'Top township developers' },
    { Icon: BarChart3, color: '#ec4899', img: '/images/property-rates.webp', label: 'Property Rates', link: '/ujjain-property-rates', sub: 'Area-wise rate guide 2026' },
    { Icon: Hammer, color: '#14b8a6', img: '/images/home-construction.webp', label: 'Construction Services', link: '/construction-services-ujjain', sub: 'Bespoke bungalow building' },
];

const whyInvest = [
    { Icon: TrendingUp, color: '#22c55e', title: '₹483 Crore Revenue  -  Strong Market', body: 'Ujjain property registrations have crossed ₹483 crore, reflecting 10.52% revenue growth and strong buyer confidence. This is one of the clearest signals of how rapidly ujjain real estate is maturing as an investment market.' },
    { Icon: Star, color: '#f59e0b', title: 'Simhastha Kumbh 2028', body: '10 crore+ pilgrims expected in 2028. ₹5,000 crore+ in pre-Simhastha government investment in roads, ghats, hotels, and pilgrim infrastructure  -  creating long-term appreciation for property in ujjain on key entry corridors.' },
    { Icon: Landmark, color: '#a78bfa', title: 'Mahakal Lok Corridor', body: 'The ₹856 crore Mahakal Lok Corridor (Phase 1 complete) has already transformed central Ujjain, increasing footfall 3x, boosting commercial demand, and delivering 35–50% residential appreciation near Mahakaleshwar Temple.' },
    { Icon: Train, color: '#3b82f6', title: 'Indore–Ujjain Metro Rail', body: 'The proposed Metro will reduce Indore–Ujjain travel to 30 minutes, integrating two major economic markets. Properties on the Indore Road corridor are already seeing 15–25% pre-Metro appreciation in 2026.' },
    { Icon: Factory, color: '#f97316', title: 'DMIC & Industrial Growth', body: 'The Delhi-Mumbai Industrial Corridor influence zone and growing industrial clusters in Maksi, Tarana, and Nagda are creating sustained employment-linked demand across Ujjain\'s residential and rental market.' },
    { Icon: Globe, color: '#14b8a6', title: 'Indore–Ujjain–Dewas–Dhar Regional Plan', body: 'The proposed metropolitan integration of Indore, Ujjain, Dewas, and Dhar into a unified economic corridor will make Ujjain the spiritual and residential anchor of central India\'s fastest-growing urban zone.' },
];

const projects = [
    { name: 'Tirupati Crystal Premium', location: 'Nanakheda', type: 'Villas & Premium Plots', status: 'Ongoing' },
    { name: 'Tirupati Silicon City', location: 'Dewas Road', type: 'Township Development', status: 'Booking Open' },
    { name: 'Om Sai', location: 'Indore Road', type: 'Plotted Colony', status: 'Ready to Move' },
    { name: 'Sankalp Mangal Residency', location: 'Agar Road', type: 'Affordable Residential Plots', status: 'Ongoing' },
];

const stats = [
    { value: '₹483 Cr', label: 'Registration Revenue' },
    { value: '500+', label: 'Properties Sold' },
    { value: '1,000+', label: 'Happy Clients' },
    { value: '15+', label: 'Years in Ujjain' },
];

const legalItems = [
    { item: 'RERA Registration (mprera.mp.gov.in)', desc: 'Mandatory for all new residential projects above 500 sqmt.' },
    { item: 'Title Verification (30-year search)', desc: 'Confirms clear, undisputed ownership for the past 30 years.' },
    { item: 'Diversion Certificate', desc: 'Required for agricultural land converted to residential use.' },
    { item: 'Encumbrance Certificate', desc: 'No pending loans or legal claims on the property.' },
    { item: 'Khasra / Land Records (MP Bhulekh)', desc: 'Revenue Dept. records must match the physical plot boundaries.' },
];

const faqs = [
    { q: 'Is Ujjain good for property investment in 2026?', a: 'Yes. Ujjain property has recorded over 10% revenue growth year-on-year, driven by the Simhastha 2028 mega-event (10 crore+ pilgrims expected), the ₹856 crore Mahakal Lok Corridor, and the upcoming Indore-Ujjain Metro project. Government infrastructure spending is at an all-time high, making 2025-2027 an ideal window to buy before prices peak closer to 2028.' },
    { q: 'Which area is best to buy property in Ujjain?', a: 'It depends on your goal. For a family home in a mature, well-connected neighbourhood, Nanakheda and Sethi Nagar are the top picks. For long-term plot investment with the highest appreciation potential, Dewas Road, Indore Road, and Agar Road corridors offer excellent returns. For commercial investment near pilgrimage traffic, the Mahakal Temple area is unmatched.' },
    { q: 'What is the current property rate in Ujjain?', a: 'As of 2026, the citywide average is around ₹6,886 per sqft. Entry-level plots on the outer ring (Nagziri, Agar Road) start from ₹2,954/sqft. Premium residential areas (Nanakheda, Sethi Nagar) range from ₹5,000–₹8,000/sqft. Commercial properties near Mahakal Temple can reach ₹15,000–₹23,000/sqft. Rates vary by road width, plot facing, and exact location.' },
    { q: 'What is the difference between TNCP and RERA approved plots?', a: 'TNCP (Town and Country Planning) is the layout approval  -  it legally converts agricultural land into residential/commercial zoning and validates the road and plot dimensions. MP-RERA is the regulatory watchdog for new developer projects  -  it mandates delivery timelines and protects buyer funds. For complete safety, look for plots that have both: a TNCP-approved layout AND an MP-RERA registration if sold by a developer.' },
    { q: 'Is RERA mandatory for buying property in Ujjain?', a: 'MP-RERA registration is mandatory for any new residential or commercial project with a footprint exceeding 500 sq meters. You can verify a project\'s RERA status at mprera.mp.gov.in. For resale properties (buying directly from an individual owner), RERA does not apply  -  but a thorough 30-year title search and clear mutation are essential.' },
    { q: 'Can NRIs buy property or agricultural land in Ujjain?', a: 'NRIs and OCIs can freely purchase residential and commercial property in Ujjain under RBI/FEMA guidelines. However, purchasing agricultural land, farmhouses, or plantation properties is not permitted for NRIs without special RBI approval. Rajendra Kumawat regularly assists NRI clients and can coordinate with a local CA to ensure full compliance.' },
    { q: 'How do I sell my property in Ujjain quickly?', a: 'The fastest sales happen when three things are in place: accurate market pricing, clean legal documents, and access to serious buyers. Call Rajendra Kumawat at +91 98266 44597 for a free market valuation. With a database of 1,200+ verified buyers actively searching in Ujjain, most well-priced properties close within 30 to 60 days.' },
    { q: 'What documents do I need to buy property in Ujjain?', a: 'Key documents to verify before buying: (1) 30-year title search confirming clear ownership chain, (2) Khasra/Khatoni land records from MP Bhulekh, (3) Encumbrance Certificate (no bank loans on the property), (4) Diversion Certificate if the land was originally agricultural, (5) TNCP layout approval for plotted developments, (6) Mutation (Namantaran) in seller\'s name. Our team reviews all documents before recommending any property.' },
    { q: 'What are the Stamp Duty and Registry charges in Ujjain?', a: 'In Madhya Pradesh, stamp duty is 7.5% for male buyers and 5.5% for female buyers. Registry fees are an additional 3% of the property\'s government guideline value (collector rate). Total registration cost typically adds 8.5%–10.5% on top of the agreed sale price. Registering in a woman\'s name saves approximately 2%  -  worth considering for large transactions.' },
    { q: 'Can I get a home loan or plot loan easily in Ujjain?', a: 'Yes. SBI, HDFC, ICICI, and LIC Housing Finance all actively lend for property purchases in Ujjain. Plot loans are available for TNCP-approved layouts. Home loans (construction) are available for residential plots with approved building plans. Banks typically finance 75–80% of the property value. The process is smooth when documents are clear and CIBIL score is above 700.' }
];

/* ── Component ───────────────────────────────────────────── */

export default function Home() {
    return (
        <>
            <SEOHead
                title="Property in Ujjain  -  Buy, Sell & Invest | PropertyUjjain.com"
                description="Buy verified property in Ujjain: plots, houses, flats & commercial space. Rates ₹6,886/sqft. Simhastha 2028 infrastructure. Expert guidance by Rajendra Kumawat."
                canonicalUrl="/"
                keywords="property in ujjain, ujjain property, buy property in ujjain, real estate in ujjain, plot in ujjain, house for sale ujjain, ujjain property rates, ujjain real estate 2026"
                lastModified="2026-03-14"
                publishedTime="2024-01-01"
            />
            <SchemaMarkup type="LocalBusiness" />
            <SchemaMarkup type="Organization" />
            <SchemaMarkup type="WebSite" />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />
            <SchemaMarkup type="ItemList" data={{
                name: 'Property for Sale in Ujjain',
                description: 'Verified property listings across Ujjain',
                items: areas.map(a => ({ name: `Property in ${a.name}`, url: `/areas/${a.slug}` })),
            }} />

            {/* ── S1: HERO ────────────────────────────────────────── */}
            <section
                aria-label="Property in Ujjain  -  Hero"
                style={{
                    background: 'linear-gradient(160deg,rgba(5,5,16,0.60) 0%,rgba(10,10,26,0.75) 100%),url("/images/hero-ujjain.webp") center/cover no-repeat',
                    padding: 'clamp(60px,8vw,100px) 0 clamp(48px,6vw,80px)',
                    borderBottom: '1px solid var(--border)',
                }}
            >
                <div className="container">
                    <div className="hero-grid" style={{ gap: 'clamp(32px,5vw,64px)', alignItems: 'start' }}>

                        {/* Hero copy */}
                        <div style={{ paddingRight: 'clamp(0px, 2vw, 40px)', paddingTop: '20px' }}>
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                background: 'rgba(212,175,55,0.15)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                                border: '1px solid rgba(212,175,55,0.4)', padding: '8px 20px', borderRadius: '30px',
                                marginBottom: '28px', fontSize: 'clamp(0.75rem,1.5vw,0.85rem)', fontWeight: '700',
                                color: '#fcd34d', letterSpacing: '0.15em', textTransform: 'uppercase',
                                boxShadow: '0 4px 20px rgba(212,175,55,0.1)'
                            }}>
                                <Award size={15} aria-hidden="true" style={{ color: '#fcd34d' }} /> Ujjain\'s Precision Realtors
                            </div>
                            <h1 style={{
                                color: 'white', marginBottom: '18px', lineHeight: '1.15',
                                textShadow: '0 10px 30px rgba(0,0,0,0.5)',
                                fontFamily: "'Playfair Display', serif"
                            }}>
                                Property in Ujjain –<br />
                                <span style={{
                                    background: 'linear-gradient(135deg, #fcd34d, #cf9c3f)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    textShadow: '0 4px 15px rgba(212,175,55,0.3)'
                                }}>Buy, Sell &amp; Invest</span>{' '}
                                <br />with Trusted Experts
                            </h1>

                            <p style={{
                                color: '#e2e8f0', fontSize: 'clamp(1.05rem,2.2vw,1.25rem)', lineHeight: '1.7',
                                marginBottom: '20px', maxWidth: '620px', textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                                fontWeight: '400', marginTop: '16px'
                            }}>
                                Find the finest plots, houses, commercial properties, and premium townships in Ujjain, Madhya Pradesh. Every property listed on <strong style={{ color: 'var(--accent)' }}>PropertyUjjain.com</strong> is strictly verified for clear title by <strong style={{ color: 'white', fontWeight: '600' }}>Rajendra Kumawat</strong> (15+ years experience, 500+ secure transactions).
                            </p>
                            <p style={{ color: '#94a3b8', fontSize: 'clamp(0.9rem,2vw,1.05rem)', lineHeight: '1.7', marginBottom: '40px', maxWidth: '560px' }}>
                                Whether you want to buy property in Ujjain or sell at top market rates, our deep knowledge of Ujjain real estate ensures you get the right deal  -  transparent, fast, and legally bulletproof.
                            </p>
                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                                <Link to="/property-for-sale-ujjain" className="btn" style={{
                                    padding: 'clamp(14px,2.5vw,18px) clamp(24px,4vw,44px)',
                                    background: 'linear-gradient(135deg, #cf9c3f, #a07628)',
                                    color: '#000',
                                    fontWeight: '700',
                                    borderRadius: '12px',
                                    boxShadow: '0 10px 25px rgba(212,175,55,0.3)',
                                    border: 'none',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    fontSize: '0.9rem'
                                }}>
                                    View Properties <ArrowRight size={18} style={{ marginLeft: '10px' }} />
                                </Link>
                                <Link to="/sell-property-ujjain" className="btn btn-outline" style={{
                                    padding: 'clamp(14px,2.5vw,18px) clamp(24px,4vw,40px)', color: 'white',
                                    borderColor: 'rgba(255,255,255,0.3)', backdropFilter: 'blur(10px)',
                                    borderRadius: '12px', fontWeight: '600'
                                }}>
                                    Sell Property
                                </Link>
                                <a href="tel:+919826644597" className="btn btn-outline" style={{
                                    padding: 'clamp(14px,2.5vw,18px) clamp(20px,3vw,30px)', color: '#fcd34d',
                                    borderColor: 'rgba(212,175,55,0.5)', backdropFilter: 'blur(10px)',
                                    borderRadius: '12px', fontWeight: '600'
                                }} aria-label="Call Now">
                                    <Phone size={18} style={{ marginRight: '8px' }} /> Call
                                </a>
                                <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn" style={{
                                    padding: 'clamp(14px,2.5vw,18px) clamp(20px,3vw,30px)', color: 'white',
                                    background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.4)',
                                    backdropFilter: 'blur(10px)', borderRadius: '12px', fontWeight: '600'
                                }}>
                                    <MessageCircle size={18} style={{ marginRight: '8px', color: '#4ade80' }} /> WhatsApp
                                </a>
                            </div>
                        </div>

                        {/* Above-fold Lead Form */}
                        <div className="luxury-card" style={{
                            position: 'sticky', top: 'calc(var(--header-height) + 20px)',
                            borderRadius: '24px'
                        }}>
                            <div className="card-body" style={{ padding: 'clamp(28px,3vw,40px)' }}>
                                <LeadForm title="Request Latest Price" subtitle="Share your requirement  -  Rajendra will respond within 2 hours." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── S1b: STATS BAR ──────────────────────────────────── */}
            <section aria-label="Trust statistics" style={{ position: 'relative', zIndex: 10, marginTop: '-50px', paddingBottom: '60px' }}>
                <div className="container">
                    <div style={{
                        background: 'rgba(10, 10, 26, 0.65)',
                        backdropFilter: 'blur(24px)',
                        WebkitBackdropFilter: 'blur(24px)',
                        border: '1px solid rgba(212, 175, 55, 0.25)',
                        borderTop: '1px solid rgba(212, 175, 55, 0.5)',
                        borderRadius: '24px',
                        padding: 'clamp(24px, 4vw, 40px)',
                        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(212, 175, 55, 0.05)'
                    }}>
                        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', margin: 0 }}>
                            {stats.map((s, i) => (
                                <div key={i} style={{
                                    textAlign: 'center',
                                    padding: '10px',
                                    position: 'relative',
                                    ...(i !== stats.length - 1 ? { borderRight: '1px solid rgba(255,255,255,0.06)' } : {})
                                }}>
                                    <dt style={{
                                        fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                                        fontWeight: '800',
                                        background: 'linear-gradient(135deg, #fcd34d, #cf9c3f)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        marginBottom: '6px',
                                        letterSpacing: '-0.02em',
                                        textShadow: '0 4px 12px rgba(212,175,55,0.2)'
                                    }}>{s.value}</dt>
                                    <dd style={{
                                        color: '#cbd5e1',
                                        fontSize: 'clamp(0.85rem, 1.5vw, 0.95rem)',
                                        fontWeight: '500',
                                        letterSpacing: '0.05em',
                                        textTransform: 'uppercase',
                                        margin: 0
                                    }}>{s.label}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* ── S2: QUICK CATEGORY BLOCKS ───────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }} aria-labelledby="cat-heading">
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '44px' }}>
                        <h2 id="cat-heading">Explore Property in Ujjain</h2>
                        <div className="accent-line" style={{ margin: '14px auto' }} />
                    </header>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
                        {categories.map((cat, idx) => (
                            <Link key={idx} to={cat.link} className="luxury-card" style={{ textDecoration: 'none', padding: 0 }}>
                                {/* Photo strip if image available */}
                                {cat.img && (
                                    <div style={{ height: '120px', overflow: 'hidden', position: 'relative' }}>
                                        <img
                                            src={cat.img}
                                            alt={cat.label}
                                            loading="lazy"
                                            decoding="async"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                        />
                                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(10,10,26,0.7))' }} />
                                    </div>
                                )}
                                <div className="card-body" style={{ display: 'flex', gap: '14px', alignItems: 'center', padding: '16px 18px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${cat.color}18`, border: `1px solid ${cat.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <cat.Icon size={20} color={cat.color} aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: 'clamp(0.9rem,1.9vw,1.05rem)', marginBottom: '3px' }}>{cat.label}</h3>
                                        <p className="text-muted" style={{ fontSize: '0.78rem', margin: 0 }}>{cat.sub}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── S3: WHY INVEST IN UJJAIN ─────────────────────────── */}
            <section className="section" style={{ background: 'var(--surface)' }
            } aria-labelledby="why-invest-h" >
                <div className="container">
                    <header style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 52px' }}>
                        <h2 id="why-invest-h">Why Invest in Ujjain Real Estate in 2026?</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Six structural factors are driving the strongest property market cycle Ujjain has seen in decades. Buying property in ujjain right now means getting ahead of all six.</p>
                    </header>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '36px' }}>
                        {whyInvest.map((item, idx) => (
                            <article key={idx} className="luxury-card">
                                <div className="card-body">
                                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${item.color}15`, border: `1px solid ${item.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }} aria-hidden="true">
                                        <item.Icon size={22} color={item.color} strokeWidth={1.8} />
                                    </div>
                                    <h3 style={{ fontSize: 'clamp(0.95rem,2vw,1.1rem)', marginBottom: '10px' }}>{item.title}</h3>
                                    <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '0.9rem' }}>{item.body}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="card" style={{ background: 'linear-gradient(135deg,rgba(212,175,55,0.08),rgba(212,175,55,0.02))', border: '1px solid rgba(212,175,55,0.2)', textAlign: 'center' }}>
                        <div className="card-body" style={{ padding: 'clamp(20px,4vw,36px)' }}>
                            <p style={{ fontSize: 'clamp(0.97rem,2.2vw,1.15rem)', color: 'var(--text-main)', lineHeight: '1.8', margin: 0 }}>
                                Ujjain real estate has recorded <strong style={{ color: 'var(--accent)' }}>10.52% revenue growth</strong> year-on-year. With Simhastha 2028 and Metro approaching, <strong style={{ color: 'var(--accent)' }}>property in ujjain</strong> is central India\'s smart money move for 2026–2030.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── S4: TOP LOCALITIES ───────────────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }
            } aria-labelledby="localities-h" >
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2 id="localities-h">Top Localities for Property in Ujjain</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Each area in Ujjain has a distinct investment profile. Find the right locality for buying property in ujjain based on your budget and goal.</p>
                    </header>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                        {areas.map((area) => (
                            <Link key={area.id} to={`/areas/${area.slug}`} className="luxury-card" style={{ textDecoration: 'none', padding: 0 }}>
                                {area.img && (
                                    <div style={{ height: '140px', position: 'relative', overflow: 'hidden' }}>
                                        <img 
                                            src={area.img} 
                                            alt={area.name} 
                                            loading="lazy"
                                            decoding="async"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                        />
                                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,26,1), transparent 80%)' }} />
                                    </div>
                                )}
                                <div className="card-body" style={{ padding: '20px 14px', textAlign: 'center', marginTop: area.img ? '-20px' : '0' }}>
                                    <MapPin size={22} color="var(--accent)" style={{ margin: '0 auto 10px' }} />
                                    <h3 style={{ fontSize: 'clamp(0.9rem,2vw,1.05rem)', marginBottom: '6px' }}>{area.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '0.85rem', margin: '0 0 4px' }}>₹{area.avgRate}/sqft</p>
                                    <p className="text-muted" style={{ fontSize: '0.75rem', margin: 0 }}>{area.type}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '28px' }}>
                        <Link to="/ujjain-property-rates" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            View All Ujjain Property Rates <ArrowRight size={14} style={{ marginLeft: '8px' }} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── S5: ELITE PRICE SNAPSHOT ───────────────────────────── */}
            <section className="section" style={{ background: 'radial-gradient(circle at 50% 0%, #15152a 0%, #080812 100%)', borderTop: '1px solid rgba(212,175,55,0.1)', borderBottom: '1px solid rgba(212,175,55,0.1)' }} aria-labelledby="price-h" >
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '56px' }}>
                        <h2 id="price-h" style={{ color: 'white', fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 3.5vw, 2.5rem)', letterSpacing: '0.05em' }}>
                            Ujjain Property Price Snapshot
                        </h2>
                        <div className="accent-line" style={{ margin: '18px auto 24px' }} />
                        <p style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.85rem', fontWeight: '600' }}>
                            Current market benchmarks  -  2026
                        </p>
                    </header>

                    {/* Top 3 Benchmark Cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
                        {[
                            { label: 'City Average Drop', value: '₹6,886', sub: '/ sqft' },
                            { label: 'Entry Level', value: '₹2,954', sub: '/ sqft (Outer)' },
                            { label: 'Premium Peak', value: '₹23,148', sub: '/ sqft (Prime)' },
                        ].map((p, idx) => (
                            <div key={idx} style={{
                                background: 'linear-gradient(145deg, rgba(20,20,35,0.8), rgba(5,5,15,0.95))',
                                border: '1px solid rgba(212,175,55,0.25)',
                                padding: '32px 24px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)'
                            }}>
                                <div>
                                    <p style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>{p.label}</p>
                                    <p style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: '800', color: 'white', margin: 0, fontFamily: "'Outfit', sans-serif" }}>{p.value}</p>
                                </div>
                                <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {p.sub}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Luxury Horizontal Rates Slider */}
                    <div style={{
                        display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '32px', marginBottom: '20px',
                        scrollbarWidth: 'thin', scrollbarColor: 'rgba(212,175,55,0.3) transparent',
                        WebkitOverflowScrolling: 'touch', snapType: 'x mandatory'
                    }}>
                        {rates.map((r, idx) => (
                            <Link key={idx} to={`/areas/${r.slug}/rates`} className="luxury-card" style={{
                                flex: '0 0 auto', width: '260px', padding: '24px', textDecoration: 'none', scrollSnapAlign: 'start',
                                borderTop: '2px solid rgba(212,175,55,0.5)'
                            }}>
                                <h3 style={{ fontSize: '1.1rem', color: 'white', marginBottom: '12px', fontFamily: "'Cinzel', serif" }}>{r.area}</h3>
                                <p style={{ color: 'var(--accent)', fontWeight: '800', fontSize: '1.25rem', marginBottom: '16px', letterSpacing: '0.05em' }}>{r.priceRange}</p>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(212,175,55,0.1)', color: 'var(--accent)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    <TrendingUp size={14} /> {r.trend}
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <Link to="/ujjain-property-rates" className="btn" style={{
                            padding: '16px 36px',
                            background: 'linear-gradient(135deg, #cf9c3f, #a07628)', color: '#000',
                            fontWeight: '800', borderRadius: '12px', boxShadow: '0 8px 25px rgba(212,175,55,0.25)',
                            border: 'none', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'inline-flex', alignItems: 'center'
                        }}>
                            Request Latest Rates <ArrowRight size={16} style={{ marginLeft: '10px' }} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── S6: FEATURED PROJECTS ────────────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }} aria-labelledby="projects-h" >
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '44px' }}>
                        <h2 id="projects-h">Featured Property Projects in Ujjain</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Notable residential and township developments across ujjain real estate\'s fastest-growing corridors</p>
                    </header>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                        {projects.map((p, idx) => (
                            <Link key={idx} to="/colonisers-in-ujjain" className="luxury-card" style={{ textDecoration: 'none' }}>
                                <div className="card-body" style={{ textAlign: 'center' }}>
                                    <span style={{ fontSize: '2.4rem', display: 'block', marginBottom: '12px' }} aria-hidden="true">🏗</span>
                                    <h3 style={{ fontSize: 'clamp(0.9rem,1.8vw,1.05rem)', marginBottom: '8px' }}>{p.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>{p.location}</p>
                                    <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '8px' }}>{p.type}</p>
                                    <span style={{ background: p.status === 'Ready to Move' ? 'rgba(34,197,94,0.12)' : 'rgba(251,146,60,0.1)', color: p.status === 'Ready to Move' ? '#22c55e' : '#fb923c', padding: '3px 10px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: '700' }}>{p.status}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '28px' }}>
                        <Link to="/colonisers-in-ujjain" className="btn btn-outline mobile-full" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            All Colonisers &amp; Projects <ArrowRight size={14} style={{ marginLeft: '8px' }} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── S7: SELL YOUR PROPERTY ───────────────────────────── */}
            <section className="section" style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)' }} aria-labelledby="sell-h" >
                <div className="container">
                    <div className="grid grid-cols-2" style={{ gap: 'clamp(32px,5vw,60px)', alignItems: 'center' }}>
                        <div>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', padding: '6px 16px', borderRadius: '20px', marginBottom: '20px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                                Sell With Us
                            </div>
                            <h2 id="sell-h" style={{ marginBottom: '16px', fontSize: 'clamp(2rem,3vw,2.5rem)', lineHeight: '1.2' }}>
                                Sell Property in Ujjain Fast &amp; at <span style={{ background: 'linear-gradient(135deg, #fcd34d, #cf9c3f)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Best Market Value</span>
                            </h2>
                            <p className="text-muted" style={{ lineHeight: '1.85', marginBottom: '24px', fontSize: '1rem', maxWidth: '540px' }}>
                                Want to sell your property in Ujjain? Rajendra Kumawat will give you a free, accurate market valuation, list your property with verified buyers, and handle all documentation  -  ensuring you get the best price fast.
                            </p>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', listStyle: 'none', marginBottom: '32px' }}>
                                {['Free market valuation  -  accurate to current rates', 'Listed with 1,000+ verified buyers instantly', 'Average 30–60 day sales timeline', 'Complete documentation and registry support', 'No hidden charges  -  transparent brokerage'].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#e2e8f0', fontSize: '0.95rem', fontWeight: '500' }}>
                                        <CheckCircle size={18} style={{ color: '#4ade80', flexShrink: 0, filter: 'drop-shadow(0 0 8px rgba(74, 222, 128, 0.4))' }} /> {item}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/sell-property-ujjain" className="btn" style={{
                                padding: 'clamp(14px,2.5vw,18px) clamp(24px,4vw,40px)',
                                background: 'linear-gradient(135deg, #cf9c3f, #a07628)', color: '#000',
                                fontWeight: '700', borderRadius: '12px', boxShadow: '0 8px 20px rgba(212,175,55,0.2)',
                                border: 'none', textTransform: 'uppercase', letterSpacing: '0.05em'
                            }}>
                                Sell My Property <ArrowRight size={18} style={{ marginLeft: '10px' }} />
                            </Link>
                        </div>
                        <div className="luxury-card" style={{ zIndex: 1, borderRadius: '24px' }}>
                            <div className="card-body" style={{ padding: 'clamp(28px,3vw,44px)' }}>
                                <LeadForm title="Get Best Deal in This Area" subtitle="Tell us about your property. We\'ll call with a valuation within 2 hours." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── S8: TRUST & LEGAL ─────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }} aria-labelledby="legal-h" >
                <div className="container">
                    <div className="grid grid-cols-2" style={{ gap: 'clamp(40px,5vw,80px)', alignItems: 'center' }}>
                        <div>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', padding: '6px 16px', borderRadius: '20px', marginBottom: '20px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                                Due Diligence
                            </div>
                            <h2 id="legal-h" style={{ marginBottom: '20px', fontSize: 'clamp(1.8rem,3vw,2.2rem)', lineHeight: '1.25' }}>
                                Legal Verification  - <br /> Before You <span style={{ color: 'var(--accent)' }}>Buy Property in Ujjain</span>
                            </h2>
                            <p className="text-muted" style={{ lineHeight: '1.85', marginBottom: '32px', fontSize: '1rem' }}>
                                Property disputes in Ujjain often arise from skipped checks. PropertyUjjain performs full legal due diligence on every property we recommend. Never pay a token without verifying these:
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                                {legalItems.map((l, idx) => (
                                    <div key={idx} style={{
                                        background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
                                        borderRadius: '12px', padding: '16px', display: 'flex', gap: '16px', alignItems: 'flex-start'
                                    }}>
                                        <div style={{ background: 'rgba(212,175,55,0.1)', padding: '10px', borderRadius: '10px' }}>
                                            <Shield size={20} color="var(--accent)" style={{ display: 'block' }} />
                                        </div>
                                        <div>
                                            <strong style={{ display: 'block', fontSize: '0.98rem', color: '#fff', marginBottom: '4px' }}>{l.item}</strong>
                                            <span style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: '1.5', display: 'block' }}>{l.desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div style={{ marginTop: '36px' }}>
                                <Link to="/property-verification-checklist-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.5)', borderRadius: '12px' }}>
                                    View Full Verification Checklist →
                                </Link>
                            </div>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', inset: '-20px', background: 'radial-gradient(circle at center, rgba(212,175,55,0.15) 0%, transparent 70%)', zIndex: 0 }} />
                            <div className="card" style={{
                                position: 'relative', zIndex: 1,
                                background: 'rgba(10,10,24,0.7)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                                border: '1px solid rgba(212,175,55,0.2)', borderTop: '1px solid rgba(212,175,55,0.4)',
                                borderRadius: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5), 0 0 40px rgba(212,175,55,0.05)'
                            }}>
                                <div className="card-body" style={{ padding: 'clamp(40px,4vw,56px)', textAlign: 'center' }}>
                                    <div style={{
                                        width: '80px', height: '80px', margin: '0 auto 24px', borderRadius: '50%',
                                        background: 'linear-gradient(135deg, rgba(212,175,55,0.2), rgba(212,175,55,0.05))',
                                        border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <Shield size={40} color="#fcd34d" style={{ filter: 'drop-shadow(0 0 10px rgba(212,175,55,0.5))' }} />
                                    </div>
                                    <h3 style={{ marginBottom: '16px', fontSize: 'clamp(1.5rem,2vw,1.8rem)', color: 'white' }}>WE VERIFY. YOU INVEST.</h3>
                                    <p style={{ color: '#cbd5e1', lineHeight: '1.8', marginBottom: '36px', fontSize: '1rem' }}>
                                        Every property recommended by PropertyUjjain has clear title, RERA status (if applicable), and legal encumbrance clearance  -  verified by Rajendra Kumawat before we show it to you.
                                    </p>
                                    <a href="tel:+919826644597" className="btn" style={{
                                        width: '100%', justifyContent: 'center', marginBottom: '16px',
                                        background: 'linear-gradient(135deg, #cf9c3f, #a07628)', color: '#000', fontWeight: '700', borderRadius: '12px', border: 'none'
                                    }}>
                                        <Phone size={18} style={{ marginRight: '8px' }} /> Free Legal Guidance
                                    </a>
                                    <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn" style={{
                                        width: '100%', justifyContent: 'center', color: 'white',
                                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '12px'
                                    }}>
                                        <MessageCircle size={18} style={{ marginRight: '8px', color: '#4ade80' }} /> WhatsApp Team
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── S9: FAQs ─────────────────────────────────────────── */}
            <section className="section" style={{ background: 'linear-gradient(135deg,#0a0a1a,#0e0e22)' }} aria-labelledby="faq-h" >
                <div className="container">
                    <header style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 56px' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', padding: '6px 16px', borderRadius: '20px', marginBottom: '20px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                            Answers You Need
                        </div>
                        <h2 id="faq-h" style={{ fontSize: 'clamp(2rem,3vw,2.5rem)', color: 'white' }}>
                            Frequently Asked Questions  -  <span style={{ background: 'linear-gradient(135deg, #fcd34d, #cf9c3f)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Property in Ujjain</span>
                        </h2>
                    </header>
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {faqs.map((faq, idx) => (
                            <details key={idx} style={{
                                background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px',
                                padding: 'clamp(20px,3vw,26px)', transition: 'all 0.3s'
                            }}>
                                <summary style={{
                                    cursor: 'pointer', listStyle: 'none', fontWeight: '600',
                                    fontSize: 'clamp(0.95rem,2vw,1.1rem)', color: 'white',
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none'
                                }}>
                                    {faq.q}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '16px', flexShrink: 0, fontSize: '1.2rem', fontWeight: '400' }}>+</span>
                                </summary>
                                <p style={{ color: '#94a3b8', lineHeight: '1.85', fontSize: '0.95rem', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                    {faq.a}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FINAL CTA ─────────────────────────────────────────── */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(56px,8vw,100px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <h2 style={{ color: 'white', marginBottom: '16px' }}>
                        Ready to Find Your Ideal <span style={{ color: 'var(--accent)' }}>Property in Ujjain?</span>
                    </h2>
                    <p style={{ color: '#94a3b8', maxWidth: '680px', margin: '0 auto 12px', lineHeight: '1.8', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Whether you want to buy property in Ujjain, sell at the best market price, or invest in ujjain real estate  -  call Rajendra Kumawat for personalised, transparent guidance.
                    </p>
                    <p style={{ color: 'rgba(212,175,55,0.7)', maxWidth: '620px', margin: '0 auto 36px', lineHeight: '1.8', fontSize: 'clamp(0.82rem,1.8vw,0.95rem)', fontStyle: 'italic' }}>
                        We are not a national listing portal. PropertyUjjain.com focuses exclusively on Ujjain real estate  -  delivering hyperlocal expertise, verified listings, and better lead matching for buyers and sellers alike.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary mobile-full" style={{ padding: 'clamp(14px,3vw,20px) clamp(28px,5vw,52px)' }}>
                            <Phone size={18} style={{ marginRight: '10px' }} /> Call Now
                        </a>
                        <a href="https://wa.me/919826644597?text=I%20want%20to%20schedule%20a%20site%20visit%20for%20property%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline mobile-full" style={{ padding: 'clamp(14px,3vw,20px) clamp(20px,4vw,36px)', color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.4)' }}>
                            📅 Site Visit
                        </a>
                        <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-outline mobile-full" style={{ padding: 'clamp(14px,3vw,20px) clamp(20px,4vw,36px)', color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
                            <MessageCircle size={18} style={{ marginRight: '10px' }} /> WhatsApp
                        </a>
                        <Link to="/sell-property-ujjain" className="btn btn-outline mobile-full" style={{ padding: 'clamp(14px,3vw,20px) clamp(20px,4vw,36px)', color: 'white', borderColor: 'rgba(255,255,255,0.15)' }}>
                            Sell Property
                        </Link>
                    </div>
                </div>
            </section>


            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading="Market Insights: Ujjain Real Estate 2026"
                        content="Ujjain\'s real estate market is expanding rapidly, driven by the ₹856 crore Mahakal Lok Phase 2, the upcoming Indore-Ujjain Metro, and anticipation of Simhastha 2028. Property values across premium corridors are appreciating at 12-18% annually."
                        keyFacts={[
                            "Market Trend: 10.52% YoY revenue growth in registrations",
                            "Average Property Rate: ₹6,886/sqft (Citywide)",
                            "Top Growth Corridors: Dewas Road and Indore Road",
                            "Investment Profile: High appreciation, strong rental yields"
                        ]}
                    />
                </div>
            </section>

        </>
    );
}




