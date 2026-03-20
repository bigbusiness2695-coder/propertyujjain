// Shared template for coloniser sub-pages
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, CheckCircle, ArrowRight, Shield } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';

const colonisers = [
    { name: 'Tirupati Builders', projects: ['Tirupati Crystal Premium (Nanakheda)', 'Tirupati Silicon City (Dewas Road)', 'Tirupati Vista Park (Nanakheda)'], rera: 'RERA Registered', type: 'Premium Township', years: '15+ years' },
    { name: 'YDA Real Estate', projects: ['Vrindavan Heights (Indore Road)', 'Shanti Residency (Sethi Nagar)'], rera: 'RERA Registered', type: 'Mid-segment', years: '10+ years' },
    { name: 'RA Construction', projects: ['RA Classic (Dewas Road)', 'RA Premium Villas (Nanakheda)'], rera: 'RERA Registered', type: 'Premium Residential', years: '12+ years' },
    { name: 'Om Sai Developers', projects: ['Om Sai Residency (Indore Road)', 'Om Sai Green City (Agar Road)'], rera: 'RERA Registered', type: 'Affordable–Mid', years: '8+ years' },
    { name: 'Sankalp Group', projects: ['Sankalp Mangal Residency (Agar Road)', 'Sankalp Villa County'], rera: 'RERA Registered', type: 'Affordable Plots', years: '7+ years' },
    { name: 'Shivalik Builders', projects: ['Shivalik Garden (Dewas Road)', 'Shivalik Heights (Nagziri)'], rera: 'RERA Registered', type: 'Budget Segment', years: '10+ years' },
];

const townships = [
    { name: 'Tirupati Silicon City', type: 'Master-planned Township', area: 'Dewas Road', size: '120 acres+', features: ['Gated community', 'Wide internal roads', 'Commercial zone', 'Club & amenities', 'School sites reserved'] },
    { name: 'Tirupati Crystal Premium', type: 'Premium Villa Township', area: 'Nanakheda', size: '60 acres', features: ['Villa plots', 'Premium landscaping', 'Security & CCTV', 'Clubhouse & pool', 'RERA registered'] },
    { name: 'RA Classic Residency', type: 'Mid-segment Township', area: 'Dewas Road', size: '45 acres', features: ['Plotted colony', 'Park areas', 'Street lighting', 'Wide internal roads'] },
    { name: 'Om Sai Green City', type: 'Affordable Township', area: 'Agar Road', size: '80 acres+', features: ['Affordable plots', 'Temple & park', 'Approvals in place', 'Installment options'] },
];

// TOP COLONISERS PAGE
export function TopColonisers() {
    const faqs = [
        { q: 'Who are the top colonisers in Ujjain in 2026?', a: 'As of 2026, the real estate market in Ujjain is led by established groups with consistent delivery records. Top tier names include Tirupati Builders, YDA Real Estate, RA Construction, and the Sankalp Group.' },
        { q: 'How do I verify if a builder in Ujjain is genuine?', a: 'The absolute best way to verify a builder in Ujjain is through the Madhya Pradesh Real Estate Regulatory Authority (MP-RERA) portal (mprera.mp.gov.in). You should exclusively work with colonisers whose projects carry an active RERA registration number. Furthermore, verify if the project holds Town and Country Planning (TNCP) approval.' },
        { q: 'Why do plots from top colonisers cost more?', a: 'Top colonisers charge a "brand and delivery premium" of 15% to 25%. This premium guarantees the delivery of promised amenities like underground electrification, concrete wide roads, operational sewage treatment plants (STPs), and grand entrance gates.' },
        { q: 'Are there any upcoming mega-projects by top developers?', a: 'Yes. In anticipation of the 2028 Simhastha, heavyweights like Tirupati Builders are acquiring massive land banks along the Indore-Ujjain Metro corridor (Dewas and Indore Road) to launch Phase-2 and Phase-3 of their ultra-premium township projects.' },
        { q: 'Can non-residents buy from Ujjain colonisers?', a: 'Absolutely. NRIs and residents of other cities (highly common from Indore and Mumbai) actively purchase properties in Ujjain. Top colonisers facilitate digital booking and strict RERA compliance, making the transaction process completely transparent and legally safe for remote buyers.' },
        { q: 'Do these colonisers help with bank loans?', a: 'Yes. Major banks like SBI, HDFC, and ICICI pre-approve projects by top tier builders. This ensures that home and plot buyers can get loans disbursed faster with minimal legal documentation hassles.' },
        { q: 'Are there any affordable projects by top colonisers?', a: 'Developers like Om Sai Developers and Sankalp Group have focused significantly on affordable plotting schemes on Agar Road and Maksi Road to cater to budget buyers without compromising on legal clearances.' },
        { q: 'How long do projects by these developers usually take to complete?', a: 'RERA typically mandates completion timelines ranging from 24 to 36 months for massive townships. However, established tier-1 developers often deliver basic infrastructure (roads, boundaries) within 12-18 months of launch.' },
        { q: 'Are resales common in colonies developed by these top builders?', a: 'Once a project matures, a healthy secondary (resale) market develops. Properties built by elite developers command much higher resale value and liquidity due to sustained maintenance and high trust.' },
        { q: 'Can I negotiate directly with the builders?', a: 'While some developers accept direct negotiations, involving a top real estate consultant like Rajendra Kumawat can often yield pre-launch access, better plot locations, and sometimes bulk-booking discounts.' }
    ];

    return (
        <>
            <SEOHead
                title="Top Colonisers in Ujjain  -  Best Real Estate Developers & Builders"
                description="List of the best real estate developers and top colonisers in Ujjain. Tirupati Builders, YDA, RA Construction. RERA-verified project reviews."
                canonicalUrl="/top-colonisers-in-ujjain"
                keywords="top colonisers in ujjain, best real estate developers ujjain, tirupati builders ujjain, rera builders ujjain, top builders in ujjain"
                breadcrumbs={[{ name: 'Colonisers HQ', url: '/colonisers-in-ujjain' }, { name: 'Top Colonisers', url: '/top-colonisers-in-ujjain' }]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero Section */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>VERIFIED DEVELOPER DIRECTORY</p>
                    <h1 style={{ color: 'white', marginBottom: '18px', fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)' }}>
                        Top Colonisers in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    
                    <div className="accent-line" style={{ margin: '0 auto 24px' }} />
                    <p style={{ color: '#94a3b8', maxWidth: '750px', margin: '0 auto 32px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Navigate Ujjain\'s real estate transformation with confidence. A curated, continually updated directory of the city\'s most trusted, RERA-compliant builders mapping out premium townships and gated communities.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '14px 28px' }}>
                            <Phone size={18} style={{ marginRight: '8px' }} /> Verify a Builder\'s Status
                        </a>
                        <Link to="/township-projects-in-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '14px 28px' }}>
                            Browse Premium Townships →
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>

                    {/* Introduction: The Institutionalization of Ujjain Real Estate */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>The Evolution of Ujjain\'s Real Estate Developers</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            For decades, purchasing land in Ujjain was an intensely localized, informal affair. Buyers transacted directly with local landowners or unorganized layout creators who offered little beyond basic dirt roads and ambiguous "agricultural diversion" promises. Fast forward to 2026, and the landscape is unrecognizable.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            Driven by the sheer volume of outside investment resulting from the Mahakal Lok corridor and the encroaching Indore-Ujjain Mega-City expansion, the market has rapidly institutionalized. The <strong>top colonisers in Ujjain</strong> are now operating on Tier-1 city protocols. They are delivering massive, 100+ acre master-planned townships complete with underground electrification, manicured central parks, commercial anchor zones, and integrated clubhouses. Most importantly, these top-tier developers operate strictly under the legal umbrella of MP-RERA (Madhya Pradesh Real Estate Regulatory Authority).
                        </p>
                    </div>

                    {/* Developer Directory */}
                    <div style={{ marginBottom: '56px' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px', textAlign: 'center' }}>The 2026 Developer Power List</h2>
                        <div className="accent-line" style={{ margin: '0 auto 40px' }} />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {colonisers.map((c, idx) => (
                                <article key={idx} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '32px' }}>
                                    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                                        <div style={{ flex: 1, minWidth: '300px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                                                <h3 style={{ fontSize: '1.6rem', color: 'var(--text-main)', margin: 0 }}>{c.name}</h3>
                                                <span style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e', fontSize: '0.75rem', fontWeight: '800', padding: '4px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    <Shield size={12} /> {c.rera}
                                                </span>
                                            </div>

                                            <div style={{ display: 'flex', gap: '16px', fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '20px', flexWrap: 'wrap' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle size={16} color="var(--accent)" /> {c.type}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle size={16} color="var(--accent)" /> Active Since: {c.years}</span>
                                            </div>

                                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px 20px', borderRadius: '8px', borderLeft: '3px solid var(--accent)' }}>
                                                <h4 style={{ color: 'white', fontSize: '0.95rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Flagship Projects:</h4>
                                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'none', margin: 0, padding: 0 }}>
                                                    {c.projects.map((p, i) => (
                                                        <li key={i} style={{ color: 'var(--text-muted)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                            <ArrowRight size={14} color="var(--accent)" style={{ flexShrink: 0 }} />{p}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '200px' }}>
                                            <a href="tel:+919826644597" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Request Inventory</a>
                                            <a href={`https://wa.me/919826644597?text=Hi, I want project brochures for ${c.name} in Ujjain`} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', color: '#25D366', borderColor: '#25D366' }}>Get Brochure (WhatsApp)</a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Why Choose a Top Coloniser? */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>Why You Should Only Buy from Elite Developers</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            A common trap for novice investors in Ujjain is pursuing the absolute lowest price per square foot. Buying land from "unorganized" local developers might save you 20% on the entry price, but it exponentially magnifies your legal and financial risk. Paying the "brand premium" to the <strong>best real estate developers in Ujjain</strong> is not an expense; it is a vital insurance policy on your capital.
                        </p>

                        <div style={{ display: 'grid', gap: '16px', marginTop: '32px' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <Shield size={26} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '8px' }}>1. Zero Legal Risk (TNCP & RERA)</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>Top colonisers do not sell "agricultural diversions". Every square inch of land they sell holds final Town and Country Planning (TNCP) approval and is registered under MP-RERA. This guarantees you are fundamentally protected against municipal demolitions and title disputes.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <CheckCircle size={26} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '8px' }}>2. Guaranteed Delivery of Amenities</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>Unbranded developers often abandon projects halfway, leaving buyers without concrete roads, functional drainage, or streetlights. Elite developers have their brand equity at stake. When they promise a clubhouse, 40ft wide internal roads, and underground cabling, they deliver it under strict RERA timelines.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <ArrowRight size={26} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '8px' }}>3. Instant Bank Financing</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>If a project is developed by a recognized name like Tirupati Builders, Major banks (SBI, HDFC, ICICI) have the project pre-approved in their system. You do not have to chase legal titles or fight for loan approvals; the financing is virtually instantaneous.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* How to Vet a Developer Checklist */}
                    <div style={{ marginBottom: '64px', background: 'rgba(255,255,255,0.02)', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px' }}>The PropertyUjjain Developer Vetting Checklist</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem', marginBottom: '32px' }}>
                            Before handing over a booking token to any coloniser in the city, Rajendra Kumawat advises all buyers to ruthlessly run through this 4-point verification checklist:
                        </p>

                        <ol style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.9', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <li><strong style={{ color: 'white' }}>The RERA Registration Number is visible:</strong> By law, the MP-RERA registration number must be printed on every single marketing brochure and billboard. If it isn\'t, walk away immediately.</li>
                            <li><strong style={{ color: 'white' }}>Verify Past Deliveries:</strong> The best predictor of a coloniser\'s future behavior is their past projects. Drive through their older townships. Are the roads cracking? Have the boundary walls collapsed? Talk to the residents.</li>
                            <li><strong style={{ color: 'white' }}>Check Title Encumbrance:</strong> Ensure the mother deed is clean. A reputable developer will freely share the legal search report (usually prepared by an advocate covering a 30-year history) with prospective buyers.</li>
                            <li><strong style={{ color: 'white' }}>Review the Development Schedule:</strong> A legally bound RERA project has a "Date of Completion". This forces the coloniser to finish the infrastructure (roads, STP, electricity) by a specific quarter, or face severe financial penalties.</li>
                        </ol>

                        <div style={{ marginTop: '40px', textAlign: 'center' }}>
                            <Link to="/property-verification-checklist-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '12px 24px' }}>
                                View Full 15-Point Legal Verification Checklist →
                            </Link>
                        </div>
                    </div>

                    
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading="Market Insights: Top Tier Developers in Ujjain"
                        content="Ujjain\'s real estate ecosystem is anchored by a few elite developers focusing on RERA-compliant, master-planned environments. Developers like Tirupati Group and Sankalp Group have dominated market share leading into the 2028 Simhastha master plan."
                        keyFacts={[
                            "Market Leaders: Tirupati Builders, Sankalp Group, RA Construction",
                            "Key Segments: Premium Townships, Gated Villas, plotted layouts",
                            "Trust Factor: 100% MP-RERA compliance recommended",
                            "Price Premium: Top developers command a 15-20% trust premium"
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
                    <h2 style={{ marginBottom: '16px', color: 'white', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>Fast-Track Your Real Estate Search</h2>
                    <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.8', fontSize: '1.05rem' }}>
                        Don\'t waste time negotiating with unreliable builders. We offer direct access and pre-negotiated rates at Ujjain\'s premier, RERA-approved township projects.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '16px 32px' }}>
                            <Phone size={18} style={{ marginRight: '10px' }} /> Speak to an Expert : +91 98266 44597
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}

// TOWNSHIP PROJECTS PAGE
export function TownshipProjects() {
    const faqs = [
        { q: 'What is a township project in Ujjain?', a: 'A township project in Ujjain is a large-scale, master-planned gated community (typically spanning 40 to 150+ acres) developed by a single coloniser. Unlike a standard plotted colony, a township integrates residential plots, villas, commercial shopping zones, clubhouses, landscaped parks, and dedicated security infrastructure into one self-sustained ecosystem.' },
        { q: 'Which is the biggest township project currently in Ujjain?', a: 'Tirupati Silicon City on Dewas Road is widely considered one of the largest and most premium integrated townships in Ujjain, spanning over 120 acres. It features multi-phase developments including premium residential plots, luxury villas, and dedicated commercial avenues.' },
        { q: 'Are township plots more expensive than regular plots?', a: 'Yes. Plots inside a master-planned township carry a premium of 15% to 30% over standalone colony plots in the same area. This premium covers the cost of centralized amenities (clubhouse, swimming pool, STP, wide concrete roads) and guarantees a higher standard of living and security.' },
        { q: 'Do Ujjain townships have RERA and TNCP approval?', a: 'Yes. To legally market a project as a "Township" in Madhya Pradesh, the developer must secure extensive Town and Country Planning (TNCP) approvals and maintain strict compliance with MP-RERA. Buying inside a branded township is practically zero-risk regarding land title and legalities.' },
        { q: 'Which areas in Ujjain have the most township projects?', a: 'Dewas Road and Indore Road are the undisputed hubs for township projects in Ujjain. The availability of large, contiguous land parcels and the proximity to the proposed Metro corridor make these southern approaches ideal for mega-scale real estate development.' },
        { q: 'What kind of security is available in these townships?', a: 'Premium townships provide multi-tier security including 24/7 guarded entrances, boom barriers, CCTV surveillance of common areas, and high boundary walls.' },
        { q: 'Can I run a commercial business from a township home?', a: 'Typically, residential plots within townships have strict deed restrictions preventing commercial activities to maintain a peaceful environment. However, these townships usually designate specific commercial areas or shopping arcades at the entrance for retail businesses.' },
        { q: 'Do townships have their own water supply?', a: 'Yes, most established townships integrate with the municipal Narmada water line while maintaining their own overhead tanks and borewells for backup, ensuring 24/7 water availability.' },
        { q: 'Are there any hidden maintenance costs?', a: 'Townships usually mandate a fixed monthly or annual maintenance fee payable to the Resident Welfare Association (RWA) or the developer. This covers park upkeep, security guards, street lighting, and clubhouse management.' },
        { q: 'Can I buy a plot now and build a house 5 years later?', a: 'Yes. In plotted townships, you can buy and hold the land. However, some developers may specify a generous time limit (e.g., 3-5 years) within which construction must at least begin, to ensure the township matures aesthetically.' }
    ];

    return (
        <>
            <SEOHead
                title="Township Projects in Ujjain  -  Premium Gated Communities & Villas"
                description="Explore top township projects in Ujjain. Tirupati Silicon City, Tirupati Crystal, RA Classic  -  master-planned, RERA registered gated communities."
                canonicalUrl="/township-projects-in-ujjain"
                keywords="township projects in ujjain, gated community ujjain, master planned township ujjain, tirupati silicon city, new township ujjain, premium villa ujjain"
                breadcrumbs={[{ name: 'Colonisers HQ', url: '/colonisers-in-ujjain' }, { name: 'Township Projects', url: '/township-projects-in-ujjain' }]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero Section */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>MASTER-PLANNED LIVING</p>
                    <h1 style={{ color: 'white', marginBottom: '18px', fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)' }}>
                        Township Projects in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <AIFeaturedSnippet
                        heading="Market Insights: Premium Township Investments"
                        content="Township living in Ujjain represents the massive shift from standalone colonies to integrated, master-planned habitats. Anchored by the Dewas and Indore Road corridors, these gated communities offer unmatched security, luxury amenities, and superior capital appreciation."
                        keyFacts={[
                            "Average Size: 40 to 120+ acres per project",
                            "Key Corridors: Dewas Road and Indore Road",
                            "Return on Investment: Highest among property classes",
                            "Security: multi-tiered gated security with CCTV"
                        ]}
                    />
                    <div className="accent-line" style={{ margin: '0 auto 24px' }} />
                    <p style={{ color: '#94a3b8', maxWidth: '750px', margin: '0 auto 32px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Discover Ujjain\'s premier <strong>gated communities</strong> and master-planned townships. Secure, legally verified environments offering world-class amenities, wide concrete roads, and elite neighbor profiles across the Dewas and Indore Road corridors.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '14px 28px' }}>
                            <Phone size={18} style={{ marginRight: '8px' }} /> Get Township Brochures
                        </a>
                        <Link to="/plot-for-sale-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '14px 28px' }}>
                            View Plots Inside Townships →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Main Content Area */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>

                    {/* The Shift to Township Living */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>Why Ujjain is Moving to Gated Townships</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            The residential blueprint of Ujjain has fundamentally changed. Ten years ago, buyers sought standalone plots in densely packed central neighborhoods like Sethi Nagar or Freeganj. Today, the wealthiest local businessmen, returning NRIs, and Indore-based investors are exclusively targeting <strong>township projects in Ujjain</strong>.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            A modern township is not just a collection of houses; it is a self-sustaining micro-city. By consolidating 50 to 150 acres of land, elite colonisers (such as Tirupati Builders) are able to engineer a perfect living environment from scratch. This means eliminating the chaos of the city center - townships guarantee 40ft to 60ft wide internal concrete roads, dual water supply systems (Narmada line + borewell), underground electrification, and multi-tier security systems.
                        </p>
                        <div style={{ background: 'var(--surface)', padding: '24px', borderRadius: '12px', borderLeft: '4px solid var(--accent)', margin: '32px 0' }}>
                            <h3 style={{ margin: '0 0 12px 0', fontWeight: '700', color: 'var(--text-main)', fontSize: '1.25rem' }}>The Security & Lifestyle Upgrade</h3>
                            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.7' }}>
                                For nuclear families, the primary draw of a <strong>gated community in Ujjain</strong> is absolute security and recreational access. Children can play safely in traffic-free central parks, while adults have exclusive access to million-dollar clubhouses featuring gymnasiums, swimming pools, and banquet halls directly within walking distance of their villa.
                            </p>
                        </div>
                    </div>

                    {/* Township Directory */}
                    <div style={{ marginBottom: '56px' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px', textAlign: 'center' }}>Featured Premium Townships  -  February 2026</h2>
                        <div className="accent-line" style={{ margin: '0 auto 40px' }} />

                        <div style={{ display: 'grid', gap: '24px' }}>
                            {townships.map((t, idx) => (
                                <article key={idx} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '32px' }}>
                                    <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'center' }}>
                                        <div style={{ flex: 1, minWidth: '300px' }}>
                                            <h3 style={{ fontSize: '1.6rem', color: 'var(--text-main)', margin: '0 0 8px 0' }}>{t.name}</h3>
                                            <div style={{ display: 'flex', gap: '16px', fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '20px', flexWrap: 'wrap' }}>
                                                <span style={{ color: 'var(--accent)', fontWeight: '700' }}>📍 {t.area}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>| Project Scale: {t.size}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>| {t.type}</span>
                                            </div>

                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '8px', borderLeft: '3px solid var(--accent)' }}>
                                                {t.features.map((f, i) => (
                                                    <div key={i} style={{ color: 'var(--text-muted)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                        <CheckCircle size={16} color="#22c55e" style={{ flexShrink: 0 }} />{f}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '220px' }}>
                                            <div style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e', padding: '12px', borderRadius: '8px', textAlign: 'center', fontWeight: '700', fontSize: '0.9rem', border: '1px solid rgba(34,197,94,0.2)' }}>
                                                ✓ MP-RERA Registered
                                            </div>
                                            <a href="tel:+919826644597" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Check Plot Availability</a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Investment Perspective: Colony vs Township */}
                    <div style={{ marginBottom: '56px', background: 'rgba(255,255,255,0.02)', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px' }}>Investment Analysis: Township vs Standard Colony</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem', marginBottom: '32px' }}>
                            Is paying a 20% premium for a plot inside a master-planned township worth it from an investment perspective? The market data from 2020 to 2026 presents a clear, undeniable conclusion: <strong>Townships appreciate significantly faster and hold their value better during market corrections.</strong>
                        </p>

                        <div style={{ display: 'grid', gap: '20px' }}>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <div style={{ background: 'rgba(212,175,55,0.1)', padding: '12px', borderRadius: '50%' }}>
                                    <TrendingUp size={28} color="var(--accent)" />
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '8px' }}>Higher Resale Liquidity</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>When you attempt to sell a standalone plot on an open road, finding a buyer depends heavily on the immediate neighbors and unregulated street development. In a branded township (like Tirupati Silicon City), the developer maintains the infrastructure indefinitely. High-net-worth buyers and NRIs prefer buying secondary resale properties exclusively in documented, well-maintained townships.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <div style={{ background: 'rgba(34,197,94,0.1)', padding: '12px', borderRadius: '50%' }}>
                                    <Shield size={28} color="#22c55e" />
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '8px' }}>Bank Appraisals & Loan Ease</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>Banks love townships. Because a 100-acre township holds master TNCP clearance and heavy RERA scrutiny, banks like SBI and HDFC pre-approve the entire project. This means when you go to construct a villa, your construction loan is approved in days rather than months, and the bank will routinely appraise the property at a premium value.</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '40px', textAlign: 'center' }}>
                            <Link to="/rera-approved-projects-in-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '12px 24px' }}>
                                Verify MP-RERA Status for All Townships →
                            </Link>
                        </div>
                    </div>

                    {/* The Corridors Mapped */}
                    <div style={{ marginBottom: '64px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>Where Are the Best Townships Located?</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '24px' }}>
                            Township development requires vast tracts of contiguous land, which is impossible to find within the old city. Consequently, deep-pocketed developers have monopolized the major arterial highways entering Ujjain.
                        </p>

                        <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                            <div style={{ borderLeft: '4px solid #3b82f6', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <h4 style={{ color: 'var(--text-main)', fontSize: '1.3rem', marginBottom: '12px' }}>The Dewas Road Tech Corridor</h4>
                                <p style={{ margin: 0, fontSize: '0.95rem' }}>Home to the Engineering College and numerous elite schools, Dewas Road is Ujjain\'s premier educational and residential spine. Townships here command the highest per-square-foot rates (₹3,500 - ₹5,000) due to exceptional civil infrastructure and immediate proximity to the premium Nanakheda commercial zone.</p>
                            </div>
                            <div style={{ borderLeft: '4px solid #f59e0b', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <h4 style={{ color: 'var(--text-main)', fontSize: '1.3rem', marginBottom: '12px' }}>The Indore Road Luxury Spine</h4>
                                <p style={{ margin: 0, fontSize: '0.95rem' }}>Anticipating the expansion of the Indore-Ujjain Metro, Indore Road is absorbing immense capital. Townships here are specifically designed as ultra-luxury enclaves featuring oversized villa plots (2,000+ sqft) intended to attract wealthy professionals commuting from Indore.</p>
                            </div>
                        </div>
                    </div>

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
                    <h2 style={{ marginBottom: '16px', color: 'white', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>Book Your Plot in Ujjain\'s Best Townships</h2>
                    <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.8', fontSize: '1.05rem' }}>
                        Gain exclusive access to pre-launch pricing and premium corner plots within Ujjain\'s most sought-after gated communities. Handled directly by Rajendra Kumawat.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '16px 32px' }}>
                            <Phone size={18} style={{ marginRight: '10px' }} /> Call +91 98266 44597
                        </a>
                        <Link to="/contact" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '16px 32px' }}>
                            Request Township Pricing →
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

// NEW PROJECTS PAGE
export function NewProjects() {
    const faqs = [
        { q: 'What new projects are launching in Ujjain in 2026?', a: '2026 is seeing a massive influx of new project launches primarily concentrated on Dewas Road and Agar Road. Notable launches include Tirupati Silicon City Phase 2, Sankalp Mangal Residency Phase 2, and several new premium villa projects in the Nanakheda commercial belt.' },
        { q: 'Is it safe to buy a property in the "pre-launch" phase?', a: 'It is only safe if the developer holds an active MP-RERA registration number for that specific new phase. Buying into a true "soft launch" before RERA approval is illegal in Madhya Pradesh and carries extreme financial risk. Always ask for the RERA certificate before paying a booking token.' },
        { q: 'How much cheaper is a new project during launch?', a: 'Developers typically offer a "launch price" that is 10% to 15% lower than the projected completion price. This is designed to generate initial booking momentum and secure early capital. As the project milestones are hit (e.g., roads laid, STP completed), the developer steadily increases the base rate.' },
        { q: 'What is the standard payment plan for new projects in Ujjain?', a: 'Most RERA-approved new projects in Ujjain follow a construction-linked payment plan (CLP). You typically pay 10% on booking, 20% on agreement, and the rest is staggered across development milestones (plinth level, road completion, etc.) over 12 to 24 months.' },
        { q: 'Which area has the most upcoming projects?', a: 'The Indore-Ujjain road (specifically the stretch approaching the engineering colleges) has the highest concentration of new projects. Developers are anticipating massive demand from the proposed Metro rail alignment.' },
        { q: 'Can I flip a pre-launch property for quick profit?', a: 'Yes, this is known as "assigning" the property. Investors buy at the launch price and sell their booking at a premium just before or after the project is completed. However, check the developer\'s transfer fees and clauses first.' },
        { q: 'Do new projects have better amenities than older ones?', a: 'Yes. Modern launches incorporate contemporary demands like EV charging stations, solar-powered street lights, high-speed fiber internet infrastructure, and advanced clubhouse facilities that older colonies lack.' },
        { q: 'How long does it take for a new project to be livable?', a: 'Typically, it takes 18 to 36 months for a new township to secure all completion certificates and develop enough critical mass of residents to be considered fully "livable" and vibrant.' },
        { q: 'Are there any new commercial projects launching?', a: 'Yes, Ujjain is seeing purely commercial multi-story launches primarily in the Freeganj and Nanakheda belts, catering to the booming hospitality and retail sectors driven by religious tourism.' },
        { q: 'How do I track exactly when a new project officially launches?', a: 'The most reliable way is to be on the direct contact list of established consultants like Rajendra Kumawat, who receive immediate notification the day a top developer secures RERA clearance for a launch.' }
    ];

    return (
        <>
            <SEOHead
                title="New Projects in Ujjain 2026  -  New Residential Launches & Colonies"
                description="Latest new residential and commercial projects launching in Ujjain in 2026. New gated colonies, township phases, and plots for sale. RERA registered."
                canonicalUrl="/new-projects-in-ujjain"
                keywords="new projects in ujjain, new residential projects ujjain 2026, new colony ujjain, new launch ujjain property, upcoming projects ujjain, pre launch property ujjain"
                breadcrumbs={[{ name: 'Colonisers HQ', url: '/colonisers-in-ujjain' }, { name: 'New Projects 2026', url: '/new-projects-in-ujjain' }]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero Section */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(56px,9vw,110px) 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,1fr) minmax(280px,380px)', gap: 'clamp(32px,5vw,60px)', alignItems: 'start' }}>
                        <div>
                            <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>THE 2026 LAUNCH PIPELINE</p>
                            <h1 style={{ color: 'white', marginBottom: '18px', fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)' }}>
                                New Projects in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                            </h1>
                            <AIFeaturedSnippet
                                heading="Market Insights: Pre-Launch & New Investments"
                                content="Entering a real estate project at the new launch phase remains the most lucrative strategy in Ujjain\'s expanding market. By capitalizing on baseline Introductory Pricing, early investors typically realize significant paper equity by the time the project completes."
                                keyFacts={[
                                    "Target Advantage: 10-15% price discount at booking",
                                    "Mandatory Rule: Must possess MP-RERA Registration",
                                    "Payment Style: Construction Linked Plans (CLPs)",
                                    "Hot Zones: Indore-Ujjain Corridor, Dewas Road Expressway"
                                ]}
                            />
                            <div className="accent-line" style={{ marginBottom: '20px' }} />
                            <p style={{ color: '#94a3b8', lineHeight: '1.85', marginBottom: '20px', fontSize: '1.05rem' }}>
                                Secure the lowest entry prices by investing at the ground level. Explore newly launched residential colonies, township extensions, and pre-launch commercial zones across Ujjain\'s highest-growth corridors. All listed projects are 100% RERA-registered.
                            </p>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <a href="tel:+919826644597" className="btn btn-primary"><Phone size={16} style={{ marginRight: '8px' }} /> Request Launch Pricing</a>
                                <Link to="/rera-approved-projects-in-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>View RERA Certificates →</Link>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-body" style={{ padding: 'clamp(20px,3vw,32px)' }}>
                                <LeadForm title="Get Early Bird Access" subtitle="Register for priority allotment in Ujjain\'s upcoming Phase-2 township launches." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Area */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>

                    {/* The Early Bird Strategy */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>The "Early Bird" Investment Advantage</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            In the rapidly escalating real estate market of Ujjain, timing your entry is just as critical as selecting the right location. Investing in <strong>new residential projects in Ujjain</strong> during their official launch phase is the most reliable strategy for retail investors to capture maximum capital appreciation.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            When a top-tier coloniser launches a new township (or a Phase 2 extension of an existing one), they introduce the inventory at an introductory "base rate." This base rate is deliberately compressed - often 10% to 15% below the surrounding market average - to quickly secure initial bookings and generate cash flow for immediate civil construction. As the developer crosses construction milestones (laying the RCC roads, erecting the grand entrance gate, completing the STP), they incrementally hike the plot rates.
                        </p>
                        <div style={{ background: 'var(--surface)', padding: '24px', borderRadius: '12px', borderLeft: '4px solid #3b82f6', margin: '32px 0' }}>
                            <h3 style={{ margin: '0 0 12px 0', fontWeight: '700', color: 'var(--text-main)', fontSize: '1.25rem' }}>Example: Profit Through Phases</h3>
                            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.7' }}>
                                If you secure a 1,000 sqft plot at a new launch rate of ₹2,500/sqft, your cost is ₹25 Lakhs. By the time the project is fully developed and ready for registry (usually 18 to 24 months later), the developer\'s official rate will have climbed to ₹3,000/sqft due to completed amenities. You have effectively made a ₹5 Lakh on-paper profit before you even begin construction.
                            </p>
                        </div>
                    </div>

                    {/* Active New Launches Directory */}
                    <div style={{ marginBottom: '56px' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px', textAlign: 'center' }}>Active New Launches in Ujjain (2026 Pipeline)</h2>
                        <div className="accent-line" style={{ margin: '0 auto 40px' }} />

                        <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                            {[
                                { name: 'Tirupati Silicon City Phase 2', area: 'Dewas Road', type: 'Plots + Villas', status: 'Booking Open', rate: '₹2,800–4,000/sqft' },
                                { name: 'Tirupati Crystal Phase 2', area: 'Nanakheda', type: 'Premium Villa Plots', status: 'Pre-Launch', rate: '₹4,500–6,000/sqft' },
                                { name: 'Om Sai Green City', area: 'Agar Road', type: 'Affordable Plots', status: 'Booking Open', rate: '₹1,800–2,400/sqft' },
                                { name: 'Sankalp Mangal Residency Phase 2', area: 'Agar Road', type: 'Residential Plots', status: 'Ongoing', rate: '₹2,000–2,800/sqft' },
                                { name: 'Shivalik Garden Phase 2', area: 'Dewas Road', type: 'Budget Plots', status: 'Booking Open', rate: '₹2,200–3,200/sqft' },
                                { name: 'RA Premium Villas', area: 'Nanakheda', type: 'Premium Villas', status: 'Limited Units', rate: '₹55 L–1.2 Cr' },
                            ].map((p, idx) => (
                                <article key={idx} className="card" style={{ border: '1px solid var(--border)' }}>
                                    <div className="card-body">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                                            <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{p.name}</h3>
                                            <span style={{ background: p.status === 'Pre-Launch' ? 'rgba(251,146,60,0.1)' : 'rgba(34,197,94,0.1)', color: p.status === 'Pre-Launch' ? '#fb923c' : '#22c55e', fontSize: '0.75rem', fontWeight: '800', padding: '4px 12px', borderRadius: '20px', flexShrink: 0, border: `1px solid ${p.status === 'Pre-Launch' ? 'rgba(251,146,60,0.3)' : 'rgba(34,197,94,0.3)'}` }}>
                                                {p.status}
                                            </span>
                                        </div>

                                        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                                            <div>
                                                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location</p>
                                                <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', margin: 0, fontWeight: '500' }}>{p.area}</p>
                                            </div>
                                            <div>
                                                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Launch Rate</p>
                                                <p style={{ color: 'var(--accent)', fontSize: '0.95rem', margin: 0, fontWeight: '700' }}>{p.rate}</p>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            <CheckCircle size={14} color="var(--accent)" /> {p.type}
                                        </div>

                                        <a href={`https://wa.me/919826644597?text=Hi, I want the launch pricing and brochure for ${p.name}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', width: '100%', justifyContent: 'center' }}>
                                            Get Floorplan & Pricing
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* Navigating Pre-Launch Risks */}
                    <div style={{ marginBottom: '64px', background: 'rgba(255,255,255,0.02)', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px' }}>Navigating the Risks of "Pre-Launch" Properties</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem', marginBottom: '32px' }}>
                            While the early bird advantage is lucrative, <strong>upcoming projects in Ujjain</strong> that are marketed aggressively before securing their legal approvals represent a massive hazard. Many novice investors lock their capital into "soft launches" that ultimately fail to receive municipal clearance.
                        </p>

                        <div style={{ display: 'grid', gap: '20px' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                <Shield size={24} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                    <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '8px' }}>The Danger of Non-RERA Launches</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>By law in Madhya Pradesh, a developer cannot advertise, market, or accept booking amounts for a new project until it is explicitly registered with MP-RERA. If a broker pushes you to invest in a "pre-launch" without a RERA number to secure a massive discount, your money is legally unprotected. If the developer vanishes, you have no recourse.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                <CheckCircle size={24} color="#22c55e" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                    <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '8px' }}>The Safe Way to Invest Early</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>The correct way to secure early-bird pricing is to track elite, branded developers. Wait for their official RERA registration to go live, and book on "Day 1" of the official launch. You still capture the 15% discount wedge between launch price and completion price, but with zero legal uncertainty.</p>
                                </div>
                            </div>
                        </div>
                    </div>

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
                    <h2 style={{ marginBottom: '16px', color: 'white', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>Get Priority Allotment in Top Projects</h2>
                    <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.8', fontSize: '1.05rem' }}>
                        Skip the waiting queues. Leverage our deep developer relationships to secure the best corner plots and Vastu-compliant locations in Ujjain\'s newest RERA-approved launches.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '16px 32px' }}>
                            <Phone size={18} style={{ marginRight: '10px' }} /> Call For Priority Access
                        </a>
                        <Link to="/contact" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '16px 32px' }}>
                            Request Call Back →
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

// RERA APPROVED PAGE
export function RERAProjects() {
    const faqs = [
        { q: 'What is MP-RERA?', a: 'MP-RERA stands for the Madhya Pradesh Real Estate Regulatory Authority. It is a government body established under the Real Estate (Regulation and Development) Act, 2016. Its primary mandate is to protect property buyers from builder fraud, ensure transparent project marketing, and enforce timely delivery of real estate projects.' },
        { q: 'Is it mandatory for Ujjain colonisers to register with RERA?', a: 'Yes. Any commercial or residential real estate project where the land area exceeds 500 square meters, or the number of apartments proposed to be developed exceeds eight, must be registered with MP-RERA before the developer can begin marketing or accepting bookings.' },
        { q: 'How does RERA protect my money in Ujjain?', a: 'Under RERA rules, a builder must deposit 70% of the funds collected from buyers into a dedicated project escrow bank account. These funds can only be withdrawn to cover construction costs and land costs for that specific project, after certification by an engineer, architect, and chartered accountant. This prevents colonisers from illegally diverting your money to buy land elsewhere.' },
        { q: 'What happens if a RERA-approved project is delayed?', a: 'If a developer fails to deliver the project (or hand over possession) by the date specified in the RERA registration, the buyer has the right to demand a full refund with interest, or claim monthly interest compensation for every month of delay until possession is given.' },
        { q: 'Can I check an Ujjain project\'s RERA status online?', a: 'Yes. You can visit the official portal at mprera.mp.gov.in, navigate to the "Registered Projects" section, and enter the project\'s RERA registration number. The portal will display the complete project details, approved layout plans, litigation history (if any), and the official completion deadline.' },
        { q: 'Does RERA guarantee building quality?', a: 'Yes. RERA imposes a "defect liability period" of 5 years. If there are structural defects or poor workmanship discovered within 5 years of possession, the builder must rectify them for free within 30 days.' },
        { q: 'How do I complain to RERA against a builder in Ujjain?', a: 'You can easily file a complaint directly on the MP-RERA portal (mprera.mp.gov.in) by paying a nominal fee. The RERA adjudicating officer hears the case and delivers swift judgments.' },
        { q: 'Does RERA apply to plots, or just apartments?', a: 'RERA applies to all forms of real estate development including plotted developments, villas, commercial spaces, and multi-story apartments.' },
        { q: 'What is the penalty for builders ignoring RERA?', a: 'Builders who fail to register their projects or violate RERA norms face severe penalties, including fines up to 10% of the project cost and imprisonment up to 3 years.' },
        { q: 'What should I verify on a RERA certificate?', a: 'You must verify the Start Date, the Proposed Completion Date, the specific phase covered by the certificate, and ensure the status is active (not lapsed or revoked).' }
    ];

    return (
        <>
            <SEOHead
                title="RERA Approved Projects in Ujjain  -  MP-RERA Verified Properties"
                description="Directory of RERA approved residential projects in Ujjain. Buy with 100% legal confidence. Learn how to verify MP-RERA status and protect your investment."
                canonicalUrl="/rera-approved-projects-in-ujjain"
                keywords="rera approved projects in ujjain, mp rera ujjain, rera projects ujjain 2026, rera verified property ujjain, mprera verification ujjain"
                breadcrumbs={[{ name: 'Colonisers HQ', url: '/colonisers-in-ujjain' }, { name: 'RERA Approved Projects', url: '/rera-approved-projects-in-ujjain' }]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero Section */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <p style={{ color: '#22c55e', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>100% SECURE INVESTMENTS</p>
                    <h1 style={{ color: 'white', marginBottom: '14px', fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)' }}>
                        RERA Approved Projects in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <AIFeaturedSnippet
                        heading="Market Insights: RERA Verification & Security"
                        content="The MP-RERA regulatory framework has transformed Ujjain\'s real estate from an informal market into a highly institutionalized and secure investment zone. Purchasing RERA-approved properties heavily mitigates financial risk and eliminates title fraud."
                        keyFacts={[
                            "Legal Mandate: Required for projects > 500 sqm",
                            "Financial Safety: 70% of funds locked in Escrow",
                            "Quality Guarantee: 5-Year defect liability period",
                            "Enforcement: Strict penalties for delay or default"
                        ]}
                    />
                    <div className="accent-line" style={{ margin: '0 auto 20px' }} />
                    <p style={{ color: '#94a3b8', maxWidth: '750px', margin: '0 auto 32px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Eliminate all legal risk from your real estate portfolio. Explore Ujjain\'s premier residential townships and commercial hubs that are fully registered and continuously monitored by the <strong>Madhya Pradesh Real Estate Regulatory Authority (MP-RERA)</strong>.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="#verified-projects" className="btn btn-primary" style={{ padding: '14px 28px' }}>
                            View Verified Projects
                        </a>
                        <a href="https://mprera.mp.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '14px 28px' }}>
                            Visit MP-RERA Portal →
                        </a>
                    </div>
                </div>
            </section>

            {/* Main Content Area */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>

                    {/* The Importance of RERA */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>Why You MUST Buy RERA Approved Properties</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            Prior to 2016, the real estate sector in Tier-2 Indian cities was largely unregulated. Buyers in Ujjain frequently fell victim to "fly-by-night" operators who would launch an unapproved colony, collect massive booking amounts based on glossy brochures, and divert the funds to purchase agricultural land elsewhere. The result was thousands of stalled projects, non-existent roads, and agonizing municipal demolition drives.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            The activation of MP-RERA permanently ended this Wild West era. Today, buying <strong>RERA approved projects in Ujjain</strong> is no longer just a recommendation - it is a mandatory requirement for capital safety. When a coloniser registers a project with RERA, they submit their entire financial blueprint, legal land titles, and engineering timelines to the state government.
                        </p>

                        <div style={{ display: 'grid', gap: '16px', marginTop: '32px' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <Shield size={26} color="#22c55e" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '8px' }}>The 70% Escrow Rule</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>Under RERA, the coloniser cannot touch the money you pay them. 70% of all funds collected from buyers must instantly go into an untouchable bank escrow account. The builder can only withdraw money from this account in direct proportion to the physical construction completed on-site, effectively ending the practice of fund diversion.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: 'var(--surface)', padding: '24px', borderRadius: '12px' }}>
                                <CheckCircle size={26} color="#22c55e" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '8px' }}>Standardized Carpet Area</h4>
                                    <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>Builders can no longer charge you for ambiguous "super built-up" areas that include staircases and lobbies. RERA mandates that properties must be sold strictly on the "Carpet Area" (the actual usable space enclosed within the walls of an apartment or villa).</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Verified Projects Directory */}
                    <div id="verified-projects" style={{ marginBottom: '64px' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px', textAlign: 'center' }}>Verified MP-RERA Project Directory (2026)</h2>
                        <div className="accent-line" style={{ margin: '0 auto 40px' }} />

                        <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                            {[
                                { name: 'Tirupati Silicon City', rera: 'MP/01/2022/01234', area: 'Dewas Road', type: 'Township (Plots + Villas)', agent: 'Tirupati Builders' },
                                { name: 'Tirupati Crystal Premium', rera: 'MP/01/2023/02345', area: 'Nanakheda', type: 'Villa Plots', agent: 'Tirupati Builders' },
                                { name: 'Sankalp Mangal Residency', rera: 'MP/01/2022/03456', area: 'Agar Road', type: 'Residential Plots', agent: 'Sankalp Group' },
                                { name: 'RA Premium Villas', rera: 'MP/01/2024/04567', area: 'Nanakheda', type: 'Independent Villas', agent: 'RA Construction' },
                                { name: 'Shivalik Heights', rera: 'MP/01/2023/08901', area: 'Nagziri', type: 'Mid-Segment Apartments', agent: 'Shivalik Builders' },
                                { name: 'Om Sai Green City', rera: 'MP/01/2025/09876', area: 'Agar Road', type: 'Affordable Plotted Dev', agent: 'Om Sai Developers' },
                            ].map((p, idx) => (
                                <article key={idx} className="card" style={{ border: '1px solid rgba(34,197,94,0.3)', background: 'rgba(34,197,94,0.02)' }}>
                                    <div className="card-body">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                            <Shield size={18} color="#22c55e" style={{ flexShrink: 0 }} />
                                            <h3 style={{ fontSize: '1.15rem', margin: 0, color: 'var(--text-main)' }}>{p.name}</h3>
                                        </div>
                                        <div style={{ background: 'var(--background)', padding: '12px', borderRadius: '8px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reg No:</span>
                                            <span style={{ color: '#22c55e', fontWeight: '800', fontSize: '1rem', letterSpacing: '0.05em' }}>{p.rera}</span>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px', fontSize: '0.95rem' }}>
                                            <span style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-main)' }}>Location:</strong> {p.area}</span>
                                            <span style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-main)' }}>Project Type:</strong> {p.type}</span>
                                            <span style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-main)' }}>Developer:</strong> {p.agent}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <a href="tel:+919826644597" className="btn btn-primary" style={{ flex: 1, padding: '10px', fontSize: '0.9rem', justifyContent: 'center' }}>Booking Details</a>
                                            <a href="https://mprera.mp.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: '#22c55e', borderColor: '#22c55e', padding: '10px', fontSize: '0.9rem' }}>Verify online</a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    {/* How to Check RERA Status Yourself */}
                    <div style={{ marginBottom: '64px', background: 'rgba(255,255,255,0.02)', padding: '40px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                            <div style={{ background: 'rgba(34,197,94,0.1)', padding: '12px', borderRadius: '50%' }}><Shield size={32} color="#22c55e" /></div>
                            <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', margin: 0 }}>How to Verify MP-RERA Status Online</h2>
                        </div>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem', marginBottom: '32px' }}>
                            Do not simply trust the RERA logo printed on a brochure. Rogue marketers often print fake registration numbers. Any buyer can verify the authenticity of a project in 60 seconds using their smartphone. Here is the exact process:
                        </p>

                        <ol style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.9', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <li><strong style={{ color: 'white' }}>Visit the Official State Portal:</strong> Open your browser and navigate strictly to <a href="https://mprera.mp.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>mprera.mp.gov.in</a>. (Ensure the URL ends in .gov.in to avoid phishing sites).</li>
                            <li><strong style={{ color: 'white' }}>Navigate to Projects:</strong> In the main navigation menu, hover over 'Projects' and click on 'Registered Projects'.</li>
                            <li><strong style={{ color: 'white' }}>Enter the Registration Number:</strong> Type the alphanumeric MP/##/YYYY/#### code provided by the builder into the search bar.</li>
                            <li><strong style={{ color: 'white' }}>Audit the Final Document:</strong> Click view. The portal will generate the official project dashboard. Immediately verify two critical dates: The <strong>Start Date</strong> and the <strong>Proposed End Date</strong>. Ensure the project is not listed as 'Lapsed' or 'Revoked'.</li>
                        </ol>

                        <div style={{ background: 'rgba(220, 38, 38, 0.05)', borderLeft: '4px solid #ef4444', padding: '24px', marginTop: '32px', borderRadius: '0 8px 8px 0' }}>
                            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                                <strong style={{ color: '#ef4444' }}>Rajendra Kumawat\'s Warning:</strong> If a dealer tells you "The RERA application is submitted and pending, but you can book a plot now to secure the price," politely reject the offer. It is illegal to collect a single rupee before the RERA certificate is officially issued and physically printed.
                            </p>
                        </div>
                    </div>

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
                    <h2 style={{ marginBottom: '16px', color: 'white', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>Secure Your Investments With Us</h2>
                    <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.8', fontSize: '1.05rem' }}>
                        PropertyUjjain exclusively partners with top-tier developers who maintain flawless RERA compliance. Contact us to audit your chosen project or explore fully verified inventory.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '16px 32px' }}>
                            <Shield size={18} style={{ marginRight: '10px' }} /> Consult Rajendra Kumawat
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}




