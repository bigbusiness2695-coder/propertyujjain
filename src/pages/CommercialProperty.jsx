import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ChevronRight, CheckCircle, Building2, MapPin, TrendingUp } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';

const commercialTypes = [
    {
        icon: '🏪',
        title: 'Shops & Showrooms',
        desc: 'High-footfall retail spaces in Freeganj, Tower Chowk and Nanakheda commercial hubs.',
        priceRange: '₹25L – ₹2.5Cr',
        size: '150–2,000 sq ft',
        areas: 'Freeganj, Tower Chowk, Dhanmandi',
        features: ['Main road frontage', 'High pedestrian traffic', 'Clear title & registry'],
    },
    {
        icon: '🏢',
        title: 'Offices & Business Complexes',
        desc: 'Modern office suites and commercial floors for IT, BFSI, finance, legal and service businesses.',
        priceRange: '₹18L – ₹1.8Cr',
        size: '250–5,000 sq ft',
        areas: 'Nanakheda, Freeganj, Indore Road',
        features: ['Lift access', '24×7 security', 'Ample car parking'],
    },
    {
        icon: '🏭',
        title: 'Warehouses & Godowns',
        desc: 'Industrial storage units on Dewas Road and the Industrial Bypass  -  MIDC and MPIDC approved zones.',
        priceRange: '₹40L – ₹3.5Cr',
        size: '2,000–20,000 sq ft',
        areas: 'Dewas Road, Industrial Bypass, Makdon Road',
        features: ['Heavy vehicle access', 'Industrial zone', 'Fire NOC'],
    },
    {
        icon: '🏨',
        title: 'Hospitality & Hotels',
        desc: 'Guest houses, budget hotels and hospitality assets near Mahakal Temple for the booming pilgrim-tourism economy.',
        priceRange: '₹60L – ₹8Cr',
        size: '1,500–10,000 sq ft',
        areas: 'Mahakal Area, Nanakheda, Freeganj',
        features: ['Tourism zone', 'High occupancy demand', 'Revenue-generating asset'],
    },
    {
        icon: '⛽',
        title: 'Petrol Pumps & Fuel Stations',
        desc: 'Highway and city fuel station sites on Indore Road, Dewas Road and Badnagar Road.',
        priceRange: '₹50L – ₹5Cr',
        size: 'By plot area',
        areas: 'Indore Road, Dewas Road, Badnagar Road',
        features: ['Highway frontage', 'High traffic corridor', 'NOC assistance'],
    },
    {
        icon: '🏗',
        title: 'Commercial Plots',
        desc: 'Bare commercial plots in ABCD zones approved for retail, office, and mixed-use development.',
        priceRange: '₹35L – ₹4Cr',
        size: '500–10,000 sq ft',
        areas: 'All corridors of Ujjain',
        features: ['NA plot', 'RERA applicable', 'Loan eligible'],
    },
];

const areaRates = [
    { area: 'Freeganj / Tower Chowk', rate: '₹4,500–7,500/sqft', demand: 'Very High', type: 'Retail / Shop' },
    { area: 'Nanakheda Main Road', rate: '₹3,500–5,500/sqft', demand: 'High', type: 'Office / Showroom' },
    { area: 'Mahakal Area', rate: '₹5,000–9,000/sqft', demand: 'Very High', type: 'Hospitality / Retail' },
    { area: 'Indore Road (Highway)', rate: '₹2,800–4,200/sqft', demand: 'High', type: 'Fuel / Warehouse /Plot' },
    { area: 'Dewas Road Corridor', rate: '₹2,200–3,600/sqft', demand: 'Medium-High', type: 'Warehouse / Industrial' },
    { area: 'Badnagar Road', rate: '₹1,800–2,800/sqft', demand: 'Growing', type: 'Plot / Godown' },
];

const faqs = [
    { q: 'What is the price of a commercial shop in Ujjain?', a: 'A small 150 sqft shop in a developing area can be found for ₹25–35 Lakh. In high-footfall zones like Tower Chowk, Nanakheda Main Road, and central Freeganj, ground-floor commercial space runs ₹5,000–10,000/sqft, putting a road-facing showroom in the ₹1.5–3.5 Crore range. Price is largely determined by pedestrian traffic and road frontage.' },
    { q: 'Which are the best areas for commercial property investment in Ujjain?', a: 'Freeganj and Tower Chowk are the top retail zones, suited for shops selling electronics, clothing, and daily-use goods. Nanakheda is the main commercial hub for offices, banks, and showrooms. Dewas Road works well for warehousing and logistics. Any commercial property within 2 km of the Mahakal Corridor sees strong hospitality and retail demand year-round.' },
    { q: 'Is commercial property a good investment in Ujjain?', a: 'Commercial properties in Ujjain  -  shops, offices, and warehouses  -  typically deliver rental yields of 6–9% per year, compared to 2–3% for residential. Land values in prime commercial corridors have also appreciated 12–18% annually, supported by infrastructure spending ahead of Simhastha 2028 and steady tourism growth from Mahakal Lok.' },
    { q: 'Can I get a loan to buy commercial property in Ujjain?', a: 'Banks including SBI, HDFC, ICICI, and Axis Bank finance commercial properties at 60–70% of the registered value. Interest rates are generally 1–2% higher than home loans, starting around 9.5% p.a. The property must have UMC or TNCP commercial zoning approval and a valid non-agricultural diversion to qualify for financing.' },
    { q: 'What documents are required to buy commercial property in Ujjain?', a: 'Acquiring commercial real estate demands a significantly more rigorous, uncompromising legal audit compared to standard residential transactions. The foundational requirement remains an unbroken, publicly registered 30-year Master Title chain explicitly proving indisputable ownership. If the commercial unit is situated within a multi-story business plaza, verifying its active MP-RERA registration is absolutely non-negotiable. Vitally, you must secure the official Ujjain Municipal Corporation (UMC) or Town and Country Planning (TNCP) blueprints to definitively confirm the specific plot or floor is legally zoned for "Commercial Use." Attempting to operate a business out of a residential-zoned property invites immediate municipal sealing. Finally, you must mandate the extraction of a Diversion Certificate (Parivartan Patra), an active Fire Safety NOC for high-rises, and a verified Encumbrance Certificate proving the asset is untainted by prior corporate debt.' },
    { q: 'Are commercial plots available on the Indore-Ujjain Highway?', a: 'The Indore-Ujjain Highway (NH-52) constitutes the most violently active, hyper-appreciating commercial real estate corridor in the entire Malwa region. Institutional investors and massive corporate entities are aggressively acquiring large-format commercial plots along this specific arterial vector. This overwhelming demand is strictly driven by the finalized alignments for the upcoming 8-lane expressway upgrade and the transformative Indore-Ujjain Metro rail project. Land parcels possessing direct highway frontage are universally targeted for the development of massive luxury resorts, high-capacity fuel stations, sprawling multi-brand automobile showrooms, and strategic logistics hubs. Because this finite supply of highway-fronting NA (Non-Agricultural) commercial land is rapidly depleting, valuations are hyper-inflating. Securing a clean-title, diverted commercial plot on this specific highway represents arguably the most secure, high-upside land banking strategy available in Central India over the next decade.' },
    { q: 'What is the rental income for an office space in Freeganj, Ujjain?', a: 'The Freeganj central business district operates as Ujjain\'s primary economic engine, and office lease rates here reflect its absolute dominance. Unlike peripheral zones, premium corporate leasing in Freeganj is highly standardized. Expect standard, \'bare-shell\' operational floors to command lease rates between ₹25 to ₹35 per sq. ft. per month. However, if you are acquiring and leasing out a fully furnished, \'plug-and-play\' corporate suite equipped with centralized HVAC, modern glass partitioning, high-speed fiber connectivity, and dedicated stilt parking, the rental yield aggressively spikes to ₹45 to ₹65 per sq. ft. per month. Under this premium model, a standard 1,000 sq. ft. high-grade office space positioned on a primary arterial road within Freeganj will reliably and consistently generate a highly lucrative monthly rental income oscillating between ₹45,000 to ₹65,000 from established corporate tenants.' },
    { q: 'Can NRIs buy commercial shops or offices in Ujjain?', a: 'Absolutely. The Ujjain commercial real estate framework is highly optimized to absorb aggressive foreign capital deployment from the Indian diaspora. Regulated explicitly by the Foreign Exchange Management Act (FEMA), Non-Resident Indians (NRIs) and Overseas Citizens of India (OCI) possess the undisputed, unencumbered legal right to freely acquire high-yield commercial assets - including retail shops, corporate office floors, and designated commercial land plots - anywhere within Ujjain without requiring specialized permissions from the Reserve Bank of India (RBI). Furthermore, the financial mechanics are highly favorable: NRIs can legally generate, manage, and repatriate their robust commercial rental income back to their country of residence, provided the capital flows systematically through their authorized NRO (Non-Resident Ordinary) banking accounts and strictly adheres to the mandated Indian taxation frameworks, specifically regarding standard TDS deductions on commercial lease agreements.' },
    { q: 'Is it profitable to invest in a hotel property near Mahakal Temple?', a: 'Investing in hospitality assets within the immediate vicinity of the Mahakaleshwar Temple is currently generating unprecedented, historic wealth. The inauguration of the ₹856 Crore Mahakal Lok corridor permanently eliminated Ujjain\'s reliance on seasonal religious events; the city now sustains a massive, perennial influx of over 1.5 Lakh high-spending tourists every single day. Consequently, any commercial land parcel, operational guest house, or fully-developed boutique hotel positioned within a 2 to 3-kilometer operational radius of the temple complex operates at near 100% maximum capacity year-round. This massive, unyielding demand allows hoteliers to aggressively scale their Average Daily Rates (ADR) and Revenue Per Available Room (RevPAR). Acquiring a commercial asset in this hyper-specific zone and converting it into a structured hospitality operation yields localized, cash-flow returns that effectively dwarf any other commercial sector in the city.' },
    { q: 'What are the GST rules on buying commercial property in Ujjain?', a: 'The Goods and Services Tax (GST) liability during a commercial property acquisition in Ujjain is entirely dictated by the exact construction status of the asset at the moment of registry. If you execute a purchase for an "under-construction" commercial shop, corporate office, or builder-floor that has not yet secured its final municipal approvals, the transaction attracts a mandatory 12% GST burden (which includes the benefit of Input Tax Credit). However, the tax architecture dramatically shifts if you act strategically. According to federal tax law, if you acquire a "ready-to-move-in" commercial asset that has been officially issued a formalized Completion Certificate (CC) or Occupancy Certificate (OC) by the Ujjain Municipal Corporation, the specific transaction is fully exempted, attracting an absolute 0% GST liability, saving you massive upfront capital. Standard state stamp duty charges continue to apply regardless of construction status.' }
];

export default function CommercialProperty() {
    return (
        <>
            <SEOHead
                title="Commercial Property for Sale in Ujjain  -  Shops, Offices & Warehouses 2026"
                description="Buy prime commercial property in Ujjain  -  shops, offices, warehouses and hospitality assets. Starting ₹25L. Best locations: Freeganj, Nanakheda, Mahakal Area. RERA-verified. Call Rajendra Kumawat +91 98266 44597."
                canonicalUrl="/commercial-property-ujjain"
                keywords="commercial property ujjain, shop for sale ujjain, office space ujjain, warehouse ujjain, commercial plot ujjain, showroom ujjain, commercial property investment ujjain, hospitality property ujjain"
                breadcrumbs={[
                    { name: 'Home', url: '/' },
                    { name: 'Property for Sale', url: '/property-for-sale-ujjain' },
                    { name: 'Commercial Property', url: '/commercial-property-ujjain' },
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
                        <span style={{ color: 'var(--accent)' }}>Commercial Property</span>
                    </nav>
                    <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
                        SHOPS · OFFICES · WAREHOUSES · HOSPITALITY · PLOTS
                    </p>
                    <h1 style={{ color: 'white', marginBottom: '16px' }}>
                        Commercial Property in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '16px auto 24px' }} />

                    <p style={{ color: '#94a3b8', maxWidth: '700px', margin: '0 auto 16px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Invest in Ujjain\'s fastest-growing commercial corridors. From retail shops in Freeganj to hospitality assets near Mahakal Temple  -  all properties are RERA-verified with clear legal title. Expert guidance by <strong style={{ color: 'white' }}>Rajendra Kumawat</strong> with 15+ years of commercial real estate experience.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '28px' }}>
                        <a href="tel:+919826644597" className="btn btn-primary">
                            <Phone size={17} style={{ marginRight: '8px' }} /> Call: +91 98266 44597
                        </a>
                        <a href="https://wa.me/919826644597?text=I%20am%20looking%20for%20commercial%20property%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            💬 WhatsApp Query
                        </a>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ background: 'rgba(212,175,55,0.05)', borderBottom: '1px solid var(--border)', padding: '20px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '12px', textAlign: 'center' }}>
                        {[
                            { val: '₹25L', label: 'Starting Price' },
                            { val: '6–9%', label: 'Rental Yield p.a.' },
                            { val: '↑14%', label: 'Annual Appreciation' },
                            { val: '₹9k/sqft', label: 'Max Mahakal Rate' },
                            { val: '15+', label: 'Yrs Expertise' },
                        ].map(s => (
                            <div key={s.label} style={{ padding: '12px' }}>
                                <div style={{ fontSize: 'clamp(1.1rem,2.5vw,1.5rem)', fontWeight: '800', color: 'var(--accent)', marginBottom: '4px' }}>{s.val}</div>
                                <div style={{ fontSize: '0.76rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Commercial Types Grid */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Types of Commercial Property Available in Ujjain</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '580px', margin: '0 auto 40px', fontSize: '0.92rem' }}>
                        From standalone shops to landmark hospitality properties  -  we cover every segment of Ujjain\'s commercial real estate market.
                    </p>
                    <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                        {commercialTypes.map((ct, i) => (
                            <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                <div className="card-body">
                                    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '12px' }}>
                                        <span style={{ fontSize: '2rem', flexShrink: 0 }}>{ct.icon}</span>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '6px', marginBottom: '6px' }}>
                                                <h3 style={{ fontSize: '1rem', margin: 0 }}>{ct.title}</h3>
                                                <span style={{ background: 'rgba(212,175,55,0.12)', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', padding: '2px 10px', borderRadius: '20px', whiteSpace: 'nowrap' }}>{ct.priceRange}</span>
                                            </div>
                                            <p style={{ color: '#64748b', fontSize: '0.79rem', margin: '0 0 8px' }}>📐 {ct.size} · 📍 {ct.areas}</p>
                                        </div>
                                    </div>
                                    <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.65', marginBottom: '10px' }}>{ct.desc}</p>
                                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                        {ct.features.map(f => (
                                            <span key={f} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.79rem', color: '#22c55e' }}>
                                                <CheckCircle size={10} /> {f}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Area Rates Table */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Commercial Property Rates by Location in Ujjain (2026)</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '560px', margin: '0 auto 32px', fontSize: '0.9rem' }}>
                        Area-wise commercial property rates updated for 2026  -  Mahakal Corridor development has significantly pushed premiums in central zones.
                    </p>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.1)' }}>
                                    {['Area / Location', 'Rate per Sq ft', 'Buyer Demand', 'Best For'].map(h => (
                                        <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {areaRates.map((r, i) => (
                                    <tr key={r.area} style={{ borderBottom: '1px solid var(--border)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                                        <td style={{ padding: '10px 16px', fontWeight: '600' }}>{r.area}</td>
                                        <td style={{ padding: '10px 16px', color: 'var(--accent)', fontWeight: '700' }}>{r.rate}</td>
                                        <td style={{ padding: '10px 16px', color: r.demand.includes('Very') ? '#22c55e' : '#94a3b8' }}>{r.demand}</td>
                                        <td style={{ padding: '10px 16px', color: '#94a3b8', fontSize: '0.84rem' }}>{r.type}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.78rem', marginTop: '10px' }}>
                        * Rates are indicative market averages for 2026. Actual prices vary by property condition, road frontage, and floor level.
                    </p>
                </div>
            </section>

            {/* Why Invest */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '860px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Why Invest in Commercial Property in Ujjain?</h2>
                    <div className="accent-line" style={{ margin: '0 auto 32px' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '20px' }}>
                        {[
                            { icon: <TrendingUp size={22} color="var(--accent)" />, title: 'Mahakal Corridor Boom', text: 'The ₹800 crore Mahakal Lok project has tripled tourism and created massive demand for retail and hospitality assets in the temple zone.' },
                            { icon: '🏙', title: 'Smart City Development', text: "Ujjain is part of India\'s Smart City Mission with ₹1,200+ crore infrastructure projects improving connectivity, drainage, and commercial zones." },
                            { icon: '🚄', title: 'Connectivity Advantage', text: 'Located on NH-52 (Indore-Ujjain), proximity to Dewas MIDC, and upcoming Indore Metro extension increases commercial catchment significantly.' },
                            { icon: '💰', title: '6–9% Rental Yield', text: 'Commercial properties in Ujjain deliver 6–9% gross rental yield  -  significantly outperforming residential assets that average 2–3%.' },
                        ].map((item, i) => (
                            <div key={i} className="card">
                                <div className="card-body" style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: typeof item.icon === 'string' ? '2rem' : '1rem', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>{item.title}</h3>
                                    <p style={{ color: '#94a3b8', fontSize: '0.87rem', lineHeight: '1.7', margin: 0 }}>{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
                {/* ── MARKET INSIGHTS SECTION ── */}
                <section className="section" aria-labelledby="market-insights-heading">
                    <div className="container" style={{ padding: '0 16px' }}>
                        <AIFeaturedSnippet
                            heading="Market Insights: Corporate & Commercial Real Estate (2026)"
                            content="Ujjain\'s commercial sector is generating unparalleled cash flow, driven by the ₹856 crore Mahakal Lok corridor expanding retail operations and the ₹1,200 crore Smart City infrastructure propelling office demand in Nanakheda."
                            keyFacts={[
                                "Retail Yields: Prime shops in Freeganj & Tower Chowk are generating 7-9% annual rent.",
                                "Warehouse Boom: Logistics spaces on Dewas Road are experiencing massive corporate leasing demand.",
                                "Hospitality ROI: Boutique hotels within 2 km of Mahakal Lok operate at near 100% capacity.",
                                "Office Spaces: Plug-and-play corporate suites in Nanakheda command ₹35-50/sq.ft monthly."
                            ]}
                        />
                    </div>
                </section>

                {/* FAQs */}
                <section className="section" style={{ background: 'var(--background)' }}>
                    <div className="container" style={{ maxWidth: '860px' }}>
                        <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Commercial Property in Ujjain</h2>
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
            {/* CTA */ }
            < section className = "section" style = {{ background: 'var(--background)', textAlign: 'center' }
}>
    <div className="container" style={{ maxWidth: '620px' }}>
        <Building2 size={44} color="var(--accent)" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ marginBottom: '14px' }}>Enquire About Commercial Property in Ujjain</h2>
        <div className="accent-line" style={{ margin: '0 auto 20px' }} />
        <p style={{ color: '#94a3b8', lineHeight: '1.8', marginBottom: '28px' }}>
            Share your commercial requirement with <strong style={{ color: 'white' }}>Rajendra Kumawat</strong> and get a personalised list of verified options within 24 hours.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+919826644597" className="btn btn-primary">
                <Phone size={16} style={{ marginRight: '8px' }} /> Call Now
            </a>
            <a href="https://wa.me/919826644597?text=I%20need%20commercial%20property%20in%20Ujjain" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                💬 WhatsApp Us
            </a>
        </div>
    </div>
            </section >
        </>
    );
}




