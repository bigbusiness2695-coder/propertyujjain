import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle, TrendingUp, Shield, Award, ChevronRight, Target, MapPin, Zap } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';

const buyingGuide = [
    { step: '01', icon: Target, title: 'Define Your Requirement', text: 'Decide on property type (plot, house, flat, commercial), location priority (Nanakheda vs Agar Road), and budget range. Will you use a home loan or buy outright?' },
    { step: '02', icon: CheckCircle, title: 'Get Pre-Approved for Loan', text: 'Contact SBI, HDFC, or Axis Bank for pre-approval. Most banks approve 75-80% of property value. Pre-approval strengthens your negotiating position with sellers.' },
    { step: '03', icon: MapPin, title: 'Browse Verified Properties', text: 'Use PropertyUjjain.com to browse properties or post your requirement. All our listings have passed legal due diligence and title verification.' },
    { step: '04', icon: Zap, title: 'Schedule Site Visit', text: 'Visit the property with Rajendra Kumawat or our team. Check neighborhood, connectivity, property condition, and future infrastructure plans in the area.' },
    { step: '05', icon: TrendingUp, title: 'Negotiate & Lock Price', text: 'Use market data and comparables to negotiate the best price. We handle negotiations on your behalf using 15+ years of Ujjain market intelligence.' },
    { step: '06', icon: Award, title: 'Complete Legal Process', text: 'Sign the Bayana (token), execute Sale Agreement, obtain bank approval, and complete registration. We manage all documentation and timelines.' },
];

const whyChooseUs = [
    { icon: Shield, title: 'Legally Verified Properties', text: '15-point legal audit on every property. We verify 30-year title history, encumbrance certificates, and municipal clearances before recommending any asset.' },
    { icon: TrendingUp, title: 'Best Price Guarantee', text: 'Our data-driven approach identifies overpriced properties. We negotiate 5-8% discounts below asking price using comparable market analysis.' },
    { icon: Award, title: 'Expert Guidance', text: '15 years of Ujjain real estate expertise. Rajendra Kumawat has completed 500+ transactions and understands every micro-market in Ujjain.' },
    { icon: MessageCircle, title: 'Hassle-Free Process', text: 'We handle site visits, negotiations, legal documentation, bank coordination, and registration. You focus on making the decision.' },
];

const faqs = [
    { q: 'What is the best time to buy property in Ujjain?', a: 'January-February and August-September are ideal buying seasons. Prices are slightly softer, and fewer competing buyers mean better negotiation power. Avoid May-July (summer heat) and December-January (festive season).' },
    { q: 'How much should I budget for property purchase costs besides the property price?', a: 'Budget an additional 8.5%-10.5% beyond the property price. This includes stamp duty (5.5%-7.5%), registry (3%), and miscellaneous legal fees (0.5%-1%). For home loans, add 1-2% for bank processing fees and insurance.' },
    { q: 'Can I negotiate the property price in Ujjain?', a: 'Yes, absolutely. 10-15% discount from the asking price is typical if the property has been listed for 30+ days. Legal issues or renovation needs provide leverage for deeper discounts.' },
    { q: 'How do I check if a property has any legal issues?', a: 'We perform a 15-point legal audit: 30-year encumbrance certificate search, original deed verification, mutation status, tax compliance, and pending litigation check. Never buy without this verification.' },
    { q: 'What documents do I need to check before buying?', a: 'Core documents: (1) Original registered deed, (2) Encumbrance Certificate showing no loans, (3) 30-year title search, (4) Mutation in seller\' name, (5) Property tax receipts (no dues), (6) TNCP layout approval if applicable.' },
    { q: 'Can I take a home loan on NA (Non-Agricultural) plots in Ujjain?', a: 'Yes, most NA plots in TNCP-approved layouts are eligible for home loans. Agricultural land or plots without TNCP approval are not eligible for bank financing.' },
    { q: 'What is the home loan process in Ujjain?', a: 'Apply with your bank → Submit property documents → Bank verification → Valuation → Approval (7-14 days) → Fund disbursement on registration day. Pre-approval accelerates this by 50%.' },
    { q: 'Should I buy a ready plot or under-construction?', a: 'Ready plots are safer (no construction delays). Under-construction properties in RERA-approved projects offer 10-20% lower prices but carry delivery-timeline risk. Choose based on your timeline and risk tolerance.' },
    { q: 'What is the difference between RERA and non-RERA projects in Ujjain?', a: 'RERA projects have regulatory protection: guaranteed delivery timeline, buyer fund escrow account, and legal recourse. Non-RERA/private sales lack these protections but are often faster to close.' },
    { q: 'Is it safe to pay token/Bayana for a Ujjain property?', a: 'Yes, if the property is legally verified (our 15-point audit ensures this) and the Bayana is formalized into a registered Agreement to Sell within 10 days. Never pay Bayana without a formal agreement.' }
];

export default function Buy() {
    return (
        <>
            <SEOHead
                title="Buy Property in Ujjain  -  Complete Buyer Guide | PropertyUjjain.com"
                description="Complete property buying guide for Ujjain. Step-by-step process to buy plots, houses, flats & commercial property. Legal verification, home loans, negotiations. Call +91 98266 44597."
                canonicalUrl="/buy-property-ujjain"
                keywords="buy property ujjain, buy plot ujjain, buy house ujjain, property buying guide ujjain, home loan ujjain, property purchase ujjain"
                breadcrumbs={[
                    { name: 'Home', url: '/' },
                    { name: 'Buy Property', url: '/buy-property-ujjain' },
                ]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', color: 'white', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <nav aria-label="Breadcrumb" style={{ marginBottom: '16px', fontSize: '0.82rem', color: '#64748b' }}>
                        <Link to="/" style={{ color: '#64748b', textDecoration: 'none' }}>Home</Link>
                        <ChevronRight size={12} style={{ margin: '0 4px', display: 'inline' }} />
                        <span style={{ color: 'var(--accent)' }}>Buy Property</span>
                    </nav>
                    <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
                        EXPERT GUIDANCE · LEGAL DUE DILIGENCE · PRICE NEGOTIATION
                    </p>
                    <h1 style={{ color: 'white', marginBottom: '16px' }}>
                        Buy Property in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '24px auto' }}></div>
                    <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '700px', margin: '0 auto 32px', lineHeight: '1.8' }}>
                        Complete property buying guide for Ujjain. Step-by-step process, legal verification, home loan guidance, and expert negotiations. Let PropertyUjjain.com simplify your purchase.
                    </p>
                    <a href="tel:+919826644597" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <Phone size={18} /> Call for Free Consultation
                    </a>
                </div>
            </section>

            {/* 6-Step Buying Process */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>6-Step Property Buying Process in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 48px' }}></div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                        {buyingGuide.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <article key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '28px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent)' }}>{item.step}</span>
                                        <Icon size={32} color="var(--accent)" />
                                    </div>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{item.title}</h3>
                                    <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>{item.text}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Why Buy Through PropertyUjjain.com</h2>
                    <div className="accent-line" style={{ margin: '0 auto 48px' }}></div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
                        {whyChooseUs.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <article key={idx} className="card" style={{ padding: '28px', textAlign: 'center' }}>
                                    <Icon size={40} color="var(--accent)" style={{ margin: '0 auto 16px', display: 'block' }} />
                                    <h3 style={{ fontSize: '1.05rem', marginBottom: '10px' }}>{item.title}</h3>
                                    <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.7' }}>{item.text}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'linear-gradient(135deg, rgba(212,175,55,0.1), rgba(212,175,55,0.05))', borderTop: '1px solid var(--border)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
                    <h2 style={{ marginBottom: '16px' }}>Ready to Buy Your Dream Property?</h2>
                    <p className="text-muted" style={{ marginBottom: '24px', lineHeight: '1.8' }}>
                        Post your property requirement or call us for a free consultation. Get expert guidance, legal verification, and the best price for your investment.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary">
                            <Phone size={16} style={{ marginRight: '8px' }} /> Call Now
                        </a>
                        <Link to="/post-property-requirement-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            <MessageCircle size={16} style={{ marginRight: '8px' }} /> Post Requirement
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Frequently Asked Questions</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }}></div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {faqs.map((faq, idx) => (
                            <details key={idx} style={{ padding: '14px', background: 'var(--surface)', borderRadius: '8px', cursor: 'pointer', border: '1px solid var(--border)' }}>
                                <summary style={{ fontWeight: '600', userSelect: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    {faq.q}
                                    <ChevronRight size={18} style={{ marginLeft: '12px' }} />
                                </summary>
                                <p style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)', color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '0.95rem' }}>
                                    {faq.a}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lead Form */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <LeadForm title="Start Your Property Search Now" source="Buy Page" />
                </div>
            </section>
        </>
    );
}



