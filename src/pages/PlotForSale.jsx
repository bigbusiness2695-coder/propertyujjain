import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, CheckCircle, ArrowRight, TrendingUp, Shield, AlertTriangle, Globe, Train, Landmark, Factory, MessageCircle, FileText, Users } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import LeadForm from '../components/LeadForm';
import { areas } from '../data/areas';

/* ── Data ─────────────────────────────────────────────────── */

const priceTable = [
    { zone: 'Dewas Road Corridor', size: '600–2,000 sq.ft', range: '₹2,800–₹4,000', status: 'High Growth', link: '/areas/dewas-road' },
    { zone: 'Indore Road / NH-52', size: '800–2,500 sq.ft', range: '₹3,000–₹4,500', status: 'Appreciating', link: '/areas/indore-road' },
    { zone: 'Nanakheda & Jawahar Nagar', size: '800–1,800 sq.ft', range: '₹5,000–₹7,000+', status: 'Premium', link: '/areas/nanakheda' },
    { zone: 'Sethi Nagar & Freeganj', size: '600–1,500 sq.ft', range: '₹3,500–₹5,000', status: 'Stable', link: '/areas/sethi-nagar' },
    { zone: 'Nagziri & Agar Road', size: '600–1,200 sq.ft', range: '₹2,000–₹3,000', status: 'Affordable Entry', link: '/areas/nagziri' },
    { zone: 'Mahakal Proximity Zone', size: '500–1,000 sq.ft', range: '₹6,000–₹10,000+', status: 'Premium / Limited', link: '/areas/mahakal-area' },
    { zone: 'Vikram Udyogpuri / Airport', size: '800–3,000 sq.ft', range: '₹2,500–₹3,500', status: 'Emerging', link: '/areas/indore-road' },
];

const catalysts = [
    { Icon: Landmark, color: '#f59e0b', title: 'Simhastha Kumbh 2028  -  ₹20,000 Crore City Transformation', body: '₹18,840 crore across 523 infrastructure projects: permanent basalt-stone ghats, a new multi-specialty hospital, ₹919.94 crore Kanha Diversion Project, ₹5,000 crore Kumbh City complex. Up to 30 crore devotees expected. This is permanent infrastructure  -  roads, hospitals, water systems  -  that benefits property owners for decades.' },
    { Icon: Train, color: '#3b82f6', title: 'Indore–Ujjain Metro  -  50-Minute Regional Connectivity', body: 'Scheduled for completion before Simhastha 2028. Connects Lavkush Chouraha (Indore) to Ujjain Railway Station via 11 stations with a 4.5 km underground stretch. Reduces the 2-hour commute to under 50 minutes. The metro route directly overlaps with the Indore Road corridor  -  unlocking significant land value appreciation.' },
    { Icon: TrendingUp, color: '#22c55e', title: 'Eight-Lane Indore–Ujjain Highway Upgrade', body: 'Indore–Ujjain Road widened to eight lanes ahead of Simhastha 2028. Combined with the Metro, this makes the Indore–Ujjain corridor one of Central India\'s most connected real estate belts. Plots along this corridor are at early-appreciation pricing right now.' },
    { Icon: Globe, color: '#a78bfa', title: 'Mahakal Lok Corridor  -  Phase 2 (₹310.22 Crore)', body: 'Phase 1 tripled Ujjain\'s footfall to nearly 3 crore visitors. Phase 2 expands the temple\'s premises from 2.82 to 47 hectares. Includes Maharajwada, Mahal Gate, Ramghat façade, and Begam Bagh Road redevelopment  -  funded partly through CITIIS / AFD. Properties near the Mahakal zone command a permanent premium.' },
    { Icon: Factory, color: '#f97316', title: 'Vikram Udyogpuri Industrial Corridor & Airport Expansion', body: 'Proximity to the Delhi–Mumbai Industrial Corridor (DMIC) node and the upcoming expansion of Ujjain\'s Sadaval helipad and airstrip add long-term industrial demand. Narwar Pride, a RERA-approved plotted township in Vikram Udyogpuri, sits just 2 km from the upcoming international airport  -  a signal of the emerging western growth axis.' },
];

const localityGuide = [
    { name: 'Dewas Road Corridor', tag: 'Best for Long-Term Investors', color: '#22c55e', price: '₹2,800–₹4,000/sq.ft', stage: 'Early to mid-appreciation', link: '/areas/dewas-road', body: 'Most recommended zone for investor-grade plotted purchases. Benefits from Simhastha arterial road upgrades, Dewas-Maksi Highway improvements, and increasing township density. Township projects near Hamukhedi and Bijasan Mata Mandir offer garden-facing and corner plots with 40-foot road access. Best for 4–7 year hold.' },
    { name: 'Indore Road / NH-52', tag: 'Best for Metro-Linked Appreciation', color: '#3b82f6', price: '₹3,000–₹4,500/sq.ft', stage: 'Mid-appreciation, accelerating', link: '/areas/indore-road', body: 'Where the Metro effect and highway upgrade converge. RERA-approved projects like Dream Lake View City and Laabham Kunj Vihar offer gated community living opposite Prestige University. Prices expected to rise sharply as Metro nears completion. Best for 5–10 year investors and Indore–Ujjain commuters.' },
    { name: 'Nanakheda & Jawahar Nagar', tag: 'Premium Residential Destination', color: '#f59e0b', price: '₹5,000–₹7,000+/sq.ft', stage: 'Premium, stable to growing', link: '/areas/nanakheda', body: "Ujjain\'s most established modern residential locality near Cosmos Mall and educational institutions. New premium plotted projects exceed ₹7,000/sq.ft. Best for end-users building independent homes and families seeking organised township culture." },
    { name: 'Sethi Nagar & Freeganj', tag: 'Stability & Mature Rental Market', color: '#ec4899', price: '₹3,500–₹5,000/sq.ft', stage: 'Stable, matured', link: '/areas/sethi-nagar', body: "For buyers prioritising rental income and long-term price stability. Ujjain\'s mature residential heartland  -  family-friendly, good civic infrastructure, consistent demand from renters and buyers. Limited new inventory keeps supply tight." },
    { name: 'Nagziri & Agar Road', tag: 'Affordable Entry Points', color: '#14b8a6', price: '₹2,000–₹3,000/sq.ft', stage: 'Entry-level, rising', link: '/areas/nagziri', body: 'Best entry-level pricing for first-time buyers and budget-conscious investors. Plots available in the ₹20–45 lakh range for 1,000–1,500 sq.ft. Infrastructure spillover from Simhastha works expected to lift appreciation here over the medium term.' },
    { name: 'Mahakal Proximity Zone', tag: 'Spiritual Premium, Limited Supply', color: '#f59e0b', price: '₹6,000–₹10,000+/sq.ft', stage: 'Premium  -  extremely limited', link: '/areas/mahakal-area', body: 'Highest premiums in Ujjain. Available inventory extremely limited  -  acquisitions are typically long-term holds or hospitality plays (hotels, dharamshalas, restaurants). A corner plot on this corridor recently listed for hotel and restaurant development.' },
    { name: 'Vikram Udyogpuri / Airport Zone', tag: 'Emerging Industrial-Residential Belt', color: '#a78bfa', price: '₹2,500–₹3,500/sq.ft', stage: 'Early-stage, 5–8 yr upside', link: '/areas/indore-road', body: 'Near the upcoming international airport and adjacent to the industrial corridor. RERA-approved projects like Narwar Pride (50-foot internal roads, gated security, landscaping) offer transparency. Best for buyers willing to absorb a 5–8 year appreciation wait.' },
];

const legalChecklist = [
    { item: 'RERA Registration', desc: 'For any township or coloniser project  -  verify at rera.mp.gov.in. Provides consumer protection on delivery, specifications, and developer accountability.' },
    { item: 'Diversion Certificate (Parivartan Patra)', desc: 'Agricultural land must have a valid diversion certificate converting it to residential / commercial use. Without this, construction is illegal even if you hold a sale deed.' },
    { item: 'Approved Layout Plan', desc: 'Colony layout must be approved by UDA (Ujjain Development Authority) or the relevant municipal body. Request a stamped copy before booking.' },
    { item: 'Clear Title Chain  -  30 Years Minimum', desc: 'Commission an independent lawyer to trace ownership for at least 30 years. Check for disputes, family partition complications, or encumbrances.' },
    { item: 'Encumbrance Certificate', desc: 'Obtain from the Sub-Registrar\'s office to confirm no outstanding loans, mortgages, or legal disputes are attached to the plot.' },
    { item: 'Road Access Documentation', desc: 'Confirm the plot has legal road access. Landlocked plots (no legal road frontage) cannot receive construction approval.' },
    { item: "Collector\'s Guideline Rate", desc: 'Verify the government registered guideline rate  -  understand the minimum stamp duty valuation and avoid underpayment penalties.' },
    { item: 'Bank Loan as a Secondary Check', desc: 'Banks conduct independent legal and technical verification before sanctioning  -  applying for a loan acts as a free second layer of buyer protection.' },
];

const plotVsFlat = [
    { factor: 'Long-term appreciation', plot: 'High  -  land scarcity supports premium growth', flat: 'Moderate  -  building value depreciates' },
    { factor: 'Immediate occupancy', plot: 'No  -  construction required', flat: 'Yes  -  ready or under-construction' },
    { factor: 'Maintenance cost', plot: 'Near zero until construction', flat: 'Monthly society charges apply' },
    { factor: 'Construction flexibility', plot: 'Complete freedom  -  house, rental, commercial', flat: 'None  -  fixed unit' },
    { factor: 'Bank financing', plot: 'Available with clear legal documents', flat: 'Straightforward home loan' },
    { factor: 'Best for...', plot: 'Investors, joint families, NRIs, long-term hold', flat: 'End-users needing immediate home' },
];

const faqs = [
    { q: 'What is the average plot price in Ujjain in 2026?', a: 'Plot prices in Ujjain vary significantly by location. Peripheral areas like Agar Road and Nagziri start around ₹2,000–₹3,000 per sq.ft, while mid-market corridors such as Dewas Road, Indore Road, and Sethi Nagar range from ₹2,800–₹5,000 per sq.ft. Premium localities like Nanakheda and Vasant Vihar typically start at ₹7,000 per sq.ft, and plots near the Mahakal Lok corridor can exceed ₹10,000 per sq.ft for corner or road-facing positions.' },
    { q: 'Which area is best for investment plots in Ujjain right now?', a: 'For near-term appreciation, the Indore Road (NH-52) corridor is currently the strongest performer, benefiting from the 8-lane highway upgrade and the upcoming Indore-Ujjain Metro. Dewas Road is a solid mid-term option with established infrastructure and steady demand. Buyers with a longer 7–10 year horizon may find good value in the Vikram Udyogpuri and airport zone, which are in early-stage development.' },
    { q: 'Is RERA registration mandatory for plotted township projects in Ujjain?', a: 'Yes. Under the Real Estate (Regulation and Development) Act, any developer selling plots in a layout exceeding 500 sq.m or 8 units must register with MP-RERA before marketing or accepting bookings. Always verify the RERA registration number at rera.mp.gov.in before paying any advance. Buying from an unregistered project removes all legal protections if the developer fails to deliver promised amenities.' },
    { q: 'What is a diversion certificate and why is it important?', a: 'A Diversion Certificate (Parivartan Patra) is a government order that converts land from agricultural to residential or commercial use. Most undeveloped land on Ujjain\'s outskirts is classified as agricultural, and constructing on it without diversion is illegal. Without this certificate, banks will not finance the property, and any structure built on it can be demolished by municipal authorities.' },
    { q: 'Can I get a bank loan to buy a plot in Ujjain?', a: 'Yes. Major banks including SBI, HDFC, ICICI, and Bank of Baroda offer plot loans in Ujjain. The plot must be within a UDA-approved layout, have a valid Diversion Certificate, and carry MP-RERA registration if part of a new township. Banks typically finance 70–80% of the registered value. The bank\'s own legal and technical review also serves as a useful secondary check on the property\'s documentation.' },
    { q: 'What is the impact of Simhastha 2028 on plot prices in Ujjain?', a: 'The 2028 Simhastha Kumbh Mela has prompted the MP government to invest over ₹20,000 crore in city infrastructure  -  including road widening, new bridges, water supply expansion, and ghat development. Plot prices along key corridors like Indore Road, Dewas Road, and the Mahakal Temple vicinity have risen 25–40% since 2024 as buyers factor in these upgrades. This infrastructure will remain after the festival and benefit property owners long-term.' },
    { q: 'Is buying a plot better than buying a flat in Ujjain?', a: 'Plots generally offer better long-term appreciation in Ujjain because land is scarce and appreciates while buildings depreciate. Plot owners also have full construction flexibility and pay no monthly maintenance until they build. Flats suit buyers who need immediate housing, a gated community, or access to shared amenities. The right choice depends on whether you need to move in now or are buying primarily as an investment.' },
    { q: 'How do I verify a plot\'s legal status before buying?', a: 'Start by having a lawyer run a 30-year title search through the Sub-Registrar\'s records to confirm clear ownership. Check that the plot has a valid Diversion Certificate, an approved layout from UMC or UDA, and a current Encumbrance Certificate confirming no outstanding mortgages or disputes. Cross-reference the Khasra number on the MP Bhulekh portal to confirm the revenue records match the physical plot.' },
    { q: 'Can NRIs buy plots in Ujjain?', a: 'Yes. NRIs and OCI cardholders can legally purchase residential and commercial plots in Ujjain under FEMA guidelines. The only restriction is that agricultural land, plantation land, and farmhouses cannot be purchased by NRIs. If a plot is currently classified as agricultural, the seller must obtain a Diversion Certificate to reclassify it before the sale can be registered.' },
    { q: 'What are the stamp duty charges for plot registration in Ujjain?', a: 'Stamp duty and registration charges in Madhya Pradesh typically total 9–12% of the transaction value or the Collector Guideline Rate, whichever is higher. This includes state stamp duty (5–7%), a municipal or Janpad Panchayat surcharge depending on the plot\'s location, and the Sub-Registrar\'s registration fee. Registrations must reflect the actual transaction amount  -  under-reporting to reduce stamp duty attracts financial penalties under state law.' }
];

const relatedLinks = [
    { label: 'Ujjain Property Rates', link: '/ujjain-property-rates', Icon: TrendingUp },
    { label: 'Houses for Sale', link: '/house-for-sale-ujjain', Icon: MapPin },
    { label: 'Sell My Plot', link: '/sell-plot-in-ujjain', Icon: FileText },
    { label: 'RERA Projects', link: '/rera-approved-projects-in-ujjain', Icon: CheckCircle },
    { label: 'Colonisers in Ujjain', link: '/colonisers-in-ujjain', Icon: Landmark },
    { label: 'Investment Guide', link: '/is-ujjain-good-for-property-investment', Icon: Globe },
    { label: 'Price Forecast 2030', link: '/ujjain-property-price-prediction-2030', Icon: TrendingUp },
    { label: 'Property Checklist', link: '/property-verification-checklist-ujjain', Icon: Shield },
];

const statusColor = { 'High Growth': '#22c55e', 'Appreciating': '#3b82f6', 'Premium': '#f59e0b', 'Stable': '#94a3b8', 'Affordable Entry': '#14b8a6', 'Premium / Limited': '#ec4899', 'Emerging': '#a78bfa' };

/* ── Component ──────────────────────────────────────────────── */

export default function PlotForSale() {
    return (
        <>
            <SEOHead
                title="Plots for Sale in Ujjain – Verified Residential & Investment Land (2026 Guide)"
                description="Find verified plots for sale in Ujjain with real 2026 pricing, RERA status, and locality analysis. Covering Dewas Road, Indore Road, Nanakheda & Mahakal zone. Buyers and sellers welcome."
                canonicalUrl="/plot-for-sale-ujjain"
                keywords="plot for sale in ujjain, residential plots ujjain, land for sale ujjain, investment plots ujjain 2026, plot price ujjain, buy land in ujjain, gated township plots ujjain"
            />
            <SchemaMarkup type="BreadcrumbList" data={{ breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Ujjain Real Estate', url: '/property-for-sale-ujjain' }, { name: 'Plots for Sale in Ujjain', url: '/plot-for-sale-ujjain' }] }} />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />
            <SchemaMarkup type="LocalBusiness" />

            {/* ── HERO ──────────────────────────────────────────────── */}
            <section style={{ background: 'linear-gradient(160deg,rgba(5,5,16,0.85) 0%,rgba(10,10,26,0.7) 100%),url("/images/plot-land.webp") center/cover no-repeat', padding: 'clamp(56px,9vw,110px) 0 clamp(44px,6vw,80px)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,1fr) minmax(280px,380px)', gap: 'clamp(32px,5vw,64px)', alignItems: 'start' }}>
                        <div>
                            <nav aria-label="Breadcrumb" style={{ marginBottom: '18px' }}>
                                <ol style={{ display: 'flex', gap: '6px', listStyle: 'none', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    <li><Link to="/" style={{ color: 'var(--accent)' }}>Home</Link></li>
                                    <li>/</li>
                                    <li><Link to="/property-for-sale-ujjain" style={{ color: 'var(--accent)' }}>Ujjain Real Estate</Link></li>
                                    <li>/</li>
                                    <li style={{ color: 'white' }}>Plots for Sale in Ujjain</li>
                                </ol>
                            </nav>
                            <p style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '14px' }}>VERIFIED · RERA-CHECKED · 2026 PRICING</p>
                            <h1 style={{ color: 'white', marginBottom: '18px' }}>
                                Plots for Sale in <span style={{ color: 'var(--accent)' }}>Ujjain</span>  -  Verified Residential &amp; Investment Land Guide (2026)
                            </h1>

                            <p style={{ color: '#94a3b8', fontSize: 'clamp(0.95rem,2.2vw,1.1rem)', lineHeight: '1.85', marginBottom: '16px', maxWidth: '620px' }}>
                                If you are searching for a <strong style={{ color: 'white' }}>plot for sale in Ujjain</strong>, 2026 marks a defining moment. From the ₹20,000 crore Simhastha 2028 development plan to the Indore–Ujjain Metro, Mahakal Lok Phase 2, and an eight-lane highway upgrade  -  the foundations for long-term land appreciation are being laid right now.
                            </p>
                            <div style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)', borderRadius: '10px', padding: '14px 18px', marginBottom: '28px', maxWidth: '580px' }}>
                                <p style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '0.85rem', margin: '0 0 4px' }}>⚡ Quick Fact</p>
                                <p style={{ color: '#94a3b8', fontSize: '0.87rem', margin: 0, lineHeight: '1.7' }}>Over ₹18,840 crore has been earmarked across 523 infrastructure works ahead of Simhastha 2028 (March 27 – May 27, 2028). This is permanent infrastructure  -  roads, hospitals, ghats, water systems  -  that benefits property owners long after the festival ends.</p>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <a href="tel:+919826644597" className="btn btn-primary"><Phone size={15} style={{ marginRight: '7px' }} /> +91 98266 44597</a>
                                <a href="https://wa.me/919826644597?text=I%20am%20looking%20for%20a%20plot%20for%20sale%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.4)' }}><MessageCircle size={15} style={{ marginRight: '7px' }} /> WhatsApp</a>
                            </div>
                        </div>
                        <div className="card" style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', background: 'rgba(10,10,26,0.92)', border: '1px solid var(--border)' }}>
                            <div className="card-body" style={{ padding: 'clamp(20px,3vw,32px)' }}>
                                <LeadForm title="Find Best Plot in Ujjain" subtitle="Share your budget and area  -  we\'ll shortlist verified plots within 24 hrs." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── WHY PLOTS IN UJJAIN ───────────────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 44px' }}>
                        <h2>Why Invest in Plots in Ujjain? The 2026 Case</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Unlike apartments, plotted land offers a unique combination of flexibility, appreciation potential, and low ongoing costs.</p>
                    </header>
                    <div className="grid grid-cols-3" style={{ gap: '16px', maxWidth: '1000px', margin: '0 auto' }}>
                        {[
                            { title: 'Higher Long-Term Appreciation', body: 'Land scarcity near spiritual destinations creates supply constraints that support price growth over time.' },
                            { title: 'Complete Build Flexibility', body: 'You decide when, what, and how to construct  -  independent house, rental unit, or commercial use.' },
                            { title: 'Zero Maintenance Cost', body: 'Unlike flat owners paying monthly maintenance, plot owners have near-zero holding costs until construction.' },
                            { title: 'Multi-Generational Wealth', body: 'Plots in Ujjain have historically been held across generations, creating stable family assets.' },
                            { title: 'Strong Resale Market', body: 'Demand from NRI buyers, religious tourists, and retirees creates a liquid secondary market.' },
                            { title: 'Rental Income Potential', body: 'Plots near temples, railway stations, and Mahakal Lok yield 6–8% annual rental returns when developed.' },
                        ].map((item, i) => (
                            <article key={i} className="card">
                                <div className="card-body">
                                    <CheckCircle size={20} color="var(--accent)" style={{ marginBottom: '10px' }} />
                                    <h3 style={{ fontSize: '0.97rem', marginBottom: '8px' }}>{item.title}</h3>
                                    <p className="text-muted" style={{ fontSize: '0.87rem', lineHeight: '1.75', margin: 0 }}>{item.body}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 5 INFRASTRUCTURE CATALYSTS ───────────────────────── */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 44px' }}>
                        <h2>5 Infrastructure Catalysts Driving Plot Values in Ujjain (2026–2030)</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                    </header>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '900px', margin: '0 auto' }}>
                        {catalysts.map((c, i) => (
                            <article key={i} className="card">
                                <div className="card-body" style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${c.color}15`, border: `1px solid ${c.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <c.Icon size={22} color={c.color} strokeWidth={1.8} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1rem', marginBottom: '8px' }}>{i + 1}. {c.title}</h3>
                                        <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '0.9rem', margin: 0 }}>{c.body}</p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── LOCALITY GUIDE ────────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 44px' }}>
                        <h2>Best Areas to Buy Plots in Ujjain  -  2026 Locality Guide</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Each micro-market offers a different risk-reward profile. Here is a detailed breakdown based on current market data and infrastructure proximity.</p>
                    </header>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        {localityGuide.map((l, i) => (
                            <article key={i} className="card" style={{ borderLeft: `3px solid ${l.color}` }}>
                                <div className="card-body">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                                        <div>
                                            <h3 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>{l.name}</h3>
                                            <span style={{ fontSize: '0.75rem', fontWeight: '700', color: l.color, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{l.tag}</span>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <strong style={{ color: 'var(--accent)', display: 'block', fontSize: '1rem' }}>{l.price}</strong>
                                            <span className="text-muted" style={{ fontSize: '0.78rem' }}>Stage: {l.stage}</span>
                                        </div>
                                    </div>
                                    <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '0.9rem', margin: '0 0 14px' }}>{l.body}</p>
                                    <Link to={l.link} style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '5px', textDecoration: 'none' }}>
                                        View {l.name} Area Details <ArrowRight size={13} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PRICE TABLE ──────────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '36px' }}>
                        <h2>Ujjain Plot Price Guide  -  2026 Market Data by Locality</h2>
                        <div className="accent-line" style={{ margin: '14px auto 16px' }} />
                        <p className="text-muted" style={{ fontSize: '0.88rem' }}>Verified from 99acres, OLX, RealEstateIndia.com, and local dealer data as of February 2026.</p>
                    </header>
                    <div style={{ overflowX: 'auto', borderRadius: '14px', border: '1px solid var(--border)' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.8rem,1.7vw,0.92rem)' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.07)', borderBottom: '1px solid var(--border)' }}>
                                    {['Zone / Area', 'Plot Size (Typical)', 'Price Range (₹/sq.ft)', 'Status'].map(h => (
                                        <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {priceTable.map((row, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                                        <td style={{ padding: '14px 16px' }}><Link to={row.link} style={{ color: 'var(--text-main)', fontWeight: '700' }}>{row.zone}</Link></td>
                                        <td style={{ padding: '14px 16px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{row.size}</td>
                                        <td style={{ padding: '14px 16px', color: 'var(--accent)', fontWeight: '700' }}>{row.range}</td>
                                        <td style={{ padding: '14px 16px' }}>
                                            <span style={{ fontSize: '0.75rem', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', background: `${statusColor[row.status]}18`, color: statusColor[row.status], border: `1px solid ${statusColor[row.status]}30` }}>{row.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-muted" style={{ marginTop: '12px', fontSize: '0.78rem', textAlign: 'center' }}>
                        Prices vary based on road access width, layout approval status, corner/park-facing position, and legal documentation. <a href="tel:+919826644597" style={{ color: 'var(--accent)', fontWeight: '600' }}>Call for latest pricing.</a>
                    </p>
                </div>
            </section>

            {/* ── LEGAL CHECKLIST ──────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px,1fr) minmax(280px,380px)', gap: 'clamp(32px,5vw,60px)', alignItems: 'start' }}>
                        <div>
                            <h2 style={{ marginBottom: '14px' }}>Complete Legal Checklist Before Buying a Plot in Ujjain</h2>
                            <div className="accent-line" style={{ marginBottom: '20px' }} />
                            <p className="text-muted" style={{ lineHeight: '1.85', marginBottom: '24px', fontSize: '0.93rem' }}>Legal due diligence is the single most important step in any plotted purchase. Never pay a booking amount without verifying every item below.</p>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', listStyle: 'none' }}>
                                {legalChecklist.map((l, i) => (
                                    <li key={i} style={{ display: 'flex', gap: '12px' }}>
                                        <CheckCircle size={16} color="var(--accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                                        <div>
                                            <strong style={{ display: 'block', fontSize: '0.92rem', marginBottom: '2px' }}>{l.item}</strong>
                                            <span className="text-muted" style={{ fontSize: '0.84rem', lineHeight: '1.6' }}>{l.desc}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            {/* Buyer Alert */}
                            <div style={{ marginTop: '24px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '10px', padding: '14px 18px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                <AlertTriangle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <div>
                                    <p style={{ color: '#ef4444', fontWeight: '700', fontSize: '0.85rem', margin: '0 0 4px' }}>⚠️ Buyer Alert</p>
                                    <p className="text-muted" style={{ fontSize: '0.83rem', margin: 0, lineHeight: '1.6' }}>The MP government repealed the UDA Land Pooling Scheme in December 2025 following farmer body (BKS) protests. Buyers should verify that any plot in newly proposed development zones is not subject to pending government acquisition notifications.</p>
                                </div>
                            </div>
                            <Link to="/property-verification-checklist-ujjain" className="btn btn-outline" style={{ marginTop: '20px', display: 'inline-flex', color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                                Full Property Checklist <ArrowRight size={14} style={{ marginLeft: '8px' }} />
                            </Link>
                        </div>
                        <div className="card" style={{ background: 'linear-gradient(135deg,rgba(212,175,55,0.07),rgba(212,175,55,0.02))', border: '1px solid rgba(212,175,55,0.2)' }}>
                            <div className="card-body" style={{ padding: 'clamp(24px,4vw,40px)', textAlign: 'center' }}>
                                <Shield size={52} color="var(--accent)" style={{ margin: '0 auto 18px', display: 'block' }} />
                                <h3 style={{ marginBottom: '12px' }}>We Verify Every Plot</h3>
                                <p className="text-muted" style={{ lineHeight: '1.8', marginBottom: '24px', fontSize: '0.92rem' }}>PropertyUjjain verifies title, khasra, diversion certificate, and encumbrance before recommending any land for sale in Ujjain. Your investment is protected.</p>
                                <a href="tel:+919826644597" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '12px' }}><Phone size={15} style={{ marginRight: '8px' }} /> +91 98266 44597</a>
                                <a href="https://wa.me/919826644597?text=I%20want%20to%20buy%20a%20plot%20in%20Ujjain." target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', color: 'var(--accent)', borderColor: 'var(--accent)' }}><MessageCircle size={15} style={{ marginRight: '8px' }} /> WhatsApp Us</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PLOT vs FLAT ─────────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '36px' }}>
                        <h2>Plot vs Flat in Ujjain  -  Which Makes More Sense for You?</h2>
                        <div className="accent-line" style={{ margin: '14px auto 16px' }} />
                        <p className="text-muted" style={{ maxWidth: '640px', margin: '0 auto' }}>The honest answer depends entirely on your goal. Here is the objective comparison.</p>
                    </header>
                    <div style={{ overflowX: 'auto', borderRadius: '14px', border: '1px solid var(--border)', maxWidth: '800px', margin: '0 auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.8rem,1.7vw,0.92rem)' }}>
                            <thead>
                                <tr style={{ background: 'rgba(212,175,55,0.07)', borderBottom: '1px solid var(--border)' }}>
                                    {['Factor', 'Plot', 'Flat / Apartment'].map(h => (
                                        <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--accent)', fontWeight: '700', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {plotVsFlat.map((row, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                                        <td style={{ padding: '12px 16px', fontWeight: '600', fontSize: '0.87rem' }}>{row.factor}</td>
                                        <td style={{ padding: '12px 16px', color: '#22c55e', fontSize: '0.84rem' }}>{row.plot}</td>
                                        <td style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '0.84rem' }}>{row.flat}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ── NRI SECTION ──────────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ maxWidth: '860px', margin: '0 auto' }}>
                        <header style={{ marginBottom: '28px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Globe size={20} color="#3b82f6" />
                                </div>
                                <h2 style={{ margin: 0 }}>NRI &amp; Diaspora Buyers: Investing in Ujjain Plots from Abroad</h2>
                            </div>
                            <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '0.95rem' }}>
                                Ujjain holds deep significance for millions of NRIs  -  many have ancestral connections to Mahakaleshwar temple or the Malwa region. Plotted investments in Ujjain offer a way to maintain a spiritual and family asset in India without the management burden of an apartment.
                            </p>
                        </header>
                        <div className="grid grid-cols-2" style={{ gap: '14px' }}>
                            {[
                                { title: 'FEMA Compliance', body: 'NRIs can purchase residential and commercial land in India. Agricultural land purchases require specific RBI approval  -  ensure any plot carries a valid diversion certificate.' },
                                { title: 'Power of Attorney', body: 'Many NRI transactions are completed via a trusted local PoA holder. Use a registered PoA and verify the agent\'s credentials independently.' },
                                { title: 'Remittance Rules', body: 'Payments must be made through normal banking channels (NRE/NRO accounts). Foreign currency cash payments are not permitted.' },
                                { title: 'TDS (2024–25 Rules)', body: 'Buyers deduct TDS at 1% on properties exceeding ₹50 lakh if the seller is a resident Indian. Higher TDS applies for NRI sellers.' },
                            ].map((item, i) => (
                                <div key={i} className="card">
                                    <div className="card-body">
                                        <h3 style={{ fontSize: '0.92rem', marginBottom: '6px' }}>{item.title}</h3>
                                        <p className="text-muted" style={{ fontSize: '0.84rem', lineHeight: '1.7', margin: 0 }}>{item.body}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div style={{ marginTop: '18px' }}>
                            <a href="tel:+919826644597" className="btn btn-primary"><Users size={15} style={{ marginRight: '7px' }} /> NRI Buyer Consultation  -  Call Now</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── BROWSE BY AREA ───────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Browse Plots by Area in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div className="grid grid-cols-4">
                        {areas.slice(0, 16).map(area => (
                            <Link key={area.id} to={`/areas/${area.slug}`} className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
                                <div className="card-body" style={{ padding: '16px 10px' }}>
                                    <MapPin size={18} color="var(--accent)" style={{ margin: '0 auto 8px' }} />
                                    <h3 style={{ fontSize: '0.88rem', marginBottom: '4px' }}>{area.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: '700', margin: 0 }}>₹{area.avgRate}/sqft</p>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>View Plots →</span>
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
                        heading="Market Insights: Plot Investments in Ujjain (2026)"
                        content="Unbuilt residential and commercial land remains the definitive high-alpha yielding asset class in Ujjain. The aggressive infrastructure expansion slicing toward Dewas and Indore has created a highly lucrative, finite window for early-stage capital deployment in RERA-approved gated townships."
                        keyFacts={[
                            "Explosive Capital Appreciation: Strategically banked, RERA-approved plots along the Metro corridor are demonstrating 25-35% YoY valuation surges.",
                            "Critical Legal Compliance: Never execute a land purchase without rigidly verifying a finalized, government-issued TNCP Diversion Certificate.",
                            "High-Velocity Corridors: The Dewas Road and Agar Road layout approvals lead the aggregate market in sheer transactional volume.",
                            "NRI Capital Influx: Premium, heavily monitored gated plotted developments are currently absorbing roughly 65% of all inbound overseas investment."
                        ]}
                    />
                </div>
            </section>

            {/* ── FAQs ─────────────────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Frequently Asked Questions  -  Plots for Sale in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {faqs.map((faq, i) => (
                            <details key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: 'clamp(16px,3vw,24px)' }}>
                                <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: '600', fontSize: 'clamp(0.87rem,2vw,1rem)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none' }}>
                                    {faq.q}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '12px', flexShrink: 0 }}>+</span>
                                </summary>
                                <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.9rem', marginTop: '12px', marginBottom: 0 }}>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── RELATED LINKS ─────────────────────────────────────── */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Related Pages</h2>
                    <div className="accent-line" style={{ margin: '0 auto 32px' }} />
                    <div className="grid grid-cols-4">
                        {relatedLinks.map((item, i) => (
                            <Link key={i} to={item.link} className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
                                <div className="card-body" style={{ padding: '16px 10px' }}>
                                    <item.Icon size={20} color="var(--accent)" style={{ margin: '0 auto 8px', display: 'block' }} />
                                    <span style={{ color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: '600' }}>{item.label}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FINAL CTA ─────────────────────────────────────────── */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(52px,8vw,100px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <h2 style={{ color: 'white', marginBottom: '14px' }}>Ready to Find Your Plot in Ujjain?</h2>
                    <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto 32px', lineHeight: '1.8', fontSize: 'clamp(0.95rem,2vw,1.08rem)' }}>
                        Join thousands of verified buyers and sellers on Ujjain\'s most trusted property platform. Tell us your budget, preferred area, and plot size  -  Rajendra Kumawat will shortlist verified, legally-clear plots within hours.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ padding: 'clamp(14px,3vw,20px) clamp(28px,5vw,52px)' }}><Phone size={17} style={{ marginRight: '10px' }} /> Call Local Expert</a>
                        <Link to="/sell-plot-in-ujjain" className="btn btn-outline" style={{ padding: 'clamp(14px,3vw,20px) clamp(28px,5vw,52px)', color: 'var(--accent)', borderColor: 'var(--accent)' }}>List Your Plot for Sale →</Link>
                        <Link to="/ujjain-property-rates" className="btn btn-outline" style={{ padding: 'clamp(14px,3vw,20px) clamp(28px,5vw,52px)', color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>View Plot Rates →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}




