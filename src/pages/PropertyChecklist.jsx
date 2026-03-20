import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Download, Phone, AlertTriangle, Shield } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';

const checklist = [
    {
        category: 'Ownership & Title Documents',
        icon: '📋',
        items: [
            { name: 'Sale Deed / Title Deed', desc: 'Original sale deed in the seller\'s name. Must be registered with the Sub-Registrar office.', critical: true },
            { name: 'Title Search Report (30 years)', desc: 'A lawyer searches the chain of ownership for 30 years to confirm clear, marketable title with no disputes.', critical: true },
            { name: 'Mother Deed', desc: 'Traces the original ownership of the property from the earliest recorded owner. Crucial for older properties.', critical: true },
            { name: 'Encumbrance Certificate', desc: 'Confirms the property has no pending mortgage, loan, or legal claim. Obtain for the last 15–30 years.', critical: true },
        ],
    },
    {
        category: 'Land Records & Government Documentation',
        icon: '🗺️',
        items: [
            { name: 'Khasra / Khatoni (Land Records)', desc: 'Revenue Department records showing land classification, area, owner name, and land use type. Verify at MP Bhulekh portal.', critical: true },
            { name: 'Diversion Certificate (Najaul)', desc: 'Required when agricultural land is converted to residential or commercial use. Issued by the Collector\'s office.', critical: true },
            { name: 'Naksha (Survey Map)', desc: 'Official survey map from the Revenue Department. Verify that physical boundaries match the map.', critical: false },
            { name: 'Mutation Record (Dakhil-Kharij)', desc: 'Confirms the property has been transferred in government records postpurchase. Essential for tax and ownership purposes.', critical: false },
        ],
    },
    {
        category: 'Regulatory & RERA Compliance',
        icon: '📜',
        items: [
            { name: 'RERA Registration', desc: 'For new residential projects above 500 sqmt, verify registration on mprera.mp.gov.in. Never book a project without RERA.', critical: true },
            { name: 'Building Plan Approval', desc: 'Sanctioned building plan from the UDA (Ujjain Development Authority) or Municipal Corporation must be in place.', critical: true },
            { name: 'Completion Certificate', desc: 'For ready-to-move properties, confirm the building has a Completion Certificate from the local authority.', critical: false },
            { name: 'Occupancy Certificate', desc: 'Certifies the building is safe for occupancy and all construction was per approved plan.', critical: false },
        ],
    },
    {
        category: 'Financial Due Diligence',
        icon: '💰',
        items: [
            { name: 'Property Tax Receipts', desc: 'Confirm all property tax dues are cleared by the seller up to the date of purchase. Request last 5 years\' receipts.', critical: false },
            { name: 'Utility Bill Clearance', desc: 'Confirm no outstanding electricity, water, or society dues. These could become your liability post-purchase.', critical: false },
            { name: 'Home Loan NOC (if applicable)', desc: 'If the property was mortgaged, obtain a No-Objection Certificate from the lender confirming full repayment.', critical: true },
            { name: 'Stamp Duty & Registration', desc: 'Budget 7.5–8% of property value for stamp duty (5–6%) + registration charges (1–2%) in Madhya Pradesh.', critical: false },
        ],
    },
    {
        category: 'Final Verification Steps',
        icon: '✅',
        items: [
            { name: 'Physical Site Inspection', desc: 'Walk the property. Verify boundaries match the deed. Check access road, utilities, drainage, and neighbourhood.', critical: true },
            { name: 'Seller Identity Verification', desc: 'Verify the seller\'s Aadhaar/PAN matches the name on the title deed. Avoid third-party sellers without proper POA.', critical: true },
            { name: 'Power of Attorney Verification', desc: 'If someone is selling on behalf of the owner, verify the POA is registered, current, and unconditional.', critical: true },
            { name: 'Registry Appointment', desc: 'Book a Sub-Registrar appointment for the Registry day. Bring two witnesses with valid ID proof.', critical: false },
        ],
    },
];

const faqs = [
    { question: 'What documents should I check before buying property in Ujjain?', answer: 'Conducting bulletproof due diligence in the Ujjain real estate market requires verifying a highly specific, non-negotiable stack of legal documents before transferring a single rupee. The absolute baseline requirement is the original, registered Sale Deed confirming the current seller\'s ownership. However, this is vastly insufficient on its own. You must legally demand a certified 30-year Title Search Report drafted by a local advocate, an updated Encumbrance Certificate (EC) proving the land carries zero hidden bank mortgages, the official Khasra/Khatoni revenue records from the MP Bhulekh portal verifying the land\'s exact dimensions, and a formalized Diversion Certificate (Najaul) if the land was previously zoned for agriculture. For any new multi-unit residential project, a valid MP-RERA registration certificate and the Ujjain Development Authority (UDA) approved building plan are statistically the most critical documents to prevent buying into an illegal, un-sanctioned structure.' },
    { question: 'What is a Diversion Certificate and why is it needed in Ujjain?', answer: 'A Diversion Certificate (locally referred to as \'Najaul\') is arguably the single most critical, frequently misunderstood legal document in the rapidly expanding Ujjain perimeter. The vast majority of raw land bordering the Indore Road, Agar Road, and the proposed Metro corridors is formally classified by the Madhya Pradesh government strictly as \'Agricultural Land\'. It is a severe criminal offense to commence residential or commercial construction on agricultural soil. To legally build a home or a commercial complex, the landowner must definitively apply to the District Collector\'s office to formally \'divert\' the land usage from agricultural to residential/commercial. Purchasing a plot that lacks a finalized Diversion Certificate means you cannot legally obtain a UDA building sanction, you will be categorically denied any bank construction loans, and the municipality retains full legal authority to demolish your un-sanctioned structure entirely at your expense.' },
    { question: 'How do I verify property title in Ujjain?', answer: 'Authenticating a property\'s title in Ujjain is not a DIY endeavor; it absolutely requires the specialized expertise of a deeply experienced local property advocate. A superficial glance at the current seller\'s registry is dangerously inadequate. Instead, your advocate must manually conduct an exhaustive, rigorous 30-year Title Search directly within the physical archives of the Ujjain Sub-Registrar\'s office and the local Tehsil revenue department. This exhaustive search systematically traces the unbroken chain of ownership (the \'Mother Deed\' lineage) across three decades to guarantee that no historical partition suits, undisclosed legal heirs, or ancestral property disputes silently threaten your ownership rights. Furthermore, the advocate will actively cross-reference the physical dimensions stated in the current sale deed against the official government survey maps (Naksha) to ensure the seller isn\'t fraudulently attempting to sell you encroached government land or neighboring property.' },
    { question: 'What is the stamp duty for property registration in Ujjain?', answer: 'Determining the exact financial outlay for property registration in Ujjain requires navigating the highly specific, slightly variable slab rates established by the Madhya Pradesh Inspector General of Registration (IGR). Currently, the state government heavily incentivizes female property ownership. If the definitive Sale Deed is registered exclusively under a female buyer\'s name, the primary stamp duty is significantly discounted to 5% of the total recorded transaction value (or the official government collector guideline value, whichever is strictly higher). Conversely, if the property is registered under a male buyer or a corporate entity, the stamp duty escalates to a non-negotiable 7.5%. In addition to this core stamp duty, buyers must universally budget an absolute minimum of 1% to 2% for the mandatory registration fee levied by the Sub-Registrar, plus nominal, variable charges for local municipal surcharges and authorized advocate drafting fees.' },
    { question: 'Is RERA mandatory for buying a flat or plot in Ujjain?', answer: 'Yes, the Real Estate (Regulation and Development) Act (RERA) operates as the ultimate, non-negotiable legal shield for homebuyers in Madhya Pradesh. Under strict MP-RERA guidelines, any developer launching a new residential or commercial project that explicitly involves the development of more than 8 individual units, or covers a total land mass exceeding 500 square meters, is legally mandated to register the project before launching any advertising or accepting localized bookings. You should categorically refuse to invest in any upcoming Ujjain apartment complex, gated villa township, or plotted development that cannot instantly produce a verifiable MP-RERA registration number. This mandatory registration guarantees that the developer possesses the financial liquidity to complete the project, that the architectural plans are fully UDA-sanctioned, and that your invested capital is securely locked in a monitored escrow account, fundamentally preventing devastating builder insolvencies.' },
    { question: 'What is Khasra and Khatoni in Madhya Pradesh?', answer: 'The terms \'Khasra\' and \'Khatoni\' represent the foundational pillars of the rural and semi-urban land revenue documentation system throughout Madhya Pradesh, maintaining immense critical relevance as Ujjain aggressively expands into former agricultural zones. A \'Khasra\' functions essentially as a unique geographic identification number explicitly assigned by the government survey department to a specific, demarcated parcel of land; it details the exact soil type, precise acreage, and the crops historically cultivated there. Conversely, a \'Khatoni\' acts as the definitive legal registry documenting the specific individuals or entities who actually own and hold legal title to that specific Khasra number. When purchasing any plot situated on the expanding outskirts of Ujjain, verifying these records online via the official MP Bhulekh portal ensures that the person attempting to sell you the land actually possesses the legalized, undisputed state-recognized ownership rights.' },
    { question: 'Why is an Encumbrance Certificate critical?', answer: 'Securing a formalized Encumbrance Certificate (EC) from the Ujjain Sub-Registrar\'s office is arguably the most vital defensive maneuver an investor can execute. An EC acts as the definitive, state-certified proof that the property in question is completely unencumbered - meaning it is absolutely free from any hidden legal or financial liabilities. Many sophisticated property frauds in Ujjain involve sellers attempting to quickly liquidate assets that secretly carry massive, uncleared bank mortgages, unpaid municipal tax liens, or are actively entangled in localized civil litigation. If you finalize a purchase without aggressively demanding a clear EC spanning the last 15 to 30 years, you tragically inherit all of the previous owner\'s concealed debts. The lending bank will legally seize your newly purchased home to recover the previous owner\'s unpaid loan, rendering your entire financial investment a total, unrecoverable loss.' },
    { question: 'What is a Mother Deed?', answer: 'In the complex lexicon of Indian real estate law, the \'Mother Deed\' operates as the absolute genesis document; it fundamentally establishes the earliest recorded origin of ownership for a specific parcel of land. Because prime real estate in central Ujjain (such as Freeganj or the Mahakal corridor) frequently changes hands over decades mathematically spanning multiple generations, tracing a continuous, unbroken chain of title is imperative. If a property has been systematically sold, resold, or structurally partitioned four times since 1980, the Mother Deed acts as the foundational root. A property advocate rigorously studies the Mother Deed and subsequently connects every single sequential sale deed down to the present day. If any historical link is missing, legally ambiguous, or executed without the explicit consent of all ancestral legal heirs, the current seller\'s title is fundamentally defective and legally unmarketable.' },
    { question: 'Can I buy property through a Power of Attorney (POA) in Ujjain?', answer: 'Yes, purchasing property executed via a Power of Attorney (POA) is legally permissible in Ujjain; however, it represents the absolute highest-risk transaction vector in real estate and demands severe, obsessive scrutiny. You must categorically refuse any transaction based on a vague \'General Power of Attorney\' (GPA). Legal precedent dictates you must exclusively accept a highly specific, officially registered \'Special Power of Attorney\' (SPA) explicitly granting the agent the irrevocable legal authority to sell that exact property. Critical red flags include unregistered POAs, POAs drafted on insufficient stamp paper, or an agent who aggressively refuses to facilitate direct communication with the original, absentee owner. The tragic reality is that if the original owner secretly revoked the POA prior to the sale, or dies before the registry, the transaction is instantly legally nullified, and your capital is permanently lost.' },
    { question: 'Does PropertyUjjain help with legal verification?', answer: 'Absolutely. Total, uncompromising legal security is the foundational operating principle of PropertyUjjain. We explicitly reject the chaotic broker model of simply connecting buyers to unverified sellers. Every single asset listed within our premium \'Verified\' tier undergoes an exhausting, multi-stage legal forensic examination before it ever reaches the platform. We deploy our network of elite Ujjain property advocates to aggressively conduct a rigorous 30-year physical title search, independently verify MP Bhulekh revenue records to expose potential encroachments, manually authenticate UDA diversion and sanction certificates, and guarantee the total absence of active bank encumbrances. We do not merely \'advise\' on due diligence; our internal legal team functionally executes the entire complex verification protocol on your behalf, mathematically guaranteeing that our elite clientele exclusively acquire assets with flawless, undisputed, litigation-free titles.' }
];

export default function PropertyChecklist() {
    const [checked, setChecked] = useState({});
    const toggle = (id) => setChecked(c => ({ ...c, [id]: !c[id] }));
    const totalItems = checklist.reduce((sum, cat) => sum + cat.items.length, 0);
    const doneCount = Object.values(checked).filter(Boolean).length;

    return (
        <>
            <SEOHead
                title="Property Legal Verification Checklist Ujjain  -  Complete Document Guide"
                description="Complete property verification checklist for buying in Ujjain. Documents to check: RERA, title search, diversion certificate, khasra, encumbrance certificate & more. By Rajendra Kumawat."
                canonicalUrl="/property-verification-checklist-ujjain"
                keywords="property verification checklist ujjain, documents required for property in ujjain, diversion certificate ujjain, title search ujjain, rera ujjain, property documents madhya pradesh"
                breadcrumbs={[{ name: 'Property Checklist', url: '/property-verification-checklist-ujjain' }]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.question, answer: f.answer })) }} />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a 0%,#16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>LEGAL · VERIFIED · COMPLETE</p>
                    <h1 style={{ color: 'white', marginBottom: '18px' }}>
                        Property Verification Checklist  -  <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '0 auto 24px' }} />
                    
                    <p style={{ color: '#94a3b8', maxWidth: '660px', margin: '0 auto 32px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        A complete document verification checklist for buying property in Ujjain. Use this guide to ensure every legal document is in order before you transact. Never skip a critical check.
                    </p>

                    {/* Progress */}
                    <div style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', gap: '16px', padding: '14px 24px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <span style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1.1rem' }}>{doneCount}/{totalItems}</span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>documents verified</span>
                        <div style={{ width: 'clamp(100px,20vw,200px)', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', background: 'var(--accent)', borderRadius: '4px', width: `${(doneCount / totalItems) * 100}%`, transition: 'width 0.4s ease' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Checklist */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '900px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        {checklist.map((category, catIdx) => (
                            <div key={catIdx}>
                                <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', fontSize: 'clamp(1rem,2.5vw,1.2rem)' }}>
                                    <span aria-hidden="true" style={{ fontSize: '1.4rem' }}>{category.icon}</span>
                                    {category.category}
                                </h2>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {category.items.map((item, itemIdx) => {
                                        const id = `${catIdx}-${itemIdx}`;
                                        const isChecked = checked[id];
                                        return (
                                            <label key={id} htmlFor={`check-${id}`} style={{ cursor: 'pointer' }}>
                                                <div className="card" style={{ background: isChecked ? 'rgba(34,197,94,0.06)' : undefined, border: isChecked ? '1px solid rgba(34,197,94,0.25)' : undefined, transition: 'all 0.2s' }}>
                                                    <div className="card-body" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '16px 20px' }}>
                                                        <input id={`check-${id}`} type="checkbox" checked={!!isChecked} onChange={() => toggle(id)}
                                                            style={{ marginTop: '3px', accentColor: 'var(--accent)', width: '16px', height: '16px', flexShrink: 0, cursor: 'pointer' }}
                                                            aria-label={item.name}
                                                        />
                                                        <div style={{ flex: 1 }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                                                                <strong style={{ fontSize: 'clamp(0.9rem,2vw,0.98rem)', color: isChecked ? '#22c55e' : 'var(--text-main)', textDecoration: isChecked ? 'line-through' : 'none', transition: 'all 0.2s' }}>{item.name}</strong>
                                                                {item.critical && <span style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', fontSize: '0.68rem', fontWeight: '700', padding: '2px 8px', borderRadius: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', flexShrink: 0 }}>Critical</span>}
                                                            </div>
                                                            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.65' }}>{item.desc}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Warning */}
                    <div className="card" style={{ marginTop: '40px', background: 'rgba(251,146,60,0.05)', border: '1px solid rgba(251,146,60,0.2)' }}>
                        <div className="card-body" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                            <AlertTriangle size={22} color="#fb923c" style={{ flexShrink: 0, marginTop: '2px' }} />
                            <div>
                                <h3 style={{ fontSize: '1rem', color: '#fb923c', marginBottom: '8px' }}>Never Skip Verification</h3>
                                <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.7' }}>
                                    Property disputes in Ujjain often arise from skipped title searches and missing diversion certificates. PropertyUjjain verifies all critical documents for every property we recommend. <a href="tel:+919826644597" style={{ color: 'var(--accent)', fontWeight: '600' }}>Call us before you pay any token.</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            
            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading="Market Insights: Property Due Diligence in Madhya Pradesh"
                        content="Navigating property acquisition in Ujjain requires strict adherence to MP state land laws. Critical failure points for buyers include purchasing un-diverted agricultural land (lacking Najaul certification) and bypassing 30-year title searches on older city properties."
                        keyFacts={[
                            "Must Have: 30-Year Title Search Report (TSR) from a registered advocate",
                            "Crucial Revenue Record: Online MP Bhulekh verification (Khasra/Khatoni)",
                            "New Developments: Mandatory RERA Registration (mprera.mp.gov.in)",
                            "Land Conversion: Collector-issued Diversion Certificate for residential use"
                        ]}
                    />
                </div>
            </section>
            {/* FAQs */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Property Verification in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {faqs.map((faq, idx) => (
                            <details key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '18px 24px' }}>
                                <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: '600', fontSize: 'clamp(0.88rem,2vw,1rem)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none' }}>
                                    {faq.question}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '12px', flexShrink: 0 }}>+</span>
                                </summary>
                                <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.92rem', marginTop: '12px' }}>{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: 'var(--background)', padding: 'clamp(48px,7vw,90px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <Shield size={48} color="var(--accent)" style={{ margin: '0 auto 20px', display: 'block' }} />
                    <h2 style={{ marginBottom: '14px' }}>Let Us Verify for You  -  100% Free</h2>
                    <p className="text-muted" style={{ maxWidth: '580px', margin: '0 auto 32px', lineHeight: '1.8' }}>
                        Before you pay a single rupee, Rajendra Kumawat will help you verify all critical documents. Zero fee. Complete peace of mind.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary"><Phone size={17} style={{ marginRight: '8px' }} /> Call Before You Buy</a>
                        <Link to="/property-for-sale-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>Browse Verified Properties →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}




