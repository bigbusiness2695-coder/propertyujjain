import React from 'react';
import { Link } from 'react-router-dom';
import { Home, MapPin, Building2, Store, ArrowRight, Phone, CheckCircle, Shield, TrendingUp, Sun, Landmark, Train } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { areas } from '../data/areas';

const faqs = [
    { question: 'What types of property are available for sale in Ujjain?', answer: 'The current Ujjain real estate market offers a highly diversified, multi-tiered portfolio explicitly designed to accommodate both aggressive investors and traditional end-users. The foundational asset class remains residential plotted developments, particularly within newly sanctioned, gated townships proliferating along the Dewas Road and Indore-Ujjain four-lane highway corridors. For immediate occupancy, the market supplies a vast range of independent properties, spanning from affordable 2BHK row houses in developing suburbs like Nagziri to ultra-premium, ultra-luxury 5BHK bungalows within prestigious enclaves like Nanakheda and Vasant Vihar. Concurrently, high-rise apartment living (2BHK and 3BHK flats) is rapidly gaining structural momentum to cater to the influx of young professionals. Furthermore, the commercial sector is experiencing an unprecedented golden age, offering massive-ROI opportunities in high-footfall retail shops near Freeganj, boutique hospitality assets near the Mahakal corridor, and expansive logistics warehouses.' },
    { question: 'What is the minimum budget for buying property in Ujjain?', answer: 'The financial entry threshold for acquiring real estate in Ujjain is exceptionally versatile, catering to diverse capital capacities. If your primary objective is long-term capital appreciation via land banking, you can secure fully approved residential plots starting between ₹15 Lakh to ₹25 Lakh in strategically located, high-growth peripheral zones like the Agar Road extension or specific sectors of Nagziri. For buyers targeting ready-to-move-in residential inventory, a functionally complete, newly constructed 2BHK independent house in a standard municipal colony typically mandates a minimum baseline budget of ₹35 Lakh to ₹45 Lakh. However, if your strategy demands immediate entry into Ujjain\'s elite, established premium tier - such as acquiring a luxury bungalow in Vasant Vihar, a high-end apartment in Nanakheda, or a commercial storefront in the Freeganj CBD - your capital requirement will aggressively scale upward, ranging from ₹80 Lakh to well over ₹3 Crores.' },
    { question: 'Which property type gives the best return on investment in Ujjain?', answer: 'Statistically examining the Ujjain market data over the past 36 months definitively proves that strategically positioned, fully verified land assets - specifically RERA-approved residential plots and commercially zoned land parcels - deliver the most aggressive, asymmetrical Return on Investment (ROI). Currently, land banked along the massive Indore-Ujjain highway corridor and the rapidly industrializing Dewas Road sector is recording an astonishing 20% to 35% Year-Over-Year (YoY) capital appreciation. This explosive growth is not speculative; it is structurally guaranteed by the impending ₹5,000+ Crore government infrastructure expenditure allocated for the Simhastha 2028 mega-event, combined with the finalized blueprints for the Ujjain-Indore Metro rail system. While built assets (flats and houses) offer excellent, stable rental yields (typically 3% to 5%), raw, unencumbered land on these finalized expansion corridors functionally doubles in total valuation every 3 to 4 years in the current super-cycle.' },
    { question: 'Are Ujjain properties RERA-registered?', answer: 'Yes, stringent regulatory compliance is heavily enforced across the Ujjain metropolitan area. Under the strict parameters of the Real Estate (Regulation and Development) Act, any new residential or commercial construction project that exceeds a total land area of 500 square meters, or proposes the development of more than 8 distinct units (flats, houses, or plots), is legally mandated to be officially registered with the Madhya Pradesh RERA authority (MP-RERA) before a single unit can be legally advertised or sold. PropertyUjjain structurally advises all clients to exclusively deploy their capital into RERA-registered townships or actively completed, fully certified projects. Purchasing an unapproved plot or an unregistered apartment in an illegal colony categorically exposes the buyer to devastating financial ruin, as these assets are permanently blacklisted by all major banks for home loans and face a constant threat of uncompensated municipal demolition.' },
    { question: 'How is the Ujjain real estate market performing post-Mahakal Lok?', answer: 'The inauguration of the massive ₹856 crore Mahakal Lok corridor triggered an absolute, historic paradigm shift in Ujjain\'s economic and real estate trajectory. Prior to the corridor, Ujjain was a seasonal pilgrimage destination; it has now transformed into a perpetual, year-round global religious tourism powerhouse, drawing millions of high-spending visitors monthly. This unprecedented influx has radically hyper-inflated property valuations within a rigid 3-kilometer radius of the Mahakaleshwar Temple, where the demand for boutique hotels, commercial retail space, and premium homestays has caused specific micro-market land rates to skyrocket by 100% to 150% in under three years. This localized explosion has created a massive ripple effect across the entire city, elevating the baseline municipal collector rates globally and establishing a new aggressive baseline where standard residential properties city-wide are consistently recording a highly robust 10% to 15% annual compounding appreciation.' },
    { question: 'Can non-residents or NRIs buy property in Ujjain?', answer: 'Absolutely. The Ujjain real estate market actively welcomes and systematically facilitates aggressive capital deployment by Non-Resident Indians (NRIs) and Overseas Citizens of India (OCI). Under the current, explicitly defined regulations governed by the Foreign Exchange Management Act (FEMA) and the Reserve Bank of India (RBI), NRIs wielding a valid Indian passport or an official OCI card hold the absolute, unencumbered legal right to freely purchase both residential (houses, flats, plots) and commercial (shops, offices) properties anywhere within Ujjain\'s municipal limits. However, a critical legal restriction exists: NRIs and foreign nationals are strictly, permanently prohibited from purchasing raw agricultural land, operational plantation property, or traditional farmhouses. If an NRI wishes to acquire land currently classified as agricultural, the seller must successfully execute the complex, government-mandated "Diversion Process" to legally reclassify the asset for residential or commercial use prior to the registry.' },
    { question: 'What is a diversion certificate for Ujjain plots?', answer: 'A Diversion Certificate (locally referred to as a Parivartan Patra or Vyapvartan) is arguably the single most critical legal document in the Ujjain land acquisition process. Historically, the vast majority of undeveloped land surrounding the Ujjain municipal perimeter is legally classified as agricultural. Under Madhya Pradesh state law, it is a severe criminal offense to construct a residential house, flat, or commercial structure on agricultural land. The Diversion Certificate is the official, revenue-department-issued document that legally extinguishes the agricultural classification and officially permits the land to be utilized for residential or commercial development. Purchasing a plot that lacks a finalized, verified diversion certificate is an act of extreme financial negligence; the property is functionally useless for construction, completely blacklisted from receiving any form of bank financing, and cannot be legally registered within a municipal township layout until the diversion penalty is paid.' },
    { question: 'Which areas are considered premium in Ujjain?', answer: 'The \'premium\' tier of Ujjain real estate is sharply defined by specific, hyper-exclusive enclaves that command the highest square-foot valuations, possess superior civic infrastructure, and house the city\'s elite demographic. Nanakheda and Vasant Vihar stand as the absolute zenith of luxury residential living, characterized by sprawling, multi-crore independent bungalows, exceptionally wide tree-lined avenues, and immediate proximity to the highway corridor. Sethi Nagar and Rishi Nagar represent the highly established, deeply coveted traditional premium sectors, favored by senior government officials and established business families due to their impeccable safety and centralized connectivity. Commercially, the Freeganj central business district remains the undisputed, highest-value commercial real estate in the city, operating as the primary economic engine. Finally, any land parcel possessing a direct, unobstructed view or immediate walking access to the newly constructed Mahakal Lok corridor is universally classified as ultra-premium, high-yield territory.' },
    { question: 'Are home loans easily available for Ujjain properties?', answer: 'Yes, securing massive financial leverage is a highly streamlined, highly efficient process in Ujjain, provided the underlying asset is legally immaculate. Because Ujjain is recognized as an explosive Tier-2 growth city, every major nationalized banking institution - including the State Bank of India (SBI), HDFC, ICICI, Axis Bank, and Bank of Baroda - operates aggressive, massively funded housing finance branches locally. For buyers targeting newly constructed, MP-RERA registered flats or independent houses built strictly according to UDA (Ujjain Development Authority) sanctioned blueprints, banks routinely and rapidly sanction up to 80% to 85% of the total registered property value. If you are specifically financing the purchase of an open residential plot, banks will readily finance up to 70% of the cost, provided the land is located within an explicitly approved Town and Country Planning (TNCP) layout and possesses a flawlessly executed diversion certificate.' },
    { question: 'How do I legally verify a property in Ujjain before buying?', answer: 'Legally validating a property in Ujjain demands a ruthless, uncompromising forensic investigation to completely eliminate the threat of financial fraud or hidden litigation. You must forcefully demand that your property dealer or legal advocate executes a comprehensive "Title Search Report," manually tracing the unbroken, undisputed chain of ownership through the Sub-Registrar\'s archives for an absolute minimum of 30 years. Secondly, you must mandate the extraction of a current Encumbrance Certificate (EC), which conclusively proves the asset has not been secretly mortgaged to a bank or used as collateral for a defaulted loan. Thirdly, explicitly cross-reference the physical plot dimensions against the officially sanctioned layout map approved by the Ujjain Development Authority (UDA) to ensure no illegal encroachment exists. Finally, independently digitalize the verification by inputting the asset\'s specific Khasra number into the official MP Bhulekh (Madhya Pradesh Land Records) online portal to confirm state-level legitimacy.' }
];

const whyBuyUjjain = [
    { icon: <Sun size={28} color="var(--accent)" />, title: 'Simhastha 2028 Effect', body: 'Ujjain hosts the world\'s largest religious gathering every 12 years. The next Simhastha is in 2028. The city is receiving ₹5,000+ crore in pre-Simhastha infrastructure. Properties on key corridors are already seeing 20–35% appreciation in anticipation.' },
    { icon: <Landmark size={28} color="var(--accent)" />, title: 'Mahakal Lok Impact', body: 'The ₹856 crore Mahakal Lok Corridor has transformed Ujjain\'s property market near the temple. Phase 2 of the project is underway. Areas within 2 km of Mahakaleshwar Temple command the highest rates in the city.' },
    { icon: <Train size={28} color="var(--accent)" />, title: 'Metro & Connectivity', body: 'The Indore–Ujjain Metro proposal will slash travel time to 30 minutes. Properties on Indore Road and Dewas Road  -  the likely Metro corridor  -  are prime pre-Metro investment picks for 2026.' },
    { icon: <TrendingUp size={28} color="var(--accent)" />, title: '10.52% Revenue Growth', body: 'Ujjain\'s real estate market has recorded consistent double-digit revenue growth. DMIC proximity, improving connectivity, and pilgrimage tourism all contribute to sustained demand for property in Ujjain.' },
];

const legalPoints = [
    'RERA Registration  -  verify at mprera.mp.gov.in',
    'Diversion Certificate  -  for agricultural-to-residential land conversion',
    'Title Search Report  -  30-year clear ownership chain',
    'Encumbrance Certificate  -  no pending loans or disputes',
    'Khasra / Land Records  -  Revenue Dept. verified',
];

export default function PropertyForSale() {
    return (
        <>
            <SEOHead
                title="Property for Sale in Ujjain  -  Plots, Houses, Flats & Commercial"
                description="Browse verified property for sale in Ujjain. Residential plots, houses, flats & commercial spaces in Nanakheda, Freeganj, Dewas Road, Mahakal Area & all localities. Call Rajendra Kumawat: +91 98266 44597."
                canonicalUrl="/property-for-sale-ujjain"
                keywords="property for sale in ujjain, ujjain property listings, buy property in ujjain, plot for sale ujjain, house for sale ujjain, flat for sale ujjain, commercial property ujjain"
                breadcrumbs={[{ name: 'Property for Sale', url: '/property-for-sale-ujjain' }]}
                lastModified="2026-03-14"
            />
            <SchemaMarkup type="LocalBusiness" />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.question, answer: f.answer })) }} />
            <SchemaMarkup
                type="ItemList"
                data={{
                    name: 'Property for Sale in Ujjain',
                    description: 'All types of verified property for sale across Ujjain',
                    items: [
                        { name: 'Plots for Sale in Ujjain', url: '/plot-for-sale-ujjain' },
                        { name: 'Houses for Sale in Ujjain', url: '/house-for-sale-ujjain' },
                        { name: 'Flats for Sale in Ujjain', url: '/flat-for-sale-ujjain' },
                        { name: 'Commercial Property in Ujjain', url: '/commercial-property-ujjain' },
                    ],
                }}
            />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a 0%,#16162d 100%)', padding: 'clamp(56px,9vw,110px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>VERIFIED · RERA APPROVED · ALL BUDGETS</p>
                    <h1 style={{ color: 'white', marginBottom: '18px' }}>
                        Property for Sale in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '0 auto 24px' }} />

                    <p style={{ color: '#94a3b8', maxWidth: '680px', margin: '0 auto 32px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.15rem)' }}>
                        Discover verified property for sale in Ujjain  -  from affordable residential plots to premium bungalows and commercial investments. Every property in our ujjain property listings is personally verified by <strong style={{ color: 'white' }}>Rajendra Kumawat</strong>.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary">
                            <Phone size={17} aria-hidden="true" style={{ marginRight: '8px' }} /> +91 98266 44597
                        </a>
                        <a href="https://wa.me/919826644597?text=I%20am%20looking%20for%20property%20for%20sale%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            💬 WhatsApp Query
                        </a>
                    </div>
                </div>
            </section>

            {/* Property Type Cards */}
            <section className="section" style={{ background: 'var(--background)' }} aria-labelledby="types-heading">
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2 id="types-heading">Browse Property for Sale by Type</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Find the right category of property in Ujjain based on your requirement and budget</p>
                    </header>
                    <div className="grid grid-cols-2" style={{ gap: '22px' }}>
                        {[
                            { icon: MapPin, title: 'Plots for Sale in Ujjain', desc: 'Freehold residential & commercial plots across all major areas. RERA-approved and clear title guaranteed.', link: '/plot-for-sale-ujjain', color: '#22c55e', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop' },
                            { icon: Home, title: 'Houses for Sale in Ujjain', desc: 'Independent houses, bungalows & villas from 2BHK to 5BHK. Premium localities to affordable suburbs.', link: '/house-for-sale-ujjain', color: '#3b82f6', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop' },
                            { icon: Building2, title: 'Flats for Sale in Ujjain', desc: '1BHK, 2BHK and 3BHK RERA-registered apartments in premium residential complexes.', link: '/flat-for-sale-ujjain', color: '#a855f7', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop' },
                            { icon: Store, title: 'Commercial Property for Sale', desc: 'Shops, showrooms, offices & warehouses in Ujjain\'s prime commercial zones.', link: '/commercial-property-ujjain', color: '#f59e0b', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop' },
                        ].map((cat) => (
                            <Link key={cat.link} to={cat.link} className="card" style={{ textDecoration: 'none' }} aria-label={cat.title}>
                                <div role="img" aria-label={cat.title} style={{ height: 'clamp(170px,24vw,250px)', background: `linear-gradient(to bottom,transparent 20%,rgba(5,5,16,0.93) 100%),url('${cat.img}') center/cover no-repeat`, display: 'flex', alignItems: 'flex-end', padding: '20px 24px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <cat.icon size={18} color={cat.color} aria-hidden="true" />
                                        <h2 style={{ color: 'white', fontSize: 'clamp(0.95rem,2.2vw,1.3rem)', margin: 0 }}>{cat.title}</h2>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <p className="text-muted" style={{ marginBottom: '14px', lineHeight: '1.7', fontSize: '0.92rem' }}>{cat.desc}</p>
                                    <span style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                        View Listings <ArrowRight size={13} style={{ display: 'inline', marginLeft: '5px', verticalAlign: 'middle' }} />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Buy in Ujjain */}
            <section className="section" style={{ background: 'var(--surface)' }} aria-labelledby="why-ujjain-heading">
                <div className="container">
                    <header style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 52px' }}>
                        <h2 id="why-ujjain-heading">Why Buy Property in Ujjain in 2026?</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Ujjain is experiencing its strongest property market cycle. Four major catalysts are driving demand for property in Ujjain:</p>
                    </header>
                    <div className="grid grid-cols-2" style={{ gap: '22px' }}>
                        {whyBuyUjjain.map((item, idx) => (
                            <article key={idx} className="card">
                                <div className="card-body" style={{ display: 'flex', gap: '16px' }}>
                                    <span style={{ flexShrink: 0 }} aria-hidden="true">{item.icon}</span>
                                    <div>
                                        <h3 style={{ fontSize: 'clamp(1rem,2vw,1.15rem)', marginBottom: '10px' }}>{item.title}</h3>
                                        <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '0.92rem' }}>{item.body}</p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Best Areas */}
            <section className="section" style={{ background: 'var(--background)' }} aria-labelledby="areas-heading">
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2 id="areas-heading">Best Areas for Property in Ujjain</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Each locality offers a distinct investment profile. Find the right area for buying property in Ujjain:</p>
                    </header>
                    <div className="grid grid-cols-4">
                        {areas.map((area) => (
                            <Link key={area.id} to={`/areas/${area.slug}`} className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
                                <div className="card-body" style={{ padding: '20px 14px' }}>
                                    <MapPin size={22} color="var(--accent)" aria-hidden="true" style={{ margin: '0 auto 10px' }} />
                                    <h3 style={{ fontSize: '0.97rem', marginBottom: '6px' }}>{area.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', margin: '0 0 6px' }}>₹{area.avgRate}/sqft</p>
                                    <p className="text-muted" style={{ fontSize: '0.78rem' }}>{area.type}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Legal Checklist */}
            <section className="section" style={{ background: 'linear-gradient(135deg,#0e0e22,#1c1c38)' }} aria-labelledby="legal-heading">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <header style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 id="legal-heading">Legal Checklist Before Buying Property in Ujjain</h2>
                        <div className="accent-line" style={{ margin: '14px auto' }} />
                    </header>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', listStyle: 'none' }}>
                        {legalPoints.map((point, idx) => (
                            <li key={idx} className="card">
                                <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px' }}>
                                    <CheckCircle size={18} color="var(--accent)" aria-hidden="true" style={{ flexShrink: 0 }} />
                                    <span style={{ color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: '1.6' }}>{point}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <p className="text-muted" style={{ marginTop: '24px', textAlign: 'center', lineHeight: '1.8' }}>
                        PropertyUjjain verifies all documents before recommending any property for sale in Ujjain.{' '}
                        <a href="tel:+919826644597" style={{ color: 'var(--accent)', fontWeight: '600' }}>Call for free legal guidance.</a>
                    </p>
                </div>
            </section>


            {/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading="Macro Market Insights: Ujjain Real Estate (2026)"
                        content="Ujjain is arguably Central India\'s most explosive real estate market, structurally catapulted by a ₹20,000 Crore municipal infrastructure influx engineered specifically ahead of the massive Simhastha 2028 mega-event."
                        keyFacts={[
                            "Macro Appreciation: Across all asset classes, properties along the Indore-Ujjain highway corridor are compounding at 18-25% annually.",
                            "Tourism Hyper-Growth: The ₹856 Crore Mahakal Lok corridor has permanently established Ujjain as a perennial, 365-day tourism powerhouse.",
                            "Asset Diversity: The market offers diverse entry points - from ₹15L suburban plots to ₹3Cr+ elite bungalows in Vasant Vihar.",
                            "Strategic Infrastructure: The finalized Indore-Ujjain Metro rail alignment is the primary catalyst dictating future commercial valuations."
                        ]}
                    />
                </div>
            </section>
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '860px' }}>
                    <header style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 44px' }}>
                        <h2 id="faq-heading">FAQs  -  Property for Sale in Ujjain</h2>
                        <div className="accent-line" style={{ margin: '14px auto' }} />
                    </header>
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {faqs.map((faq, idx) => (
                            <details key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: 'clamp(16px,3vw,26px)' }}>
                                <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: '600', fontSize: 'clamp(0.9rem,2vw,1.02rem)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none' }}>
                                    {faq.question}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '12px', flexShrink: 0 }}>+</span>
                                </summary>
                                <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.93rem', marginTop: '12px' }}>{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </div >
            </section >

            {/* CTA */}
            < section style={{ background: 'var(--background)', padding: 'clamp(48px,7vw,90px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }
            }>
                <div className="container">
                    <h2 style={{ marginBottom: '14px' }}>Find Your Ideal Property in Ujjain Today</h2>
                    <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.8' }}>
                        Whether you want to buy property in Ujjain for self-use or investment, Rajendra Kumawat will shortlist verified options matching your budget within 24 hours.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary"><Phone size={17} style={{ marginRight: '8px' }} /> Call Now</a>
                        <Link to="/sell-property-ujjain" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>Want to Sell? →</Link>
                    </div>
                </div>
            </section >
        </>
    );
}




