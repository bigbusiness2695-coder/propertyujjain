import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, CheckCircle, ChevronRight, Home } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { areas } from '../data/areas';

const houseTypes = [
    {
        type: '2 BHK Independent House',
        size: '800–1,200 sq ft',
        priceRange: '₹22L – ₹45L',
        areas: 'Freeganj, Nanakheda, Dewas Road',
        desc: 'Compact independent homes on small plots  -  ideal for young families and first-time buyers. Clear titles, mutation done.',
        features: ['ground + 1 floor', 'tube-well water', 'close to schools'],
    },
    {
        type: '3 BHK House / Duplex',
        size: '1,200–1,800 sq ft',
        priceRange: '₹42L – ₹90L',
        areas: 'Nanakheda, Sethi Nagar, Indore Road',
        desc: 'Most popular family house format in Ujjain. Spacious living on 1.5–2 storey with car parking and modern kitchen.',
        features: ['Car parking', 'Vastu compliant', 'Gated lane'],
    },
    {
        type: '4 BHK Villa / Bungalow',
        size: '1,800–3,000 sq ft',
        priceRange: '₹90L – ₹2.2Cr',
        areas: 'Sethi Nagar, Rishi Nagar, Mahakal Area',
        desc: 'Premium bungalows with garden, multi-car parking, and luxury interiors in Ujjain\'s most sought-after residential pockets.',
        features: ['Garden / lawn', 'RCC construction', 'Premium fittings'],
    },
    {
        type: '5 BHK Farmhouse / Villa Estate',
        size: '3,000–8,000 sq ft',
        priceRange: '₹1.8Cr – ₹6Cr',
        areas: 'Indore Road, Nagziri, Outer Ring Road',
        desc: 'Luxury farmhouses and estate homes on 500–2,000 sq yard plots. Private boundary walls, bore well, and lush green surroundings.',
        features: ['Large compound', 'Swimming pool optional', '24×7 security'],
    },
];

const areaRates = [
    { area: 'Nanakheda', plot: '₹6,000–10,000/yd', house: '₹55L–₹1.8Cr', demand: 'Very High' },
    { area: 'Sethi Nagar', plot: '₹5,500–8,500/yd', house: '₹50L–₹1.5Cr', demand: 'High' },
    { area: 'Freeganj', plot: '₹8,000–12,000/yd', house: '₹45L–₹1.2Cr', demand: 'Very High' },
    { area: 'Indore Road', plot: '₹4,000–7,000/yd', house: '₹38L–₹1.1Cr', demand: 'High' },
    { area: 'Dewas Road', plot: '₹3,500–6,000/yd', house: '₹30L–₹85L', demand: 'Medium-High' },
    { area: 'Rishi Nagar', plot: '₹4,500–7,500/yd', house: '₹42L–₹1.2Cr', demand: 'High' },
    { area: 'Mahakal Area', plot: '₹10,000–18,000/yd', house: '₹75L–₹3Cr', demand: 'Very High' },
    { area: 'Agar Road', plot: '₹3,000–5,000/yd', house: '₹25L–₹70L', demand: 'Medium' },
];

const faqs = [
    { q: 'What is the price of a house in Ujjain in 2026?', a: 'House prices in Ujjain vary by location and size. In budget areas like Agar Road and Nagziri, 2BHK row houses start from ₹22–₹30 lakh. In mid-market zones like Dewas Road and Indore Road, a standard 3BHK independent home typically costs ₹55–₹85 lakh. Premium 4BHK and 5BHK bungalows in Nanakheda, Sethi Nagar, and near the Mahakal Temple start from ₹1.5 crore and go up to ₹3.5 crore or more.' },
    { q: 'Which is the best area to buy a house in Ujjain?', a: 'For established infrastructure and proximity to schools and hospitals, Nanakheda, Vasant Vihar, and Sethi Nagar are the most sought-after residential areas. Freeganj suits buyers who need easy access to Ujjain\'s main commercial area. The Indore Road corridor offers strong long-term appreciation potential due to ongoing highway improvements and the planned Indore-Ujjain Metro.' },
    { q: 'Is it better to buy a flat or an independent house in Ujjain?', a: 'Independent houses generally offer better long-term returns in Ujjain because you own the land, which appreciates over time even as the building ages. Flats are more suitable for buyers who want ready occupancy, gated community facilities, and lower upfront construction responsibility. If you are buying primarily for investment or want the option to expand or rebuild, an independent house is typically the better choice.' },
    { q: 'What legal documents should I check before buying a house in Ujjain?', a: 'Have a lawyer verify an unbroken chain of ownership for at least 30 years through Sub-Registrar records. If the property was developed on converted agricultural land, a Diversion Certificate (Parivartan Patra) is mandatory. The built structure must match the building plan approved by the Ujjain Municipal Corporation (UMC) or UDA. Also obtain a current Encumbrance Certificate to confirm no outstanding loans, and check the mutation (Namantaran) records to ensure property taxes are paid up.' },
    { q: 'Are home loans available for buying houses in Ujjain?', a: 'Yes. SBI, HDFC, ICICI, Axis Bank, and LIC Housing Finance all provide home loans for independent houses in Ujjain. For ready-to-move homes with UDA/UMC-approved plans and a valid Diversion Certificate, banks typically finance 80–85% of the registered value. Bank approval also serves as a useful indicator of the property\'s legal standing, since lenders conduct their own title verification before sanctioning.' },
    { q: 'Are there RERA-approved houses and villas in Ujjain?', a: 'Yes. Any developer building a gated villa project or residential township with more than 8 units or over 500 sq.m of land must register with MP-RERA. Buying within a RERA-registered project ensures the developer is legally bound to deliver promised amenities  -  internal roads, drainage, electricity  -  within a set timeline. You can verify the RERA registration number at rera.mp.gov.in before booking.' },
    { q: 'How has Simhastha 2028 impacted Ujjain house prices?', a: 'The 2028 Simhastha Kumbh Mela has triggered over ₹20,000 crore in government infrastructure spending  -  covering road widening, elevated bridges, water supply upgrades, and ghat redevelopment. Properties along key corridors like Indore Road, Dewas Road, and the Mahakal Temple zone have seen price increases of 25–40% since 2024. This infrastructure is permanent and will continue to support property values well after the event.' },
    { q: 'What is the average rental income for a house in Ujjain?', a: 'A well-maintained 3BHK independent house in areas like Sethi Nagar, Nanakheda, or Rishi Nagar typically rents for ₹15,000–₹25,000 per month. Houses within 2–3 km of the Mahakaleshwar Temple can earn significantly more when used as homestays or guesthouses for pilgrims, with annual yields often reaching 6–8%. Rental income depends on size, condition, furnishing, and proximity to key landmarks.' },
    { q: 'Do Ujjain houses have 24x7 water supply?', a: 'Municipal water in Ujjain is sourced from the Narmada pipeline and Yashwant Sagar dam, and established areas like Sethi Nagar, Vasant Vihar, and Nanakheda receive relatively reliable daily supply. However, most well-maintained houses also have a personal borewell and overhead storage tank to ensure uninterrupted water during summer months (April–June). Ask about both water sources when inspecting any property.' },
    { q: 'How long does property registration take in Ujjain?', a: 'The registration itself at the Ujjain Sub-Registrar\'s office usually takes 2–3 hours, as the process is digitized through the SAMPADA software. However, the preparation before registration  -  drafting the sale deed, obtaining e-stamps, and completing title verification via MP Bhulekh  -  typically takes 7–14 days. If a bank loan is involved, add 15–25 days for the bank\'s internal legal and valuation process.' }
];

export default function HouseForSale() {
    return (
        <>
            <SEOHead
                title="Houses for Sale in Ujjain  -  Bungalows, Villas & Independent Houses 2026"
                description="Buy verified independent houses, bungalows and villas in Ujjain starting ₹22L. Best 2BHK, 3BHK & 4BHK homes in Nanakheda, Sethi Nagar, Mahakal Area & Indore Road. Call Rajendra Kumawat +91 98266 44597."
                canonicalUrl="/house-for-sale-ujjain"
                keywords="house for sale in ujjain, bungalow for sale ujjain, villa for sale ujjain, independent house ujjain, 3bhk house ujjain, 4bhk house ujjain, property ujjain buy house, house price ujjain 2026"
                breadcrumbs={[
                    { name: 'Home', url: '/' },
                    { name: 'Property for Sale', url: '/property-for-sale-ujjain' },
                    { name: 'Houses', url: '/house-for-sale-ujjain' },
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
                        <span style={{ color: 'var(--accent)' }}>Houses</span>
                    </nav>
                    <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
                        VERIFIED · CLEAR TITLE · 2BHK – 5BHK · ALL BUDGETS
                    </p>
                    <h1 style={{ color: 'white', marginBottom: '16px' }}>
                        Houses for Sale in <span style={{ color: 'var(--accent)' }}>Ujjain</span>
                    </h1>
                    <div className="accent-line" style={{ margin: '16px auto 24px' }} />

                    <p style={{ color: '#94a3b8', maxWidth: '700px', margin: '0 auto 16px', lineHeight: '1.85', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Browse independent houses, luxury bungalows and villas across Ujjain\'s best residential areas. Starting from <strong style={{ color: 'white' }}>₹22 lakh</strong>. All properties are legally verified with clear title, mutation done, and encumbrance-free  -  guaranteed by <strong style={{ color: 'white' }}>Rajendra Kumawat</strong>.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '28px' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" aria-label="Call Rajendra Kumawat">
                            <Phone size={17} style={{ marginRight: '8px' }} /> Call: +91 98266 44597
                        </a>
                        <a href="https://wa.me/919826644597?text=I%20am%20looking%20for%20a%20house%20for%20sale%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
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
                            { val: '₹22L', label: 'Starting Price' },
                            { val: '3 BHK', label: 'Most Popular' },
                            { val: '↑15%', label: 'Avg Appreciation' },
                            { val: '500+', label: 'Houses Verified' },
                        ].map(s => (
                            <div key={s.label} style={{ padding: '12px' }}>
                                <div style={{ fontSize: 'clamp(1.2rem,2.5vw,1.6rem)', fontWeight: '800', color: 'var(--accent)', marginBottom: '4px' }}>{s.val}</div>
                                <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* House Types */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>Types of Houses Available in Ujjain</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '580px', margin: '0 auto 40px', fontSize: '0.92rem' }}>
                        From compact 2BHK starter homes to grand farmhouse estates  -  Ujjain has housing options for every family size and budget.
                    </p>
                    <div className="grid grid-cols-2" style={{ gap: '20px' }}>
                        {houseTypes.map((ht, i) => (
                            <div key={i} className="card" style={{ borderLeft: '3px solid var(--accent)' }}>
                                <div className="card-body">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                                        <h3 style={{ fontSize: '1rem', margin: 0 }}>{ht.type}</h3>
                                        <span style={{ background: 'rgba(212,175,55,0.12)', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', padding: '2px 10px', borderRadius: '20px', whiteSpace: 'nowrap' }}>{ht.priceRange}</span>
                                    </div>
                                    <p style={{ color: '#64748b', fontSize: '0.8rem', marginBottom: '8px' }}>📐 {ht.size} · 📍 {ht.areas}</p>
                                    <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.65', marginBottom: '10px' }}>{ht.desc}</p>
                                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                        {ht.features.map(f => (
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

            {/* Area Rates */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '12px' }}>House Prices by Area in Ujjain (2026)</h2>
                    <p style={{ textAlign: 'center', color: '#94a3b8', maxWidth: '560px', margin: '0 auto 32px', fontSize: '0.9rem' }}>
                        Plot rates (per sq yard) and indicative house price ranges across Ujjain\'s key residential zones.
                    </p>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.1)' }}>
                                    {['Area', 'Plot Rate / Sq Yd', 'House Price Range', 'Demand'].map(h => (
                                        <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {areaRates.map((r, i) => (
                                    <tr key={r.area} style={{ borderBottom: '1px solid var(--border)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)' }}>
                                        <td style={{ padding: '10px 16px', fontWeight: '600' }}>
                                            <Link to={`/areas/${r.area.toLowerCase().replace(' ', '-')}`} style={{ color: 'white', textDecoration: 'none' }}>{r.area}</Link>
                                        </td>
                                        <td style={{ padding: '10px 16px', color: 'var(--accent)', fontWeight: '600' }}>{r.plot}</td>
                                        <td style={{ padding: '10px 16px', color: '#cbd5e1' }}>{r.house}</td>
                                        <td style={{ padding: '10px 16px', color: r.demand.includes('Very') ? '#22c55e' : '#94a3b8' }}>{r.demand}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.78rem', marginTop: '10px' }}>
                        * Rates are indicative 2026 averages. Actual prices vary by plot size, road width, and construction quality.
                    </p>
                </div>
            </section>

            {/* Browse by Area */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Find Houses by Area in Ujjain</h2>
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
                        heading="Market Insights: Independent Houses & Villas (2026)"
                        content="Ujjain\'s independent housing market is recording unprecedented demand from high-net-worth local families and NRIs seeking outright, freehold land ownership in mature, fully-developed civic zones like Vasant Vihar and Sethi Nagar."
                        keyFacts={[
                            "Land Appreciation: Independent homes in Ujjain compound at 15-22% YoY strictly due to underlying land value.",
                            "Premium Corridors: 4BHK luxury villas on Indore Road routinely cross the ₹1.5 Crore valuation mark.",
                            "Spiritual Proximity: Bungalows within 2 km of Mahakal Lok command massive premiums for homestay conversion.",
                            "Vastu Compliance: 90% of new independent home buyers heavily prioritize East and North-facing structures."
                        ]}
                    />
                </div>
            </section>

            {/* FAQs */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Houses for Sale in Ujjain</h2>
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
        <Home size={44} color="var(--accent)" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ marginBottom: '14px' }}>Ready to Buy a House in Ujjain?</h2>
        <div className="accent-line" style={{ margin: '0 auto 20px' }} />
        <p style={{ color: '#94a3b8', lineHeight: '1.8', marginBottom: '28px' }}>
            Contact <strong style={{ color: 'white' }}>Rajendra Kumawat</strong> for personalised house options in your preferred area and budget  -  all legally verified with clear titles.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+919826644597" className="btn btn-primary">
                <Phone size={16} style={{ marginRight: '8px' }} /> Call Now
            </a>
            <a href="https://wa.me/919826644597?text=I%20am%20looking%20for%20a%20house%20for%20sale%20in%20Ujjain" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                💬 WhatsApp Us
            </a>
        </div>
    </div>
            </section >
        </>
    );
}




