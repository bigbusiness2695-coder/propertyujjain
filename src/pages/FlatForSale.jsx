import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, CheckCircle, ChevronRight, Star, Building2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { areas } from '../data/areas';

const flatTypes = [
    {
        type: '1 BHK Flat',
        size: '450–650 sq ft',
        priceRange: '₹18L – ₹28L',
        areas: 'Freeganj, Nanakheda',
        desc: 'Ideal for young professionals and small families. Well-connected to Ujjain railway station and main market.',
        features: ['Ready-to-move', 'Ground floor options', 'Near bus stand'],
    },
    {
        type: '2 BHK Flat',
        size: '750–1,050 sq ft',
        priceRange: '₹28L – ₹52L',
        areas: 'Nanakheda, Indore Road',
        desc: 'Most popular segment in Ujjain. Modern 2BHK apartments with parking, lifts and gated security.',
        features: ['Gated society', 'Covered parking', 'RERA approved'],
    },
    {
        type: '3 BHK Flat',
        size: '1,100–1,600 sq ft',
        priceRange: '₹52L – ₹95L',
        areas: 'Dewas Road, Sethi Nagar',
        desc: 'Spacious family apartments with premium fittings. Growing premium corridors with excellent connectivity.',
        features: ['Club house', 'Power backup', 'Semi-furnished options'],
    },
    {
        type: 'Penthouse / Duplex',
        size: '1,800–3,000 sq ft',
        priceRange: '₹1.1Cr – ₹2.2Cr',
        areas: 'Nanakheda, Mahakal Area',
        desc: 'Ultra-luxury penthouses with panoramic city views. Premium fittings, private terrace and dedicated parking.',
        features: ['Private terrace', 'Smart home fittings', 'Concierge service'],
    },
];

const areaRates = [
    { area: 'Nanakheda', rate: '₹3,200–4,500/sqft', trend: '↑ 12%', demand: 'High' },
    { area: 'Freeganj', rate: '₹2,800–3,800/sqft', trend: '↑ 9%', demand: 'High' },
    { area: 'Indore Road', rate: '₹2,500–3,500/sqft', trend: '↑ 15%', demand: 'Very High' },
    { area: 'Dewas Road', rate: '₹2,200–3,200/sqft', trend: '↑ 11%', demand: 'High' },
    { area: 'Mahakal Area', rate: '₹3,500–5,200/sqft', trend: '↑ 18%', demand: 'Very High' },
    { area: 'Sethi Nagar', rate: '₹2,600–3,600/sqft', trend: '↑ 8%', demand: 'Medium' },
];

const faqs = [
    { q: 'What is the average price of a 2BHK flat in Ujjain?', a: 'The pricing structure for a standard 2BHK (Two Bedroom, Hall, Kitchen) apartment in Ujjain is highly heavily stratified based on geographic positioning and builder amenities. For buyers prioritizing absolute value and budget-friendly options, the expanding Dewas Road and Agar Road corridors offer excellent, RERA-approved 2BHK inventory ranging comfortably between ₹28 Lakh and ₹38 Lakh. However, if your preference leans heavily towards premium lifestyle living within established, high-demand zones like Nanakheda, Vasant Vihar, or the rapidly appreciating Indore Road (NH-52) belt, expect valuations to scale significantly. In these elite micro-markets, modern apartments equipped with secured stilt parking, automated lifts, and robust 24/7 power backup generally command pricing between ₹42 Lakh and ₹55 Lakh. Ultimately, your specific localized requirements - whether it\'s immediate highway access or proximity to top-tier educational institutions - will strictly dictate your final property acquisition cost.' },
    { q: 'Are there RERA-approved flats in Ujjain?', a: 'Yes, absolutely. The real estate market in Ujjain is rigorously governed by the Madhya Pradesh Real Estate Regulatory Authority (MP-RERA), establishing an ironclad legal framework designed to protect homebuyers. It is a strict legislative mandate that any multi-story residential apartment project, builder-floor development, or gated community must secure a formalized MP-RERA registration number before the builder is legally permitted to launch marketing campaigns or accept any booking payments. PropertyUjjain issues a massive, uncompromising advisory to all property seekers: absolutely refuse to invest a single rupee into an unregistered apartment project. Purchasing a flat strictly within the RERA framework guarantees institutional accountability regarding project delivery timelines, legally enforces promised construction quality standards, ensures the implementation of critical amenities like fire-safety systems, and completely insulates your investment capital from developer fraud or structural abandonment.' },
    { q: 'Which area is best for buying a flat in Ujjain?', a: 'Selecting the optimal locality for your apartment purchase in Ujjain depends entirely on your primary objective: end-use convenience, aggressive capital appreciation, or localized spiritual proximity. The Nanakheda corridor remains the undisputed, premium choice for established families and corporate professionals due to its outstanding civic infrastructure, proximity to elite schools, and immediate access to major retail malls. Conversely, the Indore Road (NH-52) belt is currently experiencing explosive, unparalleled growth, making it the supreme choice for aggressive investors capitalizing on the finalized Indore-Ujjain Metro rail expansion and massive 8-lane highway upgrades. For spiritual investors seeking high-yield rental potential, acquiring apartments directly within the Mahakal Lok connectivity zone offers unmatched structural demand. Meanwhile, the mature Freeganj business district continues to offer ultra-prime, centrally located inventory for those demanding immediate access to the city\'s economic epicenter.' },
    { q: 'Can I get a home loan for a flat in Ujjain?', a: 'Yes, securing institutional home finance for apartment acquisitions in Ujjain is an exceptionally streamlined and highly competitive process. Because the vast majority of new multi-story residential projects are technically vetted and formally registered under MP-RERA, top-tier banking institutions - including the State Bank of India (SBI), HDFC Bank, ICICI, and Axis Bank - readily issues aggressive home loans. For salaried professionals and established business owners exhibiting a strong CIBIL credit score, these banks will comfortably sanction an aggressive Loan-to-Value (LTV) ratio, often financing up to 80% to 90% of the flat\'s total registered agreement value. Furthermore, relying on a formal bank loan provides a massive, invisible technical advantage: before dispersing massive funds, the bank\'s internal legal division will ruthlessly execute an independent, highly intricate verification of the builder\'s master title and municipal construction approvals, legally double-checking your massive housing investment.' },
    { q: 'How do I legally verify a flat sale in Ujjain?', a: 'Verifying the legal integrity of an apartment transaction in Ujjain requires executing a meticulous, multi-stage forensic audit of the builder\'s documentation. Your absolute first step is extracting the official MP-RERA registration certificate to instantly confirm the project\'s legal operational status. Next, you must demand a rigorous 30-year Master Title Search Report from an independent legal advocate to confirm the underlying land is free of legacy legal disputes. Crucially, explicitly request the official \'Building Plan Approval\' drafted and stamped by the Ujjain Municipal Corporation (UMC) or the Town and Country Planning (TNCP) department; this mathematically proves the apartment block is not an illegal construction facing future demolition. Finally, ensure the land possesses a valid Diversion Certificate (Parivartan Patra) converting it from agricultural use, and demand an updated Encumbrance Certificate (EC) confirming no massive corporate loans are suffocating the project title.' },
    { q: 'What are the typical maintenance charges for flats in Ujjain?', a: 'The monthly maintenance financial structure for residential apartments in Ujjain is directly proportional to the scale and quality of your building\'s localized amenities. In standard, standalone buildings offering fundamental essentials - such as basic staircase lighting, a functioning lift, and localized municipal water pumping - residents typically contribute a highly affordable ₹1,000 to ₹1,500 per month to the resident welfare association. However, the financial dynamics shift within premium, RERA-approved gated societies located in sectors like Nanakheda or Indore Road. These high-end complexes - which feature 24/7 uniformed security personnel, comprehensive CCTV surveillance grids, massive diesel generator power backups, dedicated landscape gardening, and mechanized lift maintenance contracts - generally assess monthly maintenance fees ranging from ₹2,000 to ₹3,500. It is absolutely critical to explicitly clarify these permanent recurring costs with the builder before finalizing your formal Sale Agreement to avoid crushing future financial liabilities.' },
    { q: 'Is it safe to buy under-construction flats in Ujjain?', a: 'Purchasing an under-construction apartment in Ujjain represents a brilliant, highly calculated financial strategy, provided you strictly embed your investment within the ironclad protections of the MP-RERA legislative framework. Acquiring property during its foundational or mid-construction phase systematically unlocks a massive 15% to 25% price discount compared to purchasing fully completed, ready-to-move-in inventory in the exact same locality. Furthermore, it grants you the strategic flexibility to select premium floor views, specifically allocate coveted corner parking slots, and request localized internal wall modifications before the concrete heavily sets. To systematically eliminate construction risk, you must only invest capital with elite, highly reputed Ujjain builders possessing an established, verifiable decade-long track record of executing flawless project deliveries. Strictly verified RERA projects guarantee your capital is escrowed safely, legally compelling the builder to honor all mandated structural deadlines or face severe governmental financial penalties.' },
    { q: 'What is the rental yield for flats in Ujjain?', a: 'The rental yield matrix for residential apartments in Ujjain is experiencing a pronounced upward trajectory, aggressively fueled by the city\'s rapidly expanding corporate sector and massive structural infrastructure upgrades. Historically, residential yields hovered around a stagnant 2% to 3%. Today, driven by surging localized demand, a strategically positioned flat can consistently generate annualized rental returns of 3% to 4.5%. Pragmatically, if you deploy capital to acquire a modern, well-maintained 2BHK apartment in highly liquid corridors like Nanakheda or Freeganj for approximately ₹35 Lakh, you can confidently command a stable monthly rental income ranging between ₹12,000 to ₹16,000. This highly lucrative yield is significantly amplified if the apartment is positioned near major educational hubs or hospitals, and can be aggressively optimized by configuring the flat into a fully furnished, corporate-ready \'plug-and-play\' unit, easily pushing monthly rental demands beyond the ₹20,000 threshold.' },
    { q: 'Do flats in Ujjain face water scarcity issues?', a: 'Water infrastructure security is arguably the most critical operational variable to investigate before finalizing any apartment purchase in Ujjain. While the city benefits heavily from municipal pipelines drawing directly from the Narmada-Kshipra linkage project, massive multi-story complexes demand localized, bulletproof water redundancy to survive peak summer temperatures. Elite developers in Ujjain proactively engineer intense structural solutions: they systematically install highly complex dual-plumbing grids bridging municipal supply lines directly into massive, high-capacity underground sumps, while supplementing base supply heavily with officially sanctioned, deep-borewell groundwater extraction points. Before signing any binding financial agreement, legally demand the builder to physically prove the total mathematical capacity of both the underground and overhead water storage tanks. A structurally sound residential complex must mathematically guarantee a minimum of 48 to 72 hours of uninterrupted water autonomy for all residents during an extreme municipal grid failure.' },
    { q: 'Is parking included when buying a flat in Ujjain?', a: 'The allocation and pricing of vehicle parking within Ujjain\'s apartment complexes operates under a highly specific, legally binding framework that demands absolute absolute clarity during negotiations. In premium, newly-launched RERA-approved township projects, a single designated covered car parking slot - typically situated on the ground floor stilt or within a structural basement - is frequently bundled directly into the apartment\'s overarching base price. Conversely, in highly condensed, space-restricted urban zones like Freeganj or Tower Chowk, builders routinely unbundle parking space, deliberately aggressively selling designated covered slots as premium add-ons, often demanding an additional ₹1.5 Lakh to ₹3 Lakh. To permanently insulate yourself from future, highly toxic disputes with neighbor associations, it is an absolute legal imperative that your specific parking bay mathematically identified by its exact slot number is explicitly hardcoded into your official Builder-Buyer Agreement and final sub-registrar Sale Deed.' }
];

export default function FlatForSale() {
    return (
        <>
            <SEOHead
                title="Flats for Sale in Ujjain  -  1BHK, 2BHK & 3BHK Apartments 2026"
                description="Buy RERA-approved 1BHK, 2BHK and 3BHK flats in Ujjain starting ₹18L. Best apartments in Nanakheda, Indore Road, Dewas Road & Freeganj. Verified by Rajendra Kumawat +91 98266 44597."
                canonicalUrl="/flat-for-sale-ujjain"
                keywords="flat for sale in ujjain, apartment for sale ujjain, 2bhk flat ujjain, 3bhk flat ujjain, rera apartment ujjain, 1bhk flat ujjain, flats in nanakheda ujjain, flat price ujjain 2026"
                breadcrumbs={[
                    { name: 'Home', url: '/' },
                    { name: 'Property for Sale', url: '/property-for-sale-ujjain' },
                    { name: 'Flats', url: '/flat-for-sale-ujjain' },
                ]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <nav aria-label="Breadcrumb" style={{ marginBottom: '16px', fontSize: '0.82rem', color: '#64748b' }}>
                        <Link to="/" style={{ color: '#64748b', textDecoration: 'none' }}>Home</Link>
                        <ChevronRight size={12} style={{ margin: '0 4px', display: 'inline' }} />
                        <Link to="/property-for-sale-ujjain" style={{ color: '#64748b', textDecoration: 'none' }}>Property for Sale</Link>
                        <ChevronRight size={12} style={{ margin: '0 4px', display: 'inline' }} />
                        <span style={{ color: 'var(--accent)' }}>Flats</span>
                    </nav>
                    <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
                        1BHK · 2BHK · 3BHK · PENTHOUSE  -  RERA VERIFIED
                    </p>
                    <h1 style={{ color: 'white', marginBottom: '16px' }}>
                        Flats for Sale in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '16px auto 24px' }} />

                    <p style={{ color: '#94a3b8', maxWidth: '680px', margin: '0 auto 16px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Find RERA-compliant 1BHK, 2BHK and 3BHK flats in Ujjain\'s top residential buildings. Prices starting from <strong style={{ color: 'white' }}>₹18 lakh</strong>. All apartments verified for clear title and legal compliance by Rajendra Kumawat  -  15+ years in Ujjain real estate.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '28px' }}>
                        <a href="tel:+919826644597" className="btn btn-primary">
                            <Phone size={17} style={{ marginRight: '8px' }} /> Call: +91 98266 44597
                        </a>
                        <a href="https://wa.me/919826644597?text=I%20am%20looking%20for%20a%20flat%20for%20sale%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            💬 WhatsApp Query
                        </a>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ background: 'rgba(212,175,55,0.05)', borderBottom: '1px solid var(--border)', padding: '20px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: '12px', textAlign: 'center' }}>
                        {[
                            { val: '₹18L', label: 'Starting Price' },
                            { val: '2BHK', label: 'Most Popular' },
                            { val: '↑14%', label: 'YoY Appreciation' },
                            { val: '80+', label: 'Projects Verified' },
                        ].map(s => (
                            <div key={s.label} style={{ padding: '12px' }}>
                                <div style={{ fontSize: 'clamp(1.2rem,2.5vw,1.6rem)', fontWeight: '800', color: 'var(--accent)', marginBottom: '4px' }}>{s.val}</div>
                                <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Flat Types */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Flat Types Available in Ujjain</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '560px', margin: '0 auto 40px' }}>
                        From budget 1BHK to ultra-luxury penthouses  -  Ujjain\'s apartment market suits every lifestyle and budget.
                    </p>
                    <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                        {flatTypes.map((ft, i) => (
                            <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                <div className="card-body">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                                        <h3 style={{ fontSize: 'clamp(1rem,2vw,1.15rem)', margin: 0 }}>{ft.type}</h3>
                                        <span style={{ background: 'rgba(212,175,55,0.12)', color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', whiteSpace: 'nowrap' }}>{ft.priceRange}</span>
                                    </div>
                                    <p style={{ color: '#64748b', fontSize: '0.82rem', marginBottom: '8px' }}>📐 {ft.size} · 📍 {ft.areas}</p>
                                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.7', marginBottom: '12px' }}>{ft.desc}</p>
                                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                        {ft.features.map(f => (
                                            <span key={f} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#22c55e' }}>
                                                <CheckCircle size={11} /> {f}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Area-wise Rates */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Flat Prices by Area in Ujjain (2026)</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '560px', margin: '0 auto 36px', fontSize: '0.92rem' }}>
                        Below are average per sq ft rates for apartments across major residential zones in Ujjain.
                    </p>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.1)' }}>
                                    {['Area', 'Price per Sq ft', 'YoY Trend', 'Buyer Demand'].map(h => (
                                        <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.82rem', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {areaRates.map((r, i) => (
                                    <tr key={r.area} style={{ borderBottom: '1px solid var(--border)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                                        <td style={{ padding: '11px 16px', fontWeight: '600' }}>
                                            <Link to={`/areas/${r.area.toLowerCase().replace(' ', '-')}`} style={{ color: 'white', textDecoration: 'none' }}>{r.area}</Link>
                                        </td>
                                        <td style={{ padding: '11px 16px', color: 'var(--accent)', fontWeight: '600' }}>{r.rate}</td>
                                        <td style={{ padding: '11px 16px', color: '#22c55e', fontWeight: '700' }}>{r.trend}</td>
                                        <td style={{ padding: '11px 16px', color: '#94a3b8' }}>{r.demand}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.8rem', marginTop: '12px' }}>
                        * Rates are indicative averages for 2026. Actual prices may vary by project and floor.
                    </p>
                </div>
            </section>

            {/* What to Look For */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px,1fr) minmax(240px,1fr)', gap: '40px', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ marginBottom: '16px' }}>What to Check Before Buying a Flat in Ujjain</h2>
                            <div className="accent-line" style={{ marginBottom: '24px' }} />
                            <p style={{ color: '#94a3b8', lineHeight: '1.85', marginBottom: '20px' }}>
                                Buying a flat in Ujjain requires verifying multiple legal and technical aspects. Our experts guide you step-by-step through the process to ensure a fully secure transaction.
                            </p>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none' }}>
                                {[
                                    'RERA registration of the project',
                                    'Clear title deed and ownership chain',
                                    'Approval from Ujjain Municipal Corporation (UMC)',
                                    'Building plan sanction and no encumbrance',
                                    'Possession certificate and OC (Occupancy Certificate)',
                                    'Society formation and maintenance charges',
                                    'Water, electricity and drainage connections',
                                ].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#cbd5e1', fontSize: '0.92rem' }}>
                                        <CheckCircle size={14} color="#22c55e" style={{ flexShrink: 0 }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {[
                                { step: '1', title: 'Share Your Budget & Requirement', text: 'Tell Rajendra Kumawat your BHK preference, budget, and preferred area.' },
                                { step: '2', title: 'Get 3 Verified Shortlists', text: 'Receive a curated list of RERA-verified flats matching your criteria within 24 hours.' },
                                { step: '3', title: 'Site Visit & Legal Check', text: 'Visit selected properties. We verify all title documents, approvals, and dues.' },
                                { step: '4', title: 'Secure Registration', text: 'Complete registration, loan assistance, and possession  -  with full documentation support.' },
                            ].map((s, i) => (
                                <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                    <div className="card-body" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '16px' }}>
                                        <span style={{ background: 'var(--accent)', color: '#0a0a1a', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.85rem', flexShrink: 0 }}>{s.step}</span>
                                        <div>
                                            <h4 style={{ marginBottom: '4px', fontSize: '0.95rem' }}>{s.title}</h4>
                                            <p style={{ color: '#94a3b8', fontSize: '0.87rem', lineHeight: '1.65', margin: 0 }}>{s.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Find by Area */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Search Flats by Area in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div className="grid grid-cols-4">
                        {areas.slice(0, 8).map(area => (
                            <Link key={area.id} to={`/areas/${area.slug}`} className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
                                <div className="card-body" style={{ padding: '20px 16px' }}>
                                    <MapPin size={22} color="var(--accent)" style={{ margin: '0 auto 10px' }} />
                                    <h3 style={{ fontSize: '0.97rem', marginBottom: '6px' }}>{area.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', margin: 0 }}>₹{area.avgRate}/sqft</p>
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
                        heading="Market Insights: Apartment & Flat Investments (2026)"
                        content="The Ujjain apartment sector is experiencing a massive influx of young professionals and nuclear families demanding highly secure, maintenance-free, premium living environments, pushing 2BHK and 3BHK inventory prices up by 15% YoY."
                        keyFacts={[
                            "Rental Yield Stability: A standard 2BHK in Nanakheda generates ₹14,000–₹18,000 monthly.",
                            "Security Premium: Gated societies with 24/7 security command a 20% price premium.",
                            "RERA Necessity: Over 85% of institutional finance is strictly routed to MP-RERA approved buildings.",
                            "Metro Corridor: Flats along the proposed Indore-Ujjain Metro alignment are the fastest appreciating."
                        ]}
                    />
                </div>
            </section>
            {/* FAQs */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '860px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Frequently Asked Questions  -  Flats in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {faqs.map((faq, i) => (
                            <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                <div className="card-body" style={{ padding: 'clamp(14px,2vw,22px)' }}>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '10px', color: 'white' }}>{faq.q}</h3>
                                    <p style={{ color: '#94a3b8', lineHeight: '1.75', margin: 0, fontSize: '0.92rem' }}>{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div >
            </section >

            {/* CTA */}
            < section className="section" style={{ background: 'var(--surface)', textAlign: 'center' }
            }>
                <div className="container" style={{ maxWidth: '620px' }}>
                    <Building2 size={44} color="var(--accent)" style={{ margin: '0 auto 16px' }} />
                    <h2 style={{ marginBottom: '14px' }}>Ready to Buy a Flat in Ujjain?</h2>
                    <div className="accent-line" style={{ margin: '0 auto 20px' }} />
                    <p style={{ color: '#94a3b8', lineHeight: '1.8', marginBottom: '28px' }}>
                        Contact Rajendra Kumawat  -  Ujjain\'s most trusted real estate advisor  -  for personalised flat options, legal verification, and end-to-end purchase support.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary">
                            <Phone size={16} style={{ marginRight: '8px' }} /> Call Now
                        </a>
                        <a href="https://wa.me/919826644597?text=I%20looking%20for%20flat%20for%20sale%20in%20Ujjain" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            💬 WhatsApp Us
                        </a>
                    </div>
                </div>
            </section >
        </>
    );
}




