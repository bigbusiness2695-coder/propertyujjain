import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, TrendingUp, CheckCircle, ArrowRight, Building2, Landmark, Star, Globe, Phone, MessageCircle } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';
import { coloniesData, premiumColonies, corridorColonies, tirupatiColonies } from '../data/coloniesData';

const trendColor = { 'up': '#22c55e', 'flat': '#94a3b8', 'down': '#ef4444' };

const sections = [
    { key: 'premium', label: 'Premium Established Colonies', Icon: Star, color: '#f59e0b', data: premiumColonies, catLink: '/premium-colonies-in-ujjain', desc: 'Proven, stable localities  -  established infrastructure, top livability, consistent appreciation.' },
    { key: 'corridor', label: 'Growing Corridor Colonies', Icon: TrendingUp, color: '#22c55e', data: corridorColonies, catLink: '/growing-colonies-in-ujjain', desc: 'Road expansion, Simhastha infrastructure, Metro effect  -  the best investment growth zones.' },
    { key: 'tirupati', label: 'Tirupati Township Colonies', Icon: Building2, color: '#3b82f6', data: tirupatiColonies, catLink: '/tirupati-colonies-in-ujjain', desc: 'RERA-registered gated townships by Tirupati Builders  -  planned communities with full amenities.' },
];

const faqs = [
    { q: 'Which are the most premium colonies in Ujjain?', a: 'The most sought-after colonies in Ujjain are Sethi Nagar, Nanakheda, Vasant Vihar, Freeganj, and Rishi Nagar. These established neighborhoods have wide internal roads, good drainage, and easy access to schools and hospitals. Available land here is scarce, so most transactions happen in the resale market. Plot prices in these areas range from ₹5,000 to over ₹9,000 per sq ft.' },
    { q: 'Are there gated townships in Ujjain?', a: 'Yes. Developers like Tirupati Builders and YDA Real Estate are building RERA-registered gated townships including Tirupati Silicon City, Crystal Premium, and Vista Park  -  mostly along Dewas Road and Indore Road. These offer 24/7 security, landscaped parks, concrete internal roads, and resident clubhouses. Maintenance standards are generally better than older open colonies.' },
    { q: 'Which colony is best for investment before Simhastha 2028?', a: 'For investment ahead of Simhastha 2028, RERA-approved colonies along the Indore Road (NH-52) corridor are strong options due to the upcoming Indore-Ujjain Metro alignment. Agar Road and the Nagziri belt offer lower entry prices with steady infrastructure development. Colonies within 3 km of the Shipra ghats and Mahakal Lok also see strong rental demand from religious tourism.' },
    { q: 'What is the average plot size in Ujjain colonies?', a: 'Plot sizes vary by zone. Affordable and EWS sectors typically offer 600–800 sq ft plots. The most common residential plots  -  suited for a 3–4 BHK duplex with parking  -  are 1,000 to 1,500 sq ft. In newer gated townships, villa-sized plots of 2,400 to 3,500 sq ft are also available for buyers wanting private lawns and larger homes.' },
    { q: 'What does TNCP approved colony mean?', a: 'TNCP stands for the Directorate of Town and Country Planning, Madhya Pradesh. A TNCP-approved colony means the builder\'s layout  -  including road widths, park zones, plot dimensions, and electrical sub-station areas  -  has been reviewed and approved by state planning authorities. This approval is essential: plots in unapproved colonies are ineligible for bank loans, cannot get legal water or electricity connections, and risk demolition.' },
    { q: 'Can I get a bank loan for plots in Ujjain colonies?', a: 'Yes. Banks including SBI, HDFC, and ICICI offer plot loans in Ujjain. To qualify, the colony must have TNCP layout approval, a valid Diversion Certificate (converting agricultural land to residential use), and MP-RERA registration. Projects like Tirupati Silicon City and Vasant Vihar typically meet these requirements, and banks generally finance 70–80% of the registered property value.' },
    { q: 'Are Ujjain colonies safe for families?', a: 'Ujjain is generally a safe city for families. Established neighborhoods like Sethi Nagar, Nanakheda, and Rishi Nagar have active Resident Welfare Associations that help maintain community standards. Newer gated townships along Dewas Road and Indore Road offer added security features  -  boom barriers, CCTV, and 24/7 guards  -  making them a popular choice for families who prioritize controlled access.' },
    { q: 'Which colonies are closest to Mahakaleshwar Temple?', a: 'Jaisinghpura, Begam Bagh, and the heritage zones adjoining Mahakal Lok are within walking distance of the temple. However, these areas are densely built with narrow roads and limited parking. Buyers who want temple proximity with better infrastructure typically choose Rishi Nagar, Vasant Vihar, or Nanakheda  -  all roughly 3–4 km from the main temple complex.' },
    { q: 'How much are monthly maintenance charges in Ujjain townships?', a: 'The financial mechanics governing monthly society maintenance drastically diverge based on the exact structural classification of your chosen colony. If you acquire property within Ujjain\'s older, traditional "open" colonies like Freeganj or Sethi Nagar, you effectively pay absolutely zero formalized monthly maintenance fees. In these historic sectors, all foundational civic upkeep - including road repairs, massive street lighting, and underground drainage management - is exclusively executed and funded directly by the Ujjain Municipal Corporation utilizing standard property taxes. Conversely, the rapidly expanding universe of premium, enclosed gated townships operates on a strict, privatized economic model. Residents within these elite enclaves are legally bound to pay a mandatory monthly fee, typically oscillating between ₹1,000 to ₹3,000 depending on plot size. This capital directly funds the deployment of 24/7 private security grids, the aggressive landscaping of internal luxury parks, clubhouse maintenance, and dedicated daily garbage collection.' },
    { q: 'Should I buy a ready house or a plot in these colonies?', a: 'The strategic binary choice between acquiring a fully constructed, ready-to-move-in bungalow versus securing a vacant parcel of raw land depends absolutely on your immediate capital requirements versus your long-term wealth generation goals. If your priority is instant residential deployment, executing a transaction for a finalized, RERA-compliant house in an established new township systematically eliminates the exhausting, multi-year complexities of securing construction labor, navigating chaotic raw material supply chains, and battling municipal approval bureaucracy. However, if your fundamental objective is maximizing profound, aggressive capital appreciation over a strategic 5-to-10-year holding period, investing in a vacant plot - specifically within the rapidly expanding Dewas Road or Indore Road corridors - is structurally superior. Raw land consistently historically outperforms constructed assets in Ujjain, offering absolute architectural autonomy and massive, unencumbered valuation multiples driven by the city\'s impending Simhastha 2028 infrastructure explosion.' }
];

export default function ColoniesHub() {
    return (
        <>
            <SEOHead
                title="Colonies in Ujjain  -  All Residential Colonies, Townships & Localities (2026)"
                description="Complete guide to all colonies in Ujjain  -  premium established areas, growing corridors, and Tirupati township projects. Verified 2026 rates, RERA status, and investment analysis."
                canonicalUrl="/colonies-in-ujjain"
                keywords="colonies in ujjain, residential colonies ujjain, ujjain colony list, tirupati colonies ujjain, new townships ujjain 2026"
            />
            <SchemaMarkup type="BreadcrumbList" data={{ breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Colonies in Ujjain', url: '/colonies-in-ujjain' }] }} />
            <SchemaMarkup type="LocalBusiness" />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(160deg,rgba(5,5,16,0.88) 0%,rgba(10,10,26,0.75) 100%),url("/images/hero-ujjain.webp") center/cover no-repeat', padding: 'clamp(56px,8vw,110px) 0 clamp(44px,6vw,80px)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,1fr) minmax(280px,380px)', gap: 'clamp(32px,5vw,64px)', alignItems: 'start' }}>
                        <div>
                            <nav aria-label="Breadcrumb" style={{ marginBottom: '16px' }}>
                                <ol style={{ display: 'flex', gap: '6px', listStyle: 'none', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    <li><Link to="/" style={{ color: 'var(--accent)' }}>Home</Link></li>
                                    <li>/</li>
                                    <li style={{ color: 'white' }}>Colonies in Ujjain</li>
                                </ol>
                            </nav>
                            <p style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>ALL TIERS · ALL BUDGETS · 2026 DATA</p>
                            <h1 style={{ color: 'white', marginBottom: '16px' }}>
                                Colonies in <span style={{ color: 'var(--accent)' }}>Ujjain</span>  -  Premium, Corridor &amp; Township
                            </h1>
                            
                            <p style={{ color: '#94a3b8', fontSize: 'clamp(0.95rem,2.2vw,1.1rem)', lineHeight: '1.85', margin: '20px 0 14px', maxWidth: '600px' }}>
                                Ujjain has 28+ residential colonies and townships spanning three investment tiers  -  from premium established localities like Nanakheda and Sethi Nagar, to fast-appreciating growth corridors on Dewas Road and Indore Road, to RERA-registered Tirupati gated townships. Find the right colony for your goal.
                            </p>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
                                {sections.map(s => (
                                    <Link key={s.key} to={s.catLink} style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '8px 16px', borderRadius: '20px', background: `${s.color}15`, border: `1px solid ${s.color}30`, color: s.color, fontSize: '0.8rem', fontWeight: '600', textDecoration: 'none' }}>
                                        <s.Icon size={13} /> {s.label.split(' ').slice(0, 2).join(' ')}
                                    </Link>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <a href="tel:+919826644597" className="btn btn-primary"><Phone size={15} style={{ marginRight: '7px' }} /> Call Expert</a>
                                <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.4)' }}><MessageCircle size={15} style={{ marginRight: '7px' }} /> WhatsApp</a>
                            </div>
                        </div>
                        <div className="card" style={{ backdropFilter: 'blur(20px)', background: 'rgba(10,10,26,0.92)', border: '1px solid var(--border)' }}>
                            <div className="card-body" style={{ padding: 'clamp(20px,3vw,32px)' }}>
                                <LeadForm title="Find Best Colony in Ujjain" subtitle="Tell us your budget and preference  -  we\'ll match the right colony." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ background: 'linear-gradient(135deg,#1a1a2e,#2d2d44)', padding: 'clamp(24px,4vw,40px) 0', borderBottom: '1px solid rgba(212,175,55,0.15)' }}>
                <div className="container">
                    <dl className="grid grid-cols-4" style={{ textAlign: 'center' }}>
                        {[
                            { v: '28+', l: 'Colonies Listed' },
                            { v: '3', l: 'Investment Tiers' },
                            { v: '11', l: 'Tirupati Projects' },
                            { v: '2026', l: 'Data Updated' },
                        ].map((s, i) => (
                            <div key={i}>
                                <dt style={{ fontSize: 'clamp(1.4rem,3.5vw,2.2rem)', fontWeight: '800', background: 'linear-gradient(135deg,#c9a961,#e5d4a6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: "'Playfair Display',serif" }}>{s.v}</dt>
                                <dd style={{ color: '#94a3b8', fontSize: '0.83rem', marginTop: '2px' }}>{s.l}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* 3 Sections */}
            {sections.map((sec) => (
                <section key={sec.key} className="section" style={{ background: sec.key === 'corridor' ? 'var(--surface)' : 'var(--background)' }}>
                    <div className="container">
                        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px', marginBottom: '32px' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                    <div style={{ width: '36px', height: '36px', borderRadius: '9px', background: `${sec.color}15`, border: `1px solid ${sec.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <sec.Icon size={18} color={sec.color} />
                                    </div>
                                    <h2 style={{ margin: 0, fontSize: 'clamp(1.1rem,2.5vw,1.5rem)' }}>{sec.label}</h2>
                                </div>
                                <p className="text-muted" style={{ fontSize: '0.9rem', margin: 0, maxWidth: '600px' }}>{sec.desc}</p>
                            </div>
                            <Link to={sec.catLink} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: sec.color, fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none', flexShrink: 0 }}>
                                View All <ArrowRight size={14} />
                            </Link>
                        </header>
                        <div className="grid grid-cols-3" style={{ gap: '16px' }}>
                            {sec.data.map((col) => (
                                <Link key={col.id} to={`/colonies/${col.slug}`} className="card" style={{ textDecoration: 'none', borderLeft: `3px solid ${sec.color}` }}>
                                    <div className="card-body">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', gap: '8px' }}>
                                            <h3 style={{ fontSize: '0.97rem', margin: 0 }}>{col.name}</h3>
                                            <span style={{ fontSize: '0.7rem', fontWeight: '700', padding: '2px 8px', borderRadius: '12px', background: `${trendColor[col.trendDir]}15`, color: trendColor[col.trendDir], border: `1px solid ${trendColor[col.trendDir]}25`, flexShrink: 0 }}>{col.trend}</span>
                                        </div>
                                        <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', marginBottom: '6px' }}>{col.avgRate}</p>
                                        {col.rera && <p style={{ color: '#22c55e', fontSize: '0.73rem', fontWeight: '600', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle size={11} /> {col.rera}</p>}
                                        <p className="text-muted" style={{ fontSize: '0.8rem', lineHeight: '1.6', margin: '0 0 10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{col.description}</p>
                                        <span style={{ color: sec.color, fontSize: '0.78rem', fontWeight: '600' }}>View Colony →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            {/* Internal nav */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Explore by Category</h2>
                    <div className="accent-line" style={{ margin: '0 auto 32px' }} />
                    <div className="grid grid-cols-4" style={{ gap: '14px' }}>
                        {[
                            { label: 'Premium Colonies', link: '/premium-colonies-in-ujjain', Icon: Star, color: '#f59e0b', desc: '10 established localities' },
                            { label: 'Growing Corridors', link: '/growing-colonies-in-ujjain', Icon: TrendingUp, color: '#22c55e', desc: '8 investment corridors' },
                            { label: 'Tirupati Colonies', link: '/tirupati-colonies-in-ujjain', Icon: Building2, color: '#3b82f6', desc: '10 RERA-registered townships' },
                            { label: 'New Townships', link: '/new-township-colonies-in-ujjain', Icon: Globe, color: '#a78bfa', desc: 'Latest 2025–26 launches' },
                        ].map((item, i) => (
                            <Link key={i} to={item.link} className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
                                <div className="card-body" style={{ padding: '20px 12px' }}>
                                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${item.color}15`, border: `1px solid ${item.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                                        <item.Icon size={20} color={item.color} />
                                    </div>
                                    <h3 style={{ fontSize: '0.9rem', marginBottom: '4px' }}>{item.label}</h3>
                                    <p className="text-muted" style={{ fontSize: '0.75rem', margin: 0 }}>{item.desc}</p>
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
                                heading="Market Insights: Guide to Ujjain Residential Localities"
                                content="Ujjain\'s residential landscape is segmented into established core colonies (Sethi Nagar, Nanakheda) and rapidly expanding peripheral townships (Dewas Road, Indore Road). Verified TNCP and RERA-approved localities offer the safest capital appreciation."
                                keyFacts={[
                                    "Premium Tier: ₹5,000–9,000/sqft (Freeganj, Nanakheda)",
                                    "Growth Tier: ₹2,200–4,500/sqft (Indore Rd, Dewas Rd)",
                                    "Township Tier: Gated RERA communities by Tirupati Group",
                                    "Legal Standard: TNCP Approval mandatory for bank loans"
                                ]}
                            />
                </div>
            </section>
            {/* FAQs */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Residential Colonies in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {faqs.map((faq, idx) => (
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

            {/* Links */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {[
                            { label: 'Plot for Sale in Ujjain', link: '/plot-for-sale-ujjain' },
                            { label: 'Property Rates', link: '/ujjain-property-rates' },
                            { label: 'Sell Your Property', link: '/sell-property-ujjain' },
                            { label: 'Colonisers Hub', link: '/colonisers-in-ujjain' },
                            { label: 'Investment Guide', link: '/is-ujjain-good-for-property-investment' },
                        ].map((l, i) => (
                            <Link key={i} to={l.link} className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.3)', fontSize: '0.82rem', padding: '10px 18px' }}>{l.label} →</Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}




