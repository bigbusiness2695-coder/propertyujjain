import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, TrendingUp, Shield, Award, CheckCircle, ChevronRight, FileText } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';

const sellingSteps = [
    { step: '01', title: 'Free Property Valuation', text: 'Call or WhatsApp Rajendra Kumawat. He does a free, no-obligation market valuation of your property in Ujjain based on current rates, location, and condition.' },
    { step: '02', title: 'Document Verification', text: 'Our team verifies your title deed, mutation, encumbrance certificate, and tax receipts to ensure your property is ready for sale without legal complications.' },
    { step: '03', title: 'Targeted Buyer Matching', text: 'Your property is matched with our database of 1,200+ qualified buyers. We approach only genuinely interested buyers  -  no time-wasters.' },
    { step: '04', title: 'Site Visits & Negotiations', text: 'We manage all site visits and buyer negotiations professionally on your behalf, ensuring you receive maximum value under the best terms.' },
    { step: '05', title: 'Registration & Handover', text: "From drafting the sale agreement to registration in Ujjain Sub-Registrar\'s office  -  we handle the complete documentation and legal process." },
];

const whyChooseUs = [
    { icon: <TrendingUp size={32} color="var(--accent)" />, title: 'Maximised Valuation', text: 'We use current market data, area comparables, and 15+ years of Ujjain expertise to price your property at its peak value  -  not below market.' },
    { icon: <Shield size={32} color="var(--accent)" />, title: 'Verified Buyer Network', text: 'Our database has 1,200+ verified, active buyers looking for property in Ujjain. We match your property directly to serious buyers only.' },
    { icon: <Award size={32} color="var(--accent)" />, title: 'End-to-End Support', text: 'From valuation to registration  -  we manage the entire process. No surprises, no delays. Full transparency at every step.' },
    { icon: <FileText size={32} color="var(--accent)" />, title: 'Legal Documentation', text: 'Expert handling of sale deed, mutation transfer, TDS filing, capital gains calculation and registration  -  all under one roof.' },
];

const propertyTypes = [
    { icon: '🌄', label: 'Sell Plot', desc: 'Residential or NA plot in any area of Ujjain', link: '/sell-plot-in-ujjain' },
    { icon: '🏡', label: 'Sell House', desc: 'Independent house, bungalow or villa sale', link: '/sell-house-in-ujjain' },
    { icon: '🏢', label: 'Sell Flat', desc: '1BHK, 2BHK or 3BHK apartment listing', link: '/property-for-sale-ujjain' },
    { icon: '🏪', label: 'Sell Commercial', desc: 'Shop, office, warehouse or hospitality asset', link: '/sell-commercial-property-in-ujjain' },
];

const faqs = [
    {
        q: 'How long does it take to sell a property in Ujjain?',
        a: 'Most well-priced properties in Ujjain sell within 30 to 60 days. Properties in high-demand areas like Nanakheda, Freeganj, and the Mahakal corridor can sell faster  -  sometimes in 2 to 3 weeks. The biggest factors are accurate pricing, clear legal documents, and the right buyer network. Overpriced listings typically sit unsold for 6+ months and eventually sell below market value. Rajendra Kumawat provides a data-driven market valuation on day one to ensure your property is priced right from the start.'
    },
    {
        q: 'What is the brokerage or commission for selling property in Ujjain?',
        a: 'The standard real estate brokerage in Ujjain is 1% to 2% of the final registered sale value. This fee is charged only on successful completion of the sale  -  there are no upfront listing fees or marketing charges. This makes professional representation risk-free for the seller, and given that we typically achieve 5–8% higher sale prices than self-managed listings, the net financial benefit is clearly positive.'
    },
    {
        q: 'What documents do I need to sell my property in Ujjain?',
        a: 'The core documents required are: (1) Original Sale Deed registered in your name, (2) Municipal Mutation/Namantaran in your name, (3) Property tax receipts showing no dues, (4) Encumbrance Certificate (EC) showing no loans on the property, (5) If bought on loan  -  bank NOC confirming full repayment, (6) For housing society flats  -  NOC from the Residents Welfare Association. Our team reviews all documents beforehand to ensure a smooth registration.'
    },
    {
        q: 'Do I need to pay capital gains tax when selling property in Ujjain?',
        a: 'Yes. If you sell within 24 months of purchase, the profit is Short-Term Capital Gain (STCG) taxed at your income tax slab rate. If you hold for more than 2 years, it becomes Long-Term Capital Gain (LTCG) taxed at 20% with inflation indexation benefit. Under Section 54 of the Income Tax Act, you can reinvest the gains into another residential property within 2 years to legally avoid LTCG tax. We recommend consulting a CA for tax planning specific to your situation.'
    },
    {
        q: 'How do I get the best price for my property in Ujjain?',
        a: 'Three factors drive a premium sale price: (1) Accurate launch price  -  properties priced within 3% of market reality attract multiple buyers and competitive offers; (2) Legal readiness  -  buyers pay a premium when all documents are clean, saving them time and legal risk; (3) Property presentation  -  basic repairs, fresh paint, and clean interiors make a strong first impression. Rajendra Kumawat handles the pricing strategy and buyer negotiation so you focus on your next move.'
    },
    {
        q: 'Is it safe to list my property online in Ujjain?',
        a: 'Listing on public portals exposes your personal number to thousands of unverified callers, brokers, and spam. Our approach is different  -  your property is shown only to pre-qualified buyers from our private network of 1,200+ active purchasers. We verify each buyer\'s budget and intent before arranging any site visit, ensuring your privacy and time are protected throughout.'
    },
    {
        q: 'Can I sell a property that is currently rented out?',
        a: 'Yes, and a rented property can actually fetch a higher price if sold to an investor seeking immediate rental income. If the buyer plans to self-occupy, you\'ll need to provide a 30 to 90-day notice to vacate as per the rent agreement. We recommend signing the Sale Agreement (Bayana) simultaneously with issuing the vacancy notice, so the property is empty by registration day.'
    },
    {
        q: 'How is the final payment structured during a sale in Ujjain?',
        a: 'The standard process is: (1) Buyer pays 10–20% as advance (Token/Bayana) at signing of the Agreement to Sell, (2) The agreement sets the final price and registration deadline (usually 30–60 days), (3) The remaining 80–90% is paid by Demand Draft or RTGS on the day of Sub-Registrar registration. We enforce a firm policy  -  the seller does not sign the final deed until the full payment is confirmed in hand.'
    },
    {
        q: 'Do you help buyers arrange financing for purchasing my property?',
        a: 'Yes. About 60–70% of buyers in Ujjain use home loans. If a buyer\'s loan falls through, your sale collapses. We pre-screen every buyer\'s loan eligibility before they sign a Bayana, and work directly with SBI, HDFC, and Axis Bank to ensure smooth and timely fund disbursement for your transaction.'
    },
    {
        q: 'What role does Rajendra Kumawat play in the sale process?',
        a: 'Rajendra Kumawat manages the entire process: free market valuation, document verification, matching with the right buyer from 1,200+ contacts, negotiating on your behalf using real market data, coordinating site visits, and handling registration paperwork at the Sub-Registrar office. His 15 years and 500+ completed transactions in Ujjain mean you get an advisor who knows the local market, local buyers, and local processes inside out.'
    }
];

export default function Sell() {
    return (
        <>
            <SEOHead
                title="Sell Property in Ujjain  -  Get Maximum Value | Rajendra Kumawat"
                description="List and sell your property in Ujjain with Ujjain\'s most trusted real estate advisor Rajendra Kumawat. Free valuation, verified buyers, complete documentation. Plots, houses, flats & commercial. Call +91 98266 44597."
                canonicalUrl="/sell-property-ujjain"
                keywords="sell property in ujjain, sell plot ujjain, sell house ujjain, property dealer ujjain, property broker ujjain, sell land ujjain, best price property ujjain, property valuation ujjain"
                breadcrumbs={[
                    { name: 'Home', url: '/' },
                    { name: 'Sell Property', url: '/sell-property-ujjain' },
                ]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', color: 'white', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <nav aria-label="Breadcrumb" style={{ marginBottom: '16px', fontSize: '0.82rem', color: '#64748b' }}>
                        <Link to="/" style={{ color: '#64748b', textDecoration: 'none' }}>Home</Link>
                        <ChevronRight size={12} style={{ margin: '0 4px', display: 'inline' }} />
                        <span style={{ color: 'var(--accent)' }}>Sell Property</span>
                    </nav>
                    <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
                        FREE VALUATION · VERIFIED BUYERS · END-TO-END SUPPORT
                    </p>
                    <h1 style={{ color: 'white', marginBottom: '16px' }}>
                        Sell Your Property in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '16px auto 24px' }} />

                    <p style={{ fontSize: 'clamp(0.97rem,2vw,1.15rem)', color: '#94a3b8', maxWidth: '680px', margin: '0 auto 28px', lineHeight: '1.85' }}>
                        Get the maximum price for your property in Ujjain. <strong style={{ color: 'white' }}>Rajendra Kumawat</strong> connects you with serious, verified buyers  -  with full legal support from valuation to registration. No upfront charges.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '14px 36px' }}>
                            <Phone size={18} style={{ marginRight: '8px' }} /> Free Valuation Call
                        </a>
                        <a href="https://wa.me/919826644597?text=I%20want%20to%20sell%20my%20property%20in%20Ujjain" className="btn btn-outline" style={{ color: '#25D366', borderColor: '#25D366', padding: '14px 36px' }}>
                            <MessageCircle size={18} style={{ marginRight: '8px' }} /> WhatsApp Details
                        </a>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ background: 'rgba(212,175,55,0.05)', borderBottom: '1px solid var(--border)', padding: '20px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '12px', textAlign: 'center' }}>
                        {[
                            { val: '1,200+', label: 'Verified Buyers' },
                            { val: '30–90', label: 'Days Avg Sale Time' },
                            { val: '15+', label: 'Years in Ujjain' },
                            { val: '500+', label: 'Properties Sold' },
                        ].map(s => (
                            <div key={s.label} style={{ padding: '12px' }}>
                                <div style={{ fontSize: 'clamp(1.2rem,2.5vw,1.6rem)', fontWeight: '800', color: 'var(--accent)', marginBottom: '4px' }}>{s.val}</div>
                                <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Property Types to Sell */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>What Can You Sell With Us?</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div className="grid grid-cols-4">
                        {propertyTypes.map((pt, i) => (
                            <Link key={i} to={pt.link} className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
                                <div className="card-body" style={{ padding: '24px 16px' }}>
                                    <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '12px' }}>{pt.icon}</span>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>{pt.label}</h3>
                                    <p style={{ color: '#94a3b8', fontSize: '0.83rem', margin: 0 }}>{pt.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Why Sell With Rajendra Kumawat?</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                        {whyChooseUs.map((item, i) => (
                            <div key={i} className="card">
                                <div className="card-body" style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                                    <div style={{ flexShrink: 0 }}>{item.icon}</div>
                                    <div>
                                        <h3 style={{ fontSize: '1.05rem', marginBottom: '10px' }}>{item.title}</h3>
                                        <p style={{ color: '#94a3b8', lineHeight: '1.7', margin: 0, fontSize: '0.9rem' }}>{item.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Selling Process */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '820px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Our 5-Step Property Selling Process in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {sellingSteps.map((s, i) => (
                            <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                <div className="card-body" style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', padding: '20px' }}>
                                    <span style={{ background: 'var(--accent)', color: '#0a0a1a', borderRadius: '8px', padding: '6px 10px', fontWeight: '800', fontSize: '0.85rem', flexShrink: 0, fontFamily: "'Cinzel',serif" }}>{s.step}</span>
                                    <div>
                                        <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>{s.title}</h3>
                                        <p style={{ color: '#94a3b8', lineHeight: '1.7', margin: 0, fontSize: '0.9rem' }}>{s.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Documents Needed */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container" style={{ maxWidth: '720px', textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '12px' }}>Documents Needed to Sell Property in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 28px' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '12px', textAlign: 'left' }}>
                        {[
                            'Original Sale Deed in seller\'s name',
                            'Mutation (Namantaran) Certificate  -  UMC',
                            'Latest Property Tax Paid Receipts',
                            'Encumbrance Certificate (12–15 years)',
                            'Aadhar + PAN Card of all owners',
                            'Bank NOC (if property is mortgaged)',
                            'Society NOC (if apartment/flat)',
                            'Building Plan Approval (for house/flat)',
                        ].map((doc, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#cbd5e1', fontSize: '0.88rem', padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                                <CheckCircle size={14} color="#22c55e" style={{ flexShrink: 0 }} />
                                {doc}
                            </div>
                        ))}
                    </div>
                    <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '16px' }}>
                        Don\'t have all documents? <strong style={{ color: 'var(--accent)' }}>We help you compile them.</strong> Call Rajendra Kumawat for free document guidance.
                    </p>
                </div>
            </section>


            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading="Market Insights: Selling Property in Ujjain Data 2026"
                        content="Working with a top local expert like Rajendra Kumawat reduces the average Ujjain property time-on-market from 120 days to 30-45 days, while maximizing sale price through accurate data-driven CMAs and access to an exclusive network of 1,200+ verified investors."
                        keyFacts={[
                            "Average Closing Time: 30-45 Days for correctly priced properties",
                            "Services Provided: Free Valuation, Buyer Vetting, Legal Documentation, Negotiation",
                            "Brokerage Model: Performance-based, no upfront listing fees",
                            "Target Audience: End-users, local investors, and high-net-worth NRIs"
                        ]}
                    />
                </div>
            </section>
            {/* FAQ */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '820px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Selling Property in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {faqs.map((faq, i) => (
                            <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                <div className="card-body" style={{ padding: 'clamp(14px,2vw,22px)' }}>
                                    <h3 style={{ fontSize: '0.98rem', marginBottom: '10px', color: 'white' }}>{faq.q}</h3>
                                    <p style={{ color: '#94a3b8', lineHeight: '1.75', margin: 0, fontSize: '0.9rem' }}>{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="section" style={{ background: 'var(--surface) ', textAlign: 'center' }}>
                <div className="container" style={{ maxWidth: '700px' }}>
                    <h2 style={{ fontFamily: "'Cinzel', serif", marginBottom: '16px' }}>Ready to Sell Your Property in Ujjain?</h2>
                    <div className="accent-line" style={{ margin: '0 auto 20px' }} />
                    <p style={{ fontSize: '1.05rem', color: '#94a3b8', marginBottom: '32px', lineHeight: '1.8' }}>
                        Send your property details to Rajendra Kumawat and get a free valuation callback within 24 hours. No obligation, no upfront fees.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '16px 42px' }}>
                            <Phone size={18} style={{ marginRight: '10px' }} /> Call for Free Valuation
                        </a>
                        <a href="https://wa.me/919826644597?text=I%20want%20to%20sell%20my%20property%20in%20Ujjain" className="btn btn-outline" style={{ padding: '16px 40px', color: 'white', borderColor: 'var(--accent)' }}>
                            <MessageCircle size={18} style={{ marginRight: '10px' }} /> WhatsApp Property Details
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}




