import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, CheckCircle, MessageCircle, ChevronRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';

const faqs = [
    { q: 'What is the cost of building a house in Ujjain per sq ft?', a: 'House construction cost in Ujjain in 2026 ranges from ₹1,400–1,800/sqft for standard quality (basic finishing, local materials) to ₹2,200–2,800/sqft for premium quality (AAC blocks, vitrified tiles, modular kitchen, imported fittings). A 1,500 sqft 3BHK house typically costs ₹25–30 lakh for standard and ₹38–45 lakh for premium construction.' },
    { q: 'How long does it take to build a house in Ujjain?', a: 'Construction timeline in Ujjain: Foundation and structure  -  3–5 months. Brickwork and slabs  -  2–3 months. Electrical, plumbing and finishing  -  2–3 months. Total for a standard 3BHK (1,200–1,800 sqft): 8–14 months from land purchase to possession. Speed depends on weather, material availability, and design complexity.' },
    { q: 'Do I need building plan approval to construct a house in Ujjain?', a: 'Yes  -  all new construction in Ujjain requires building plan approval from Ujjain Municipal Corporation (UMC) or Ujjain Development Authority (UDA) before starting work. Required documents: land ownership papers, site plan, building design from a licensed architect, and fee payment. Building without approval invites demolition notices and legal complications.' },
    { q: 'Can you help with vastu-compliant home design in Ujjain?', a: 'Yes  -  we offer vastu-compliant floor plan design as standard across all our bungalow construction projects. Our architects are experienced in orienting the main entrance, kitchen, bedroom, and prayer room according to traditional vastu shastra principles without compromising on modern living standards.' },
    { q: 'Do you offer construction services outside Ujjain city?', a: 'Yes  -  we cover construction projects in Ujjain district including Badnagar, Tarana, Nagda, and surrounding areas. For outskirts and rural sites, we assess land access, water availability, and material logistics before confirming timelines. Call Rajendra Kumawat for site-specific guidance.' },
    { q: 'Are building materials more expensive in Ujjain compared to Indore?', a: 'Core materials like cement and steel are similarly priced across MP. However, premium finishing materials (imported marble, high-end sanitary ware) often incur a slight transport premium when sourced from Indore dealers. We secure bulk-rate pricing directly from local Ujjain and Indore distributors.' },
    { q: 'How is payment structured for a turnkey construction project?', a: 'Payments are strictly milestone-based. A typical schedule in Ujjain: 10% mobilization advance, 15% plinth level, 15% ground floor slab, 15% first floor slab, 20% brickwork & plaster, 15% flooring & electrical, 10% at final handover. You only pay as the building goes up.' },
    { q: 'Do contractors in Ujjain provide a structural warranty?', a: 'Reputed contractors like ours provide a comprehensive 1-year structural warranty post-handover, covering any settlement cracks, plumbing leakages, or electrical faults. Always insist on this clause in your written construction agreement.' },
    { q: 'What is the role of a structural engineer in house construction?', a: 'While an architect designs the look and layout, a structural engineer calculates the load-bearing requirements. They specify the exact grade of steel, concrete mix (e.g., M25), and column depths needed to ensure your Ujjain home is earthquake-resistant.' },
    { q: 'Is it better to hire labour on daily wage or give a complete contract?', a: 'Hiring daily wage labour requires you to be physically present at the site every day to procure materials and supervise work, which is highly inefficient for most professionals. A turnkey or labour-rate contract with a trusted builder ensures professional supervision and timeline guarantees.' }
];

const steps = [
    { num: '01', title: 'Site Selection & Land Purchase', desc: 'We help you find and secure the ideal plot in Ujjain  -  freehold, clear title, legal-verified.' },
    { num: '02', title: 'Design & Planning', desc: 'Our architects create bespoke bungalow designs tailored to your lifestyle, budget and vastu.' },
    { num: '03', title: 'Material Procurement', desc: 'Premium-grade materials sourced directly  -  AAC blocks, TMT steel, vitrified tiles, German hardware.' },
    { num: '04', title: 'Construction Execution', desc: 'Skilled civil engineers and workers with strict quality checkpoints at every stage of construction.' },
    { num: '05', title: 'Interior & Finishing', desc: 'Premium interiors, modular kitchens, and luxury finishing  -  delivered on time within budget.' },
    { num: '06', title: 'Handover & After-Service', desc: 'Full handover documentation, site inspection, and 1-year structural warranty post-completion.' },
];

const whyUs = [
    '100% Bespoke designs  -  no two homes are the same',
    'Premium imported materials at transparent costs',
    'RERA-compliant construction process',
    'Vastu-compliant floor plan options',
    'Fixed cost contracts  -  no hidden charges',
    'Timeline guarantees with penalty clauses',
    'Direct supervision by Rajendra Kumawat',
    'Post-construction 1-year warranty',
];

const materials = [
    { cat: 'Cement (Per Bag)', items: 'UltraTech, Ambuja, ACC (₹380 – ₹500)' },
    { cat: 'Steel (TMT 550D per kg)', items: 'TATA Tiscon, Jindal Panther (₹55 – ₹65)' },
    { cat: 'Bricks (Per pc)', items: 'Red First Class Solid, Fly Ash (₹6 – ₹8)' },
    { cat: 'River Sand (Per cft)', items: 'Narmada Sand (₹40 – ₹60)' },
    { cat: 'M-Sand (Per cft)', items: 'Crusher Dust / M-Sand (₹25 – ₹40)' },
    { cat: 'Structure Base', items: 'AAC Blocks, M20/M25 Grade Ready-Mix Concrete' },
];

const costEstimates = [
    { type: 'Class C (Standard)', rate: '₹1,400–1,600/sqft', size: '1,000 sqft base', cost: '₹14L–16L', features: 'Ceramic Tiles, Flush Doors, Standard PVC, Basic Wiring' },
    { type: 'Class B (Premium)', rate: '₹1,800–2,300/sqft', size: '1,500 sqft base', cost: '₹27L–34.5L', features: 'Vitrified Tiles, Sal Wood, Parryware/Hindware, UPVC Windows' },
    { type: 'Class A (Luxury)', rate: '₹2,600+/sqft', size: '2,500 sqft base', cost: '₹65L+', features: 'Italian Marble, Teak Wood, Jaquar/Kohler, Advanced Automation' },
];

export default function ConstructionServices() {
    return (
        <>
            <SEOHead
                title="House Construction Services in Ujjain  -  Bungalow Building Cost 2026"
                description="Premium house & bungalow construction in Ujjain from ₹1,400/sqft. Complete project management by Rajendra Kumawat  -  design, materials, build, handover. Call +91 98266 44597."
                canonicalUrl="/construction-services-ujjain"
                keywords="house construction ujjain, bungalow construction ujjain, home builder ujjain, civil contractor ujjain, construction cost ujjain, house construction cost per sqft ujjain 2026"
                breadcrumbs={[
                    { name: 'Home', url: '/' },
                    { name: 'Construction Services', url: '/construction-services-ujjain' },
                ]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero */}
            <section style={{
                background: 'linear-gradient(160deg, rgba(5,5,16,0.85) 0%, rgba(10,10,26,0.7) 100%), url("https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop") center/cover no-repeat',
                padding: 'clamp(60px,10vw,120px) 0', borderBottom: '1px solid var(--border)',
            }}>
                <div className="container">
                    <div style={{ maxWidth: '780px' }}>
                        <nav aria-label="Breadcrumb" style={{ marginBottom: '16px', fontSize: '0.82rem', color: '#64748b' }}>
                            <Link to="/" style={{ color: '#64748b', textDecoration: 'none' }}>Home</Link>
                            <ChevronRight size={12} style={{ margin: '0 4px', display: 'inline' }} />
                            <span style={{ color: 'var(--accent)' }}>Construction Services</span>
                        </nav>
                        <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>BESPOKE · PREMIUM · ON-TIME · FROM ₹1,400/SQFT</p>
                        <h1 style={{ color: 'white', marginBottom: '16px' }}>House Construction in <span style={{ color: 'var(--accent)' }}>Ujjain</span></h1>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        
                        <p style={{ color: '#94a3b8', lineHeight: '1.9', fontSize: 'clamp(0.95rem,2vw,1.15rem)', marginBottom: '28px', maxWidth: '620px' }}>
                            From site selection to luxury bungalow handover  -  complete construction management with premium materials and expert craftsmanship. Personally overseen by <strong style={{ color: 'white' }}>Rajendra Kumawat</strong>, Ujjain\'s trusted real estate and construction advisor.
                        </p>
                        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                            <a href="tel:+919826644597" className="btn btn-primary">
                                <Phone size={17} style={{ marginRight: '8px' }} /> Start a Project
                            </a>
                            <a href="https://wa.me/919826644597?text=I%20want%20to%20build%20a%20house%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
                                <MessageCircle size={17} style={{ marginRight: '8px' }} /> Get a Quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ background: 'rgba(212,175,55,0.05)', borderBottom: '1px solid var(--border)', padding: '20px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '12px', textAlign: 'center' }}>
                        {[
                            { val: '₹1,400', label: 'Starting Per Sq ft' },
                            { val: '8–14', label: 'Months Avg Timeline' },
                            { val: '100+', label: 'Projects Completed' },
                            { val: '1 Year', label: 'Structural Warranty' },
                        ].map(s => (
                            <div key={s.label} style={{ padding: '12px' }}>
                                <div style={{ fontSize: 'clamp(1.1rem,2.5vw,1.5rem)', fontWeight: '800', color: 'var(--accent)', marginBottom: '4px' }}>{s.val}</div>
                                <div style={{ fontSize: '0.76rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Steps */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '52px' }}>
                        <h2>Construction Process</h2>
                        <div className="accent-line" style={{ margin: '14px auto' }} />
                        <p className="text-muted">End-to-end construction management from day zero to handover</p>
                    </header>
                    <div className="grid grid-cols-3" style={{ gap: '24px' }}>
                        {steps.map((step, idx) => (
                            <div key={idx} className="card">
                                <div className="card-body">
                                    <div style={{ fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: '900', color: 'rgba(212,175,55,0.15)', fontFamily: "'Cinzel', serif", marginBottom: '8px', lineHeight: 1 }}>
                                        {step.num}
                                    </div>
                                    <h3 style={{ fontSize: 'clamp(0.95rem,2vw,1.1rem)', marginBottom: '10px' }}>{step.title}</h3>
                                    <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '0.92rem' }}>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Materials */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2>Premium Materials We Use</h2>
                        <div className="accent-line" style={{ margin: '14px auto' }} />
                    </header>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.85rem,1.8vw,0.95rem)' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    {['Category', 'Materials & Brands'].map(h => (
                                        <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {materials.map((m, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                                        <td style={{ padding: '14px 16px', color: 'var(--accent)', fontWeight: '600' }}>{m.cat}</td>
                                        <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>{m.items}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Why choose us */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div className="grid grid-cols-2" style={{ gap: '40px', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ marginBottom: '14px' }}>Why Build with PropertyUjjain</h2>
                            <div className="accent-line" style={{ marginBottom: '28px' }} />
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none' }}>
                                {whyUs.map((item, idx) => (
                                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                        <CheckCircle size={16} color="#22c55e" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div className="card-body" style={{ padding: '40px 28px' }}>
                                <h3 style={{ marginBottom: '8px' }}>Start Building Today</h3>
                                <p className="text-muted" style={{ marginBottom: '28px', lineHeight: '1.7', fontSize: '0.95rem' }}>
                                    Get a free consultation and cost estimate for your dream bungalow in Ujjain.
                                </p>
                                <a href="tel:+919826644597" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '12px' }}>
                                    <Phone size={17} aria-hidden="true" style={{ marginRight: '8px' }} /> Call Rajendra Kumawat
                                </a>
                                <a href="https://wa.me/919826644597?text=I%20want%20to%20build%20a%20bungalow%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                                    💬 WhatsApp for Quote
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Cost Estimates */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>House Construction Cost in Ujjain  -  2026 Estimates</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '560px', margin: '0 auto 32px', fontSize: '0.9rem' }}>
                        All-inclusive construction rates for Ujjain city  -  covering civil, electrical, plumbing, flooring, and finishing.
                    </p>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.1)' }}>
                                    {['Package', 'Rate / Sq ft', 'Typical Size', 'Total Budget', 'Includes'].map(h => (
                                        <th key={h} style={{ padding: '11px 14px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.79rem', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {costEstimates.map((c, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid var(--border)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                                        <td style={{ padding: '10px 14px', fontWeight: '700', color: 'white' }}>{c.type}</td>
                                        <td style={{ padding: '10px 14px', color: 'var(--accent)', fontWeight: '700' }}>{c.rate}</td>
                                        <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{c.size}</td>
                                        <td style={{ padding: '10px 14px', color: '#22c55e', fontWeight: '700' }}>{c.cost}</td>
                                        <td style={{ padding: '10px 14px', color: '#94a3b8', fontSize: '0.82rem' }}>{c.features}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.78rem', marginTop: '10px' }}>
                        * Estimates for Ujjain 2026. Actual cost varies by design complexity, floor count, site accessibility. Call for free site-specific quote.
                    </p>
                </div>
            </section>

            
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                            heading="Market Insights: House Construction Costs & Timelines in Ujjain 2026"
                            content="Building a house in Ujjain requires navigating UDA approvals, local labour dynamics, and material procurement. Engaging a reputed turnkey contractor led by Rajendra Kumawat ensures premium quality delivery within ₹1,400 to ₹2,800 per sqft and guarantees project handover within 8 to 14 months depending on specifications."
                            keyFacts={[
                                "Cost Range: ₹1,400/sqft (Basic) to ₹2,800+/sqft (Premium Luxury)",
                                "Average Timeline: 8-14 months for a standard G+1 Bungalow",
                                "Mandatory Approvals: UDA or UMC Building Plan Sanction (T&CP)",
                                "Key Value Add: Vastu-compliant architecture & milestone-based transparent payments"
                            ]}
                        />
                </div>
            </section>
            {/* FAQ */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container" style={{ maxWidth: '820px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  House Construction in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
        </>
    );
}




