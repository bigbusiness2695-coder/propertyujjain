import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Award, Shield, Star, MessageCircle, CheckCircle, MapPin, TrendingUp, ChevronRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';

const services = [
    { icon: '🏠', title: 'Residential Property Sales', desc: 'Expert guidance for buying and selling houses, bungalows, villas and independent homes across all major areas in Ujjain. Prices from ₹22L to ₹3Cr+.' },
    { icon: '🌄', title: 'Plot & Land Transactions', desc: 'Freehold residential and NA commercial plot purchases with full legal verification  -  title search, mutation, diversion certificate, and encumbrance check.' },
    { icon: '🏢', title: 'Flat & Apartment Deals', desc: 'RERA-verified 1BHK, 2BHK and 3BHK flat transactions in Nanakheda, Indore Road, Dewas Road and Freeganj. Loan-eligible properties only.' },
    { icon: '🏪', title: 'Commercial Property', desc: 'Shops, showrooms, offices, warehouses and hospitality assets in Freeganj, Tower Chowk, Mahakal Area and industrial corridors.' },
    { icon: '📋', title: 'Legal Documentation Support', desc: 'Complete assistance with sale deed drafting, registry, mutation, encumbrance certificate, TDS filing, and stamp duty calculation at Ujjain Sub-Registrar office.' },
    { icon: '💰', title: 'Free Property Valuation', desc: 'Accurate, data-driven market valuation for any property in Ujjain  -  for selling, loan against property, legal disputes, or investment benchmarking. 100% free.' },
    { icon: '📊', title: 'Investment Advisory', desc: 'Personalised real estate investment strategy for Ujjain  -  area selection, budget allocation, entry timing, and Simhastha 2028 growth corridor identification.' },
    { icon: '🔑', title: 'Rental Property Management', desc: 'Tenant finding, rent agreements, deposit handling, and property maintenance coordination for landlords based inside or outside Ujjain.' },
    { icon: '🏗', title: 'New Project Consultation', desc: 'RERA status, builder track record, legal title, delivery timelines, and payment plan analysis for all new residential and commercial projects in Ujjain.' },
];

const areasCovered = [
    { area: 'Nanakheda', type: 'Premium Residential', rate: '₹3,200–4,500/sqft' },
    { area: 'Freeganj', type: 'Commercial + Residential', rate: '₹2,800–3,800/sqft' },
    { area: 'Mahakal Area', type: 'Ultra-Premium', rate: '₹3,500–5,200/sqft' },
    { area: 'Indore Road', type: 'Growth Corridor', rate: '₹2,500–3,500/sqft' },
    { area: 'Dewas Road', type: 'Industrial + Colony', rate: '₹2,200–3,200/sqft' },
    { area: 'Sethi Nagar', type: 'Residential', rate: '₹2,600–3,600/sqft' },
    { area: 'Rishi Nagar', type: 'Residential Colony', rate: '₹2,400–3,400/sqft' },
    { area: 'Agar Road', type: 'Affordable + Future Growth', rate: '₹1,600–2,600/sqft' },
    { area: 'Nagziri', type: 'Budget Residential', rate: '₹1,400–2,200/sqft' },
    { area: 'Vasant Vihar', type: 'Mid-Segment Colony', rate: '₹2,000–2,800/sqft' },
];

const faqs = [
    {
        q: 'Who is the top property dealer in Ujjain?',
        a: 'Rajendra Kumawat, founder of PropertyUjjain, is one of the most experienced and trusted property advisors in Ujjain with over 15 years in the market and more than 500 verified transactions. He works with first-time buyers, NRI investors, and families looking for residential or commercial property across all major areas of Ujjain. His focus is on legal transparency and thorough title verification for every deal.'
    },
    {
        q: 'What is the brokerage fee for buying or selling property in Ujjain?',
        a: 'Standard brokerage in Ujjain is 1–2% of the transaction value, typically split between buyer and seller at 1% each. PropertyUjjain agrees on the exact fee in writing before any site visits or listing activity begins. The brokerage covers legal verification, price negotiation, documentation support, and coordination at the Sub-Registrar\'s office  -  not just the property introduction.'
    },
    {
        q: 'Can you help me find property in any area of Ujjain?',
        a: 'Yes. We have active inventory and verified listings across all major areas of Ujjain, including Nanakheda, Vasant Vihar, Sethi Nagar, Freeganj, Mahakal Area, Indore Road, Dewas Road, and Agar Road. Whether you are looking for a residential plot, independent house, flat, or commercial property, we can shortlist options that match your budget and requirements within 24 hours.'
    },
    {
        q: 'Do you help with home loans for property purchase in Ujjain?',
        a: 'Yes. We assist buyers with home loan applications by helping with eligibility assessment, document preparation, and coordinating with the bank\'s legal and valuation teams. We work with SBI, HDFC, ICICI, and Axis Bank, among others. Because all our listed properties are pre-verified for clear title and RERA compliance where applicable, the loan approval process is generally faster.'
    },
    {
        q: 'How do I verify if a property dealer in Ujjain is legitimate?',
        a: 'A reliable dealer will have a physical office, be willing to share references from recent clients, and proactively discuss legal documents like Title Search reports, Encumbrance Certificates, and MP Bhulekh records. Transparency about the brokerage fee from the first conversation is also a good sign. Be cautious of dealers who downplay legal checks, pressure you to decide quickly, or are reluctant to put terms in writing.'
    },
    {
        q: 'Can you help NRI investors buy property in Ujjain?',
        a: 'Yes. We regularly assist NRI buyers who cannot be present in Ujjain. We conduct detailed video call site tours via WhatsApp or Zoom, handle all RBI and FEMA compliance documentation for NRI property purchases, and coordinate fund transfers through NRE/NRO accounts. If the buyer cannot travel for registration, we help arrange an embassy-attested Power of Attorney so the sale deed can be registered without their physical presence.'
    },
    {
        q: 'What is the role of a property dealer during the registry process?',
        a: 'A good dealer is actively involved throughout registration  -  not just at the time of introduction. They coordinate with lawyers to draft the Sale Deed, calculate the correct stamp duty and registration fees, help generate government e-challans, and accompany the buyer and seller to the Sub-Registrar\'s office. They also ensure the demand drafts are in order and that all required witnesses and documents are present on the day of registration.'
    },
    {
        q: 'Do you handle commercial property transactions as well?',
        a: 'Yes. We handle commercial transactions including retail shops, showrooms, office spaces, warehouses, and commercial plots across Ujjain. Key areas include Freeganj for high-footfall retail, Nanakheda for offices, Dewas Road for warehousing and industrial use, and plots near the Mahakal Lok corridor for hospitality. Commercial deals involve additional due diligence on FAR limits, utility connections, and GST compliance, which our team manages as part of the transaction.'
    },
    {
        q: 'Why should I use a property dealer instead of buying directly?',
        a: 'A professional dealer helps you avoid common risks in the Ujjain market  -  forged title deeds, undisclosed mortgages, and buildings with unapproved plans. They also bring negotiation experience and access to comparable sale data, which can save you more than the brokerage cost. For buyers unfamiliar with local registration procedures, having an experienced dealer present at the Sub-Registrar\'s office also prevents procedural errors that can delay or void a transaction.'
    },
    {
        q: 'Do property dealers in Ujjain provide valuation services?',
        a: 'Yes. Rajendra Kumawat provides free property valuations based on a Comparative Market Analysis  -  cross-referencing recent registered sale prices for similar properties in the same locality, government Collector Guideline Rates, and the condition and age of the structure. This is useful whether you are selling, applying for a loan against property, or resolving an inheritance dispute that requires a formal valuation.'
    }
];

const process = [
    { step: '1', title: 'Share Your Requirement', text: 'Call or WhatsApp Rajendra Kumawat with your budget, preferred area, property type (plot/house/flat/commercial), and must-have features.' },
    { step: '2', title: 'Get Verified Shortlist in 24 Hours', text: 'Receive 3–5 curated options matching your exact criteria  -  all verified for legal title, RERA status, and market-rate pricing.' },
    { step: '3', title: 'Guided Site Visits', text: 'We personally accompany you on site visits, highlighting strengths, risks, and neighbourhood factors you would not notice on your own.' },
    { step: '4', title: 'Full Legal Due Diligence', text: 'Title search, encumbrance certificate, mutation records, building plan approval, and tax receipt verification  -  all checked before you commit.' },
    { step: '5', title: 'Registration & Handover', text: 'Complete documentation for sale deed, stamp duty, Sub-Registrar registration, and mutation transfer  -  managed from start to finish.' },
];

export default function PropertyDealers() {
    return (
        <>
            <SEOHead
                title="Property Dealers in Ujjain  -  Rajendra Kumawat | Trusted Real Estate 2026"
                description="Best property dealers in Ujjain. Rajendra Kumawat  -  15+ years, 500+ transactions. Expert real estate services for buying, selling, legal support & free valuation across all Ujjain areas. Call +91 98266 44597."
                canonicalUrl="/property-dealers-ujjain"
                keywords="property dealers in ujjain, real estate agent ujjain, property broker ujjain, rajendra kumawat ujjain, property consultant ujjain, top property dealer ujjain, trusted property dealer ujjain"
                breadcrumbs={[
                    { name: 'Home', url: '/' },
                    { name: 'Property Dealers Ujjain', url: '/property-dealers-ujjain' },
                ]}
            />
            <SchemaMarkup type="LocalBusiness" />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <nav aria-label="Breadcrumb" style={{ marginBottom: '20px', fontSize: '0.82rem', color: '#64748b' }}>
                        <Link to="/" style={{ color: '#64748b', textDecoration: 'none' }}>Home</Link>
                        <ChevronRight size={12} style={{ margin: '0 4px', display: 'inline' }} />
                        <span style={{ color: 'var(--accent)' }}>Property Dealers Ujjain</span>
                    </nav>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', alignItems: 'center' }}>
                        <div style={{ flex: '1', minWidth: '280px' }}>
                            <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
                                TRUSTED · VERIFIED · 15+ YEARS IN UJJAIN
                            </p>
                            <h1 style={{ color: 'white', marginBottom: '16px' }}>
                                Property Dealers in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                            </h1>
                            <div className="accent-line" style={{ marginBottom: '24px' }} />
                            
                            <p style={{ color: '#94a3b8', lineHeight: '1.9', fontSize: 'clamp(0.95rem,2vw,1.1rem)', marginBottom: '20px', maxWidth: '580px' }}>
                                PropertyUjjain is led by <strong style={{ color: 'white' }}>Rajendra Kumawat</strong>  -  Ujjain\'s most trusted real estate broker with <strong style={{ color: 'white' }}>15+ years experience</strong> and <strong style={{ color: 'white' }}>500+ verified transactions</strong>. We specialise in transparent, legally secure property deals across all areas of Ujjain.
                            </p>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', listStyle: 'none', marginBottom: '28px' }}>
                                {['Free property valuation  -  no hidden charges', 'End-to-end legal documentation support', 'Access to 1,200+ verified buyer and seller network', 'Covers all 15+ major areas of Ujjain', 'NRI buyer assistance via WhatsApp + video call'].map((pt, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#94a3b8', fontSize: '0.9rem' }}>
                                        <CheckCircle size={14} color="#22c55e" style={{ flexShrink: 0 }} /> {pt}
                                    </li>
                                ))}
                            </ul>
                            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                                <a href="tel:+919826644597" className="btn btn-primary">
                                    <Phone size={17} style={{ marginRight: '8px' }} /> +91 98266 44597
                                </a>
                                <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                                    <MessageCircle size={17} style={{ marginRight: '8px' }} /> WhatsApp Us
                                </a>
                            </div>
                        </div>

                        {/* Profile Card */}
                        <div className="card" style={{ minWidth: '260px', maxWidth: '300px', flex: '0 1 300px' }}>
                            <div style={{ padding: '32px 28px', textAlign: 'center' }}>
                                <div style={{ width: '88px', height: '88px', background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '2.2rem' }}>
                                    👨‍💼
                                </div>
                                <h2 style={{ fontSize: '1.2rem', margin: '0 0 4px' }}>Rajendra Kumawat</h2>
                                <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>Senior Property Advisor</p>
                                <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', marginBottom: '16px' }}>
                                    {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="#c9a961" color="#c9a961" />)}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.87rem', textAlign: 'left' }}>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#94a3b8' }}><Award size={14} color="var(--accent)" /> 15+ Years Experience</div>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#94a3b8' }}><Shield size={14} color="var(--accent)" /> 500+ Transactions Closed</div>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#94a3b8' }}><MapPin size={14} color="var(--accent)" /> Freeganj, Ujjain</div>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#94a3b8' }}><TrendingUp size={14} color="var(--accent)" /> All 15+ Ujjain Areas</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ background: 'rgba(212,175,55,0.05)', borderBottom: '1px solid var(--border)', padding: '20px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '12px', textAlign: 'center' }}>
                        {[
                            { val: '15+', label: 'Years in Ujjain' },
                            { val: '500+', label: 'Deals Closed' },
                            { val: '1,200+', label: 'Active Buyers' },
                            { val: '15+', label: 'Areas Covered' },
                            { val: '100%', label: 'Legal Verification' },
                        ].map(s => (
                            <div key={s.label} style={{ padding: '12px' }}>
                                <div style={{ fontSize: 'clamp(1.2rem,2.5vw,1.6rem)', fontWeight: '800', color: 'var(--accent)', marginBottom: '4px' }}>{s.val}</div>
                                <div style={{ fontSize: '0.76rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Real Estate Services We Offer in Ujjain</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '560px', margin: '0 auto 40px', fontSize: '0.92rem' }}>
                        From property search to registration  -  complete real estate services by Ujjain\'s most trusted property dealer.
                    </p>
                    <div className="grid grid-cols-3" style={{ gap: '18px' }}>
                        {services.map((s, i) => (
                            <div key={i} className="card" style={{ borderTop: '2px solid var(--accent)' }}>
                                <div className="card-body">
                                    <span style={{ fontSize: '2rem', display: 'block', marginBottom: '14px' }}>{s.icon}</span>
                                    <h3 style={{ fontSize: '0.98rem', marginBottom: '10px' }}>{s.title}</h3>
                                    <p style={{ color: '#94a3b8', lineHeight: '1.7', fontSize: '0.88rem', margin: 0 }}>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container" style={{ maxWidth: '820px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>How We Work  -  Property Buying Process in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {process.map((s, i) => (
                            <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                <div className="card-body" style={{ display: 'flex', gap: '18px', alignItems: 'flex-start', padding: '18px' }}>
                                    <span style={{ background: 'var(--accent)', color: '#0a0a1a', borderRadius: '8px', padding: '5px 10px', fontWeight: '800', fontSize: '0.9rem', flexShrink: 0 }}>Step {s.step}</span>
                                    <div>
                                        <h3 style={{ fontSize: '0.97rem', marginBottom: '6px' }}>{s.title}</h3>
                                        <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.65', margin: 0 }}>{s.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Areas Covered Table */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Areas We Cover in Ujjain</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '520px', margin: '0 auto 32px', fontSize: '0.9rem' }}>
                        We have active property listings and verified buyers across every major locality in Ujjain.
                    </p>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.1)' }}>
                                    {['Area', 'Locality Type', 'Avg Rate (sq ft)', 'View Properties'].map(h => (
                                        <th key={h} style={{ padding: '11px 16px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {areasCovered.map((r, i) => (
                                    <tr key={r.area} style={{ borderBottom: '1px solid var(--border)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                                        <td style={{ padding: '10px 16px', fontWeight: '600', color: 'white' }}>{r.area}</td>
                                        <td style={{ padding: '10px 16px', color: '#94a3b8' }}>{r.type}</td>
                                        <td style={{ padding: '10px 16px', color: 'var(--accent)', fontWeight: '600' }}>{r.rate}</td>
                                        <td style={{ padding: '10px 16px' }}>
                                            <Link to={`/areas/${r.area.toLowerCase().replace(' ', '-')}`} style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '600' }}>
                                                View →
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                                heading="Market Insights: Top Property Dealers in Ujjain 2026"
                                content="Rajendra Kumawat stands out as a premier property dealer in Ujjain, bringing over 15 years of deep local market expertise. Facilitating 500+ successful transactions, the focus remains on legal transparency, accurate valuations, and seamless registry execution."
                                keyFacts={[
                                    "Experience: Over 15 Years in Ujjain\'s Real Estate Market",
                                    "Track Record: 500+ Successfully Closed Transactions",
                                    "Core Services: Buy/Sell Advisory, Legal Verification, Home Loan Support",
                                    "Coverage: Comprehensive network across all 20+ Ujjain localities"
                                ]}
                            />
                </div>
            </section>
            {/* FAQ */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container" style={{ maxWidth: '820px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Property Dealers in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {faqs.map((faq, i) => (
                            <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                <div className="card-body" style={{ padding: 'clamp(14px,2vw,22px)' }}>
                                    <h3 style={{ fontSize: '0.97rem', marginBottom: '10px', color: 'white' }}>{faq.q}</h3>
                                    <p style={{ color: '#94a3b8', lineHeight: '1.75', margin: 0, fontSize: '0.9rem' }}>{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'var(--background)', textAlign: 'center' }}>
                <div className="container" style={{ maxWidth: '600px' }}>
                    <h2 style={{ marginBottom: '14px' }}>Talk to Ujjain\'s Best Property Dealer Today</h2>
                    <div className="accent-line" style={{ margin: '0 auto 20px' }} />
                    <p style={{ color: '#94a3b8', lineHeight: '1.8', marginBottom: '28px' }}>
                        Call or WhatsApp <strong style={{ color: 'white' }}>Rajendra Kumawat</strong>  -  free property advice, no obligation, no upfront fees.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary"><Phone size={16} style={{ marginRight: '8px' }} /> Call Now</a>
                        <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: '#25D366', borderColor: '#25D366' }}>
                            💬 WhatsApp Free Advice
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}




