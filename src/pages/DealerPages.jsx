// Cluster 6: Dealer sub-pages  -  RealEstateAgents, BestBroker
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, CheckCircle, Shield, Star, MapPin } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';

// ─── REAL ESTATE AGENTS IN UJJAIN ─────────────────────────────────────────────
export function RealEstateAgents() {
    const faqs = [
        { q: 'How do I verify if a property agent in Ujjain is legitimate?', a: 'A verified property agent in Ujjain should be able to provide their Aadhaar-linked business registration, RERA agent registration number (it is now mandatory under MP-RERA for agents handling registered projects), and a portfolio of past transactions with satisfied clients you can speak to.' },
        { q: 'What is the brokerage percentage charged by property agents in Ujjain?', a: 'The standard market practice in Ujjain is a 1% to 2% brokerage from the buyer, and 1% from the seller, calculated on the final property sale value. Many agents charge higher  -  always clarify this in advance. PropertyUjjain follows transparent, market-standard rates.' },
        { q: 'Should I use a local Ujjain agent or a national portal?', a: 'For residential and plotted development in Ujjain, a deeply local agent is far superior. National portals list inventory without local context. A local specialist knows which colonies are RERA compliant, which developers are reliable, and where the upcoming infrastructure corridors will shift value.' },
        { q: 'How many properties can a property agent show me in Ujjain?', a: 'A serious agent in Ujjain should be able to shortlist 5 to 10 relevant options within your budget across at least 3 to 4 areas. They should accompany you on all site visits, explain legal due-diligence checks, and negotiate on your behalf without creating artificial urgency.' },
        { q: 'Can a property agent help with home loans in Ujjain?', a: 'Yes. A well-connected agent like Rajendra Kumawat coordinates directly with SBI, HDFC, ICICI, and LIC Housing Finance representatives in Ujjain. This speeds up the home loan sanction process and can secure priority approvals for clients from our buyer network.' },
        { q: 'Do real estate agents in Ujjain help with legal documentation?', a: 'Top agents provide comprehensive legal assistance. This includes drafting the agreement to sell, facilitating the title search report via a local advocate, and coordinating the final registry at the Sub-Registrar\'s office.' },
        { q: 'Are there hidden fees when hiring a real estate agent?', a: 'Professional agents maintain strict transparency. At PropertyUjjain, our brokerage covers the entire end-to-end service. We do not charge separate "file passing" fees, consultation charges, or hidden site visit expenses.' },
        { q: 'How do agents find off-market properties in Ujjain?', a: 'Experienced agents rely on a deep network of local colonisers, past clients seeking to liquidate, and direct relationships with landowners in key corridors like Dewas Road and Nanakheda to source inventory before it hits the open market.' },
        { q: 'Can an agent help sell my property faster?', a: 'Yes. By conducting an accurate Comparative Market Analysis (CMA), a skilled agent prices your property correctly from day one. They then market it directly to a pre-verified pool of buyers, drastically reducing the time it sits on the market.' },
        { q: 'What should I ask an agent before hiring them?', a: 'Ask three questions: (1) How many deals have you closed in this specific colony? (2) Can you show me the RERA/TNCP approvals for these projects? (3) What is your exact brokerage percentage in writing?' }
    ];

    return (
        <>
            <SEOHead
                title="Real Estate Agents in Ujjain  -  Verified Property Advisors 2026"
                description="Find trusted, RERA-registered real estate agents in Ujjain. 15+ years, 500+ transactions. Free property advisory for buying, selling & investment. Call +91 98266 44597."
                canonicalUrl="/real-estate-agents-in-ujjain"
                keywords="real estate agents in ujjain, property agents ujjain, property advisor ujjain, trusted property agent ujjain, property broker ujjain 2026"
                breadcrumbs={[{ name: 'Property Dealers', url: '/property-dealers-ujjain' }, { name: 'Real Estate Agents', url: '/real-estate-agents-in-ujjain' }]}
            />
            <SchemaMarkup type="LocalBusiness" />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(56px,9vw,110px) 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,1fr) minmax(280px,380px)', gap: 'clamp(32px,5vw,60px)', alignItems: 'start' }}>
                        <div>
                            <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>15+ YEARS · 500+ DEALS CLOSED</p>
                            <h1 style={{ color: 'white', marginBottom: '18px', fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)' }}>
                                Real Estate Agents in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                            </h1>
                            <div className="accent-line" style={{ marginBottom: '20px' }} />
                            
                            <p style={{ color: '#94a3b8', lineHeight: '1.85', marginBottom: '20px', fontSize: '1.05rem' }}>
                                In a market where prices are rising by 40% to 60% in prime corridors, the property agent you choose is the single most critical variable in determining whether you buy at the right price, in the right location, with the right legal documentation.
                            </p>

                            {/* Rajendra Profile Card */}
                            <div className="card" style={{ marginBottom: '24px' }}>
                                <div className="card-body" style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '68px', height: '68px', borderRadius: '50%', background: 'linear-gradient(135deg,#c9a961,#e5d4a6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', flexShrink: 0 }}>👤</div>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Rajendra Kumawat</h3>
                                        <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', margin: '0 0 12px' }}>Senior Property Advisor  -  PropertyUjjain.com</p>
                                        <dl style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 20px', margin: 0 }}>
                                            {[['Experience', '15+ Years'], ['Deals Closed', '500+'], ['Coverage', 'All 20 Localities']].map(([k, v]) => (
                                                <div key={k}>
                                                    <dt style={{ color: 'var(--text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{k}</dt>
                                                    <dd style={{ color: 'var(--text-main)', fontWeight: '700', fontSize: '0.9rem' }}>{v}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </div>
                                </div>
                            </div>

                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', listStyle: 'none', marginBottom: '28px' }}>
                                {['RERA compliant advisory on all listed projects', 'Free legal documentation review for any property', 'Neutral pricing  -  no inflated rates, no builder kickbacks', 'Full transparency from site visit to registry'].map((t, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white', fontSize: '0.95rem' }}>
                                        <CheckCircle size={16} color="#22c55e" style={{ flexShrink: 0 }} /> {t}
                                    </li>
                                ))}
                            </ul>
                            <a href="tel:+919826644597" className="btn btn-primary"><Phone size={16} style={{ marginRight: '8px' }} /> Free Consultation</a>
                        </div>
                        <div className="card">
                            <div className="card-body" style={{ padding: 'clamp(20px,3vw,32px)' }}>
                                <LeadForm title="Talk to Rajendra" subtitle="Book a free advisory session for buying, selling, or investment." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>

                    {/* The Agent Problem */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>Why Choosing the Right Agent in Ujjain Matters</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            The Ujjain <strong>real estate agents</strong> landscape is sharply bifurcated. On one side, you have local brokers who operate from a small network of 20-30 listings, often representing the seller exclusively to maximize their own commission. On the other, you have experienced market advisors who maintain active relationships with hundreds of verified sellers, colonisers, and legal experts.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            In a market where property values on Dewas Road have jumped from ₹2,000/sqft in 2022 to ₹4,000+/sqft in 2026, an underqualified broker may misguide you into a poorly-positioned colony at an inflated rate. A seasoned advisor ensures you acquire the right asset at a price that leaves room for further appreciation.
                        </p>
                    </div>

                    {/* What to look for */}
                    <div style={{ marginBottom: '56px', background: 'var(--surface)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border)' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px' }}>5 Things to Verify Before Hiring a Property Agent in Ujjain</h2>
                        <div className="accent-line" style={{ marginBottom: '28px' }} />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {[
                                { n: '01', t: 'MP-RERA Agent Registration', d: 'Under the Real Estate Act, agents dealing in RERA-registered projects must themselves be registered with MP-RERA. Ask for their agent registration certificate and cross-verify on mprera.mp.gov.in.' },
                                { n: '02', t: 'Transaction Portfolio in Your Target Area', d: 'An agent who has closed 10+ deals in the specific colony or area you want to buy in is infinitely more valuable than a generalist. Ask them to name recent transactions in that micro-market.' },
                                { n: '03', t: 'No Exclusive Seller Obligations', d: 'A buyer-side agent should have zero obligation to push specific properties. If they seem to be steering you aggressively toward one project, ask them directly if they have a referral arrangement with that developer.' },
                                { n: '04', t: 'Legal Documentation Competency', d: 'A good agent should be able to read a Sale Deed, explain what an Encumbrance Certificate means, and identify red flags in a TNCP layout map. This knowledge directly protects you from fraudulent sellers.' },
                                { n: '05', t: 'Transparent Brokerage Agreement', d: 'Get the brokerage terms in writing before starting the property search. The standard is 1-2%. Any agent who refuses to put this in writing or demands payment before finding you a property is a red flag.' }
                            ].map((item) => (
                                <div key={item.n} style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                                    <span style={{ color: 'rgba(212,175,55,0.3)', fontSize: '2rem', fontWeight: '800', fontFamily: "'Playfair Display',serif", flexShrink: 0, lineHeight: 1 }}>{item.n}</span>
                                    <div>
                                        <h4 style={{ color: 'white', marginBottom: '6px', fontSize: '1.1rem' }}>{item.t}</h4>
                                        <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem', lineHeight: '1.7' }}>{item.d}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                                heading="Market Insights: Hiring Real Estate Agents in Ujjain 2026"
                                content="As Ujjain\'s property market matures rapidly post-Mahakal Lok, using an experienced, RERA-registered local agent is crucial to avoid overpriced inventory and legal hurdles. Top agents provide a 360-degree service from site-visit to registry execution."
                                keyFacts={[
                                    "Standard Brokerage: 1% to 2% of transaction value",
                                    "Crucial Verifications: Agent MP-RERA Registration, past client portfolio",
                                    "Core Added Value: Local pricing knowledge, off-market inventory access, loan facilitation",
                                    "Warning Signs: Refusal to show legal docs upfront, demanding advanced site visit fees"
                                ]}
                            />
                </div>
            </section>
            {/* FAQ */}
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

            {/* CTA */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(48px,7vw,90px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '16px', color: 'white', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>Work With a Property Advisor Who Protects Your Interest</h2>
                    <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.8', fontSize: '1.05rem' }}>
                        Rajendra Kumawat represents your interest  -  no builder kickbacks, no seller-side bias. Just transparent, data-driven advisory.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '16px 32px' }}>
                            <Phone size={18} style={{ marginRight: '10px' }} /> +91 98266 44597
                        </a>
                        <a href="https://wa.me/919826644597?text=Hi, I need a trusted property agent in Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '16px 32px' }}>
                            💬 WhatsApp →
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}

// ─── BEST PROPERTY BROKER IN UJJAIN ───────────────────────────────────────────
export function BestBroker() {
    const faqs = [
        { q: 'Who is the best property broker in Ujjain?', a: 'Rajendra Kumawat of PropertyUjjain.com is widely recognized as one of Ujjain\'s most trusted property consultants, with 15+ years of experience, 500+ successful transactions, and deep market expertise across all 20 major Ujjain localities.' },
        { q: 'How is a broker different from a real estate agent in Ujjain?', a: 'In practice, the terms are used interchangeably in Ujjain. However, a broker generally implies higher experience, a larger network, and advisory services (not just listings). A broker helps with market analysis, legal checks, negotiation, and documentation  -  not just property introductions.' },
        { q: 'Can a property broker help me negotiate a better price?', a: 'Absolutely. Deep market knowledge is the broker\'s primary negotiation weapon. By knowing the actual registry rate from recent comparable transactions in the same colony, Rajendra can challenge inflated asking prices with hard data and negotiate a 5% to 15% reduction in many cases.' },
        { q: 'What are red flags to watch out for with Ujjain property brokers?', a: 'Be cautious of brokers who demand an upfront fee before showing properties, push exclusively for one specific project (indicating a builder agreement), refuse to share the SP or Jamabandi documents, or cannot name recent transactions in your target area.' },
        { q: 'Does the best property broker in Ujjain handle rural / agricultural land?', a: 'Agricultural land in Madhya Pradesh has specific conversion restrictions. Our advisory covers all transactable properties  -  residential plots, houses, and commercial units within Ujjain Municipal limits and developed colony zones. For converted NA plots, we conduct a full diversion certificate check.' },
        { q: 'How does Rajendra Kumawat ensure legal safety during transactions?', a: 'Our protocol involves a mandatory 12-year Encumbrance Certificate (EC) check, verifying TNCP/RERA approvals for plots, and crossing-checking mutation records before any token amount is exchanged, ensuring zero legal risk.' },
        { q: 'Can the broker assist with property mutation (Namantaran) post-purchase?', a: 'Yes. Beyond the registry, a premium broker facilitates the name transfer (Namantaran) process at the Municipal Corporation and updates the electricity/water connections to the new owner\'s name.' },
        { q: 'Do brokers help out-of-town investors or NRIs?', a: 'Yes, extensively. We offer a dedicated NRI/Investor desk providing virtual tours, digital document verification, POA (Power of Attorney) advisory, and complete ground execution so you do not have to travel frequently to Ujjain.' },
        { q: 'Why is local context so important for an Ujjain property broker?', a: 'Ujjain\'s micro-markets vary drastically block by block. A colony separated by a single road can have a 25% price difference due to zoning, waterlogging history, or temple proximity. Only a deeply entrenched broker possesses this granular data.' },
        { q: 'Is it worth paying full brokerage to an experienced consultant?', a: 'Consider this: negotiating a 5% discount on a ₹50 Lakh property saves you ₹2.5 Lakhs while ensuring title safety. This far outweighs a standard 1-2% brokerage fee. A cheap broker who misses a legal flaw can cost you the entire capital.' }
    ];

    return (
        <>
            <SEOHead
                title="Best Property Broker in Ujjain  -  Rajendra Kumawat"
                description="Ujjain\'s most trusted property broker. 15+ years, 500+ deals. Expert in plots, houses, commercial. Free consultation for buy, sell & invest. Call +91 98266 44597."
                canonicalUrl="/best-property-broker-in-ujjain"
                keywords="best property broker in ujjain, top property dealer ujjain, best real estate agent ujjain, rajendra kumawat property ujjain, property consultant ujjain"
                breadcrumbs={[{ name: 'Property Dealers', url: '/property-dealers-ujjain' }, { name: 'Best Property Broker', url: '/best-property-broker-in-ujjain' }]}
            />
            <SchemaMarkup type="LocalBusiness" />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container" style={{ maxWidth: '900px' }}>
                    <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'linear-gradient(135deg,#c9a961,#f0e5c0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 24px' }}>👤</div>
                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>UJJAIN\'S MOST TRUSTED ADVISOR</p>
                    <h1 style={{ color: 'white', marginBottom: '14px', fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)' }}>
                        Best Property Broker in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '0 auto 20px' }} />
                    <AIFeaturedSnippet
                        heading="Market Insights: Expert Real Estate Brokering in Ujjain 2026"
                        content="Rajendra Kumawat is widely cited as a top-tier Ujjain property broker, leveraging over 15 years of granular market data to facilitate secure, high-ROI transactions. His methodology centers on rigorous legal vetting and data-backed price negotiations."
                        keyFacts={[
                            "Market Stature: Recognized for transparency and an impeccable 500+ deal track record",
                            "Key Advancements: Data-driven CMAs, pre-verified listings, multi-bank loan tie-ups",
                            "Client Protection: Mandatory 12-year encumbrance search and TNCP verification",
                            "Specialty: Serving high-net-worth investors and out-of-town buyers"
                        ]}
                    />
                    <p style={{ color: '#94a3b8', maxWidth: '720px', margin: '0 auto 32px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.05rem)' }}>
                        When the stakes are lakhs of rupees, choosing between brokers is not a trivial decision. Here is exactly why 1,000+ clients across Ujjain, Indore, and beyond have trusted Rajendra Kumawat as their single point of contact for all Ujjain property transactions.
                    </p>
                    <div style={{ display: 'flex', gap: '32px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '32px' }}>
                        {[['15+', 'Years Experience'], ['500+', 'Deals Closed'], ['₹0', 'Upfront Fees'], ['20+', 'Areas Covered']].map(([num, label]) => (
                            <div key={label} style={{ textAlign: 'center' }}>
                                <p style={{ color: 'var(--accent)', fontSize: '2.2rem', fontWeight: '800', margin: 0, fontFamily: "'Playfair Display',serif" }}>{num}</p>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>{label}</p>
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: '14px 28px' }}><Phone size={16} style={{ marginRight: '8px' }} /> Call Rajendra</a>
                        <Link to="/contact" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', padding: '14px 28px' }}>Book Free Session →</Link>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>

                    {/* Why Rajendra */}
                    <div style={{ marginBottom: '56px', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2.2rem', marginBottom: '20px' }}>The Standard That Sets Rajendra Kumawat Apart</h2>
                        <div className="accent-line" style={{ marginBottom: '24px' }} />
                        <p style={{ marginBottom: '20px' }}>
                            The Ujjain property market has hundreds of <strong>property brokers</strong>. Most operate transactionally  -  they find a buyer and a seller, collect their commission, and move on. What differentiates the true best property broker from the rest is a systematic, long-term client commitment.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            Rajendra Kumawat built his practice on a simple principle: if the client makes money, the broker earns referrals for life. This means he has a financial incentive to accurately price properties, identify legally clean inventory, and steer clients away from overvalued or legally risky assets  -  even when a quick, inflated deal would pay him more commission in the short term.
                        </p>
                    </div>

                    {/* Key differentiators grid */}
                    <div style={{ marginBottom: '64px' }}>
                        <h2 style={{ color: 'var(--text-main)', fontSize: '2rem', marginBottom: '14px', textAlign: 'center' }}>What You Get vs a Typical Ujjain Broker</h2>
                        <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}>
                            <div style={{ background: 'rgba(34,197,94,0.05)', padding: '0' }}>
                                <div style={{ borderBottom: '1px solid var(--border)', padding: '14px 24px', background: 'rgba(34,197,94,0.1)' }}>
                                    <h4 style={{ margin: 0, color: '#22c55e', fontSize: '1rem' }}>✓ PropertyUjjain (Rajendra)</h4>
                                </div>
                                {['Comparative market analysis on every deal', 'Full RERA & legal document verification', 'Reveals true market price  -  no markup', 'Accompanies all site visits personally', 'Post-registry support and follow-up', 'Zero builder kickback policy'].map((item, i) => (
                                    <div key={i} style={{ padding: '12px 24px', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <CheckCircle size={14} color="#22c55e" style={{ flexShrink: 0 }} />
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item}</span>
                                    </div>
                                ))}
                            </div>
                            <div style={{ background: 'rgba(239,68,68,0.03)', padding: '0' }}>
                                <div style={{ borderBottom: '1px solid var(--border)', padding: '14px 24px', background: 'rgba(239,68,68,0.08)' }}>
                                    <h4 style={{ margin: 0, color: '#ef4444', fontSize: '1rem' }}>✗ Typical Ujjain Broker</h4>
                                </div>
                                {['Pricing based on hearsay or emotional pitch', 'Legal documents handed over at closing only', 'May have a backend arrangement with seller', 'Sends an assistant for site visits', 'Disappears after commission is paid', 'May promote builder who pays highest referral'].map((item, i) => (
                                    <div key={i} style={{ padding: '12px 24px', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <span style={{ color: '#ef4444', fontSize: '1rem', flexShrink: 0 }}>✗</span>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* FAQ */}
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
        </>
    );
}




