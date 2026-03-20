import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { areas } from '../data/areas';
import { colonies } from '../data/colonies';
import { rates } from '../data/rates';
import { areaContent } from '../data/areaContent';
import { MapPin, TrendingUp, Home, ArrowRight, Phone, CheckCircle, Shield, Sun, Landmark, Train } from 'lucide-react';

/* Per-area investment / growth context */
const areaContext = {
    'nanakheda': { growth: 'Nanakheda property rates have appreciated 28% since 2022, driven by C21 Mall expansion, proximity to the Bus Stand, and the new AIIMS Ujjain project.', invest: 'Best for premium residential housing and high-value plots. Families prefer Nanakheda for its mature infrastructure, top schools, and proximity to commerce.' },
    'freeganj': { growth: 'Freeganj is Ujjain\'s commercial nerve centre. Post-Mahakal Lok Corridor, footfall has increased 3x, boosting commercial property valuations significantly.', invest: 'Ideal for commercial shops, mixed-use properties, and short-term rental investment targeting pilgrims and business visitors.' },
    'dewas-road': { growth: 'Dewas Road has seen 40%+ appreciation since 2020 driven by engineering college clusters, infra development, and township projects like Silicon City.', invest: 'Top pick for plot investment. Large-format residential layouts are available at competitive prices with excellent long-term appreciation outlook.' },
    'agar-road': { growth: 'Agar Road is an emerging corridor seeing early-stage investment demand. Infrastructure upgrades are underway ahead of Simhastha 2028 route development.', invest: 'Best entry-level investment. Plots here offer the highest value-for-money in Ujjain with 2–3x upside potential over the next 5 years.' },
    'mahakal-area': { growth: 'The Mahakal Lok Corridor (₹856 cr, Phase 1 complete) has transformed this zone. Properties within 1 km of the temple now command ₹7,000–₹9,000/sqft.', invest: 'Highest-appreciation zone in Ujjain. Ideal for commercial property, homestays, dharamshalas, and premium retail targeting 3+ crore annual pilgrims.' },
    'sethi-nagar': { growth: 'Sethi Nagar is a mature, well-established colony with stable appreciation (10–15% per year) and strong end-user demand from families.', invest: 'Best for buying a family home in a quiet, well-connected neighbourhood. High resale demand, good school proximity, and stable prices.' },
    'indore-road': { growth: 'Indore Road is Ujjain\'s luxury township corridor. Pre-Metro appreciation is making this the fastest-growing zone for premium buyers from Indore.', invest: 'Ideal for villa plots, luxury bungalow projects, and long-term capital appreciation. Metro announcement will be the biggest value trigger here.' },
    'nagziri': { growth: 'Nagziri is the most affordable large-plot zone in Ujjain. Proximity to Dewas Road industries and new infrastructure is driving early investor interest.', invest: 'Best for bulk plot investment and agricultural-to-residential land conversion. Highest per-sqft upside if held for 3–5 years.' },
};

const globalFaqs = (area) => [
    { question: `What is the current property rate in ${area.name}, Ujjain?`, answer: `Current property rates in ${area.name} average around ₹${area.avgRate} per sqft. Rates fluctuate based on location within the area, plot size, road width, and property type.` },
    { question: `Is ${area.name} a good area for property investment?`, answer: `${area.name} is classified as "${area.type}"  -  ${areaContext[area.slug]?.invest || 'a high-potential zone in Ujjain offering steady appreciation.'}` },
    { question: `What types of property are available in ${area.name}?`, answer: `${area.name} primarily offers residential plots, independent houses, villas, and select commercial properties. It is a highly sought-after location for end-users.` },
    { question: `What key landmarks are near property in ${area.name}?`, answer: `Key landmarks near ${area.name} include: ${area.landmarks.join(', ')}. These strong civic amenities make it ideal for families and professionals.` },
    { question: `Are there RERA-approved properties in ${area.name}?`, answer: `Yes, any new plotted township or apartment project in ${area.name} exceeding 500 sq meters is mandated to be MP-RERA registered protecting buyer investments.` },
    { question: `Can I get a home loan to buy a house in ${area.name}?`, answer: `Absolutely. Major banks like SBI, HDFC, and ICICI frequently finance properties in ${area.name} provided the layout is TNCP/Municipal approved and the title is clear.` },
    { question: `Is it safe to buy agricultural land in ${area.name} for investment?`, answer: `Buying agricultural land in ${area.name} requires a Diversion Certificate (Parivartan Patra) under Section 172 of the MP Land Revenue Code to legally build a residential structure.` },
    { question: `What is the rental yield for properties in ${area.name}?`, answer: `Residential rental yields in ${area.name} typically average 3-4% annually, though high-demand commercial showrooms can yield between 6-8% depending on exact location.` },
    { question: `How far is ${area.name} from Mahakal Temple?`, answer: `Distance varies by specific colony within ${area.name}. The entire Ujjain municipal limit is relatively compact, making most core areas easily accessible to the Mahakal Corridor within 15-25 minutes.` },
    { question: `How do I legally buy property in ${area.name}?`, answer: `Contact Rajendra Kumawat on +91 98266 44597. Share your exact budget. We shortlist verified properties in ${area.name}, conduct a 30-year title search, and handle the entire registration process.` },
];

const legalChecklist = [
    { item: 'RERA Registration', desc: 'Required for all new residential projects. Verify at mprera.mp.gov.in.' },
    { item: 'Diversion Certificate', desc: 'Mandatory when converting agricultural land for residential use.' },
    { item: 'Title Search (30 years)', desc: 'Confirm unbroken ownership chain and no pending disputes.' },
    { item: 'Encumbrance Certificate', desc: 'Confirms no mortgage or legal claims on the property.' },
    { item: 'Khasra / Land Records', desc: 'Match Revenue Department records with the physical plot details.' },
];

export default function Area() {
    const { slug } = useParams();
    const area = areas.find(a => a.id === slug || a.slug === slug);

    if (!area) {
        return (
            <div className="container section" style={{ textAlign: 'center' }}>
                <h1>Area Not Found</h1>
                <p className="text-muted">The area you\'re looking for doesn\'t exist.</p>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '24px' }}>Back to Home</Link>
            </div>
        );
    }

    const areaColonies = colonies.filter(c => c.areaId === area.id);
    const ctx = areaContext[area.id] || {};
    const contentData = areaContent[area.slug];
    const areaRate = rates.find(r => r.slug === area.slug);
    const otherAreas = areas.filter(a => a.id !== area.id).slice(0, 4);
    const faqs = contentData?.faqs || globalFaqs(area);

    return (
        <>
            <SEOHead
                title={`Property in ${area.name} Ujjain  -  Plots, Houses & Rates | PropertyUjjain`}
                description={`Buy verified property in ${area.name}, Ujjain. Current rate: ₹${area.avgRate}/sqft. ${area.description.substring(0, 120)}. Call Rajendra Kumawat: +91 98266 44597.`}
                canonicalUrl={`/areas/${area.slug}`}
                keywords={`property in ${area.name.toLowerCase()} ujjain, ${area.name.toLowerCase()} property, plot in ${area.name.toLowerCase()}, house in ${area.name.toLowerCase()}, ${area.name.toLowerCase()} property rates`}
                breadcrumbs={[{ name: area.name, url: `/areas/${area.slug}` }]}
            />
            <SchemaMarkup type="BreadcrumbList" data={{ breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Areas', url: '/property-for-sale-ujjain' }, { name: area.name, url: `/areas/${area.slug}` }] }} />
            <SchemaMarkup type="Place" data={{ name: area.name, description: area.description }} />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.question, answer: f.answer })) }} />

            {/* Hero */}
            <section style={{ background: `linear-gradient(160deg,rgba(5,5,16,0.85) 0%,rgba(10,10,26,0.7) 100%),url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop') center/cover no-repeat`, padding: 'clamp(56px,9vw,110px) 0 clamp(40px,6vw,80px)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div style={{ maxWidth: '780px' }}>
                        <nav aria-label="Breadcrumb" style={{ marginBottom: '20px' }}>
                            <ol style={{ display: 'flex', gap: '6px', listStyle: 'none', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                <li><Link to="/" style={{ color: 'var(--accent)' }}>Home</Link></li>
                                <li>/</li>
                                <li><Link to="/property-for-sale-ujjain" style={{ color: 'var(--accent)' }}>Property for Sale</Link></li>
                                <li>/</li>
                                <li style={{ color: 'white' }}>{area.name}</li>
                            </ol>
                        </nav>
                        <span style={{ display: 'inline-block', background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.3)', padding: '6px 18px', borderRadius: '30px', marginBottom: '16px', fontSize: '0.8rem', fontWeight: '700', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{area.type}</span>
                        <h1 style={{ color: 'white', marginBottom: '18px' }}>
                            Property in <span style={{ color: 'var(--accent)' }}>{area.name}</span>, Ujjain
                        </h1>
                        
                        <p style={{ color: '#94a3b8', fontSize: 'clamp(0.95rem,2vw,1.15rem)', lineHeight: '1.85', marginBottom: '32px', maxWidth: '680px' }}>
                            {area.description} Find verified plots, houses, and commercial properties in {area.name}, Ujjain  -  guided by <strong style={{ color: 'white' }}>Rajendra Kumawat</strong>.
                        </p>
                        <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap', marginBottom: '32px' }}>
                            <div>
                                <p style={{ color: '#9ca3af', fontSize: '0.82rem', marginBottom: '4px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Current Rate</p>
                                <p style={{ fontSize: 'clamp(1.6rem,4vw,2.2rem)', fontWeight: '800', color: 'var(--accent)', fontFamily: "'Playfair Display',serif", margin: 0 }}>
                                    ₹{area.avgRate}<span style={{ fontSize: '0.9rem', fontWeight: '400', color: '#9ca3af' }}>/sqft</span>
                                </p>
                            </div>
                            <div>
                                <p style={{ color: '#9ca3af', fontSize: '0.82rem', marginBottom: '4px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Colonies</p>
                                <p style={{ fontSize: 'clamp(1.6rem,4vw,2.2rem)', fontWeight: '800', color: 'white', margin: 0 }}>{areaColonies.length}+</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                            <a href="tel:+919826644597" className="btn btn-primary"><Phone size={16} style={{ marginRight: '8px' }} /> Enquire Now</a>
                            <Link to={`/areas/${area.slug}/rates`} className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'rgba(212,175,55,0.4)' }}>View {area.name} Rates</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Extended SEO Content Area (For new 1200+ word pages) */}
            {contentData && (
                <section className="section" style={{ background: 'var(--background)' }} aria-labelledby={`overview-${area.id}`}>
                    <div className="container">
                        <div style={{ maxWidth: '900px', margin: '0 auto', color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.05rem' }}>
                            <h2 id={`overview-${area.id}`} style={{ marginBottom: '14px', color: 'var(--text-main)', fontSize: '1.8rem' }}>Overview of {area.name}</h2>
                            <div className="accent-line" style={{ marginBottom: '24px' }} />
                            <p style={{ marginBottom: '40px' }}>{contentData.overview}</p>

                            <div className="grid grid-cols-2" style={{ gap: '32px', marginBottom: '40px', alignItems: 'flex-start' }}>
                                <div>
                                    <h2 style={{ marginBottom: '14px', color: 'var(--text-main)', fontSize: '1.5rem' }}>Why {area.name} is Growing</h2>
                                    <p style={{ fontSize: '0.95rem' }}>{contentData.whyGrowing}</p>
                                </div>
                                <div style={{ background: 'var(--surface)', padding: '24px', borderRadius: '12px', borderLeft: '4px solid var(--accent)' }}>
                                    <p style={{ margin: 0, fontWeight: '600', color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '12px' }}>Current Property Rates</p>
                                    <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.7' }}>{contentData.rates}</p>
                                </div>
                            </div>

                            <h2 style={{ marginBottom: '14px', color: 'var(--text-main)', fontSize: '1.6rem' }}>Buyer Profile & Investment Outlook</h2>
                            <div className="accent-line" style={{ marginBottom: '24px' }} />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
                                <p><strong>Who is buying property here?</strong> {contentData.buyerProfile}</p>
                                <p><strong>Investment Outlook 2026-2030:</strong> {contentData.investmentOutlook}</p>
                            </div>

                            <h2 style={{ marginBottom: '14px', color: 'var(--text-main)', fontSize: '1.6rem' }}>Property Types Available</h2>
                            <div className="accent-line" style={{ marginBottom: '24px' }} />
                            <p style={{ marginBottom: '20px' }}>{contentData.propertyTypes}</p>
                        </div>
                    </div>
                </section>
            )}

            {/* Why Invest Here (Fallback for traditional 8 areas) */}
            {!contentData && (
                <section className="section" style={{ background: 'var(--background)' }} aria-labelledby={`invest-${area.id}`}>
                    <div className="container">
                        <h2 id={`invest-${area.id}`} style={{ marginBottom: '14px' }}>Why Invest in {area.name}, Ujjain</h2>
                        <div className="accent-line" style={{ marginBottom: '32px' }} />
                        <div className="grid grid-cols-2" style={{ gap: '24px' }}>
                            <div>
                                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '0.97rem', marginBottom: '20px' }}>{ctx.growth || `${area.name} is a well-established locality in Ujjain with strong demand from buyers and investors. The area benefits from Ujjain\'s overall 10.52% revenue growth and ongoing infrastructure development ahead of Simhastha 2028.`}</p>
                                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '0.97rem' }}>{ctx.invest || `Property in ${area.name} is ideal for families looking for verified, clear-title homes in Ujjain at competitive market rates.`}</p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {[
                                    { icon: <Sun size={24} color="var(--accent)" />, text: 'Simhastha 2028 infrastructure benefits all Ujjain localities' },
                                    { icon: <Landmark size={24} color="var(--accent)" />, text: 'Mahakal Lok Corridor driving citywide appreciation' },
                                    { icon: <Train size={24} color="var(--accent)" />, text: 'Indore–Ujjain Metro proposal boosting corridor values' },
                                    { icon: <TrendingUp size={24} color="var(--accent)" />, text: `Current rate: ₹${area.avgRate}/sqft | Trend: Rising` },
                                ].map((item, idx) => (
                                    <div key={idx} className="card">
                                        <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px' }}>
                                            <span style={{ flexShrink: 0 }} aria-hidden="true">{item.icon}</span>
                                            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Colonies */}
            {areaColonies.length > 0 && (
                <section className="section" style={{ background: 'var(--surface)' }} aria-labelledby={`colonies-${area.id}`}>
                    <div className="container">
                        <h2 id={`colonies-${area.id}`} style={{ marginBottom: '14px' }}>Colonies &amp; Localities in {area.name}</h2>
                        <div className="accent-line" style={{ marginBottom: '40px' }} />
                        <div className="grid grid-cols-3">
                            {areaColonies.map(colony => (
                                <Link key={colony.id} to={`/colonies/${colony.slug}`} className="card" style={{ textDecoration: 'none' }}>
                                    <div className="card-body">
                                        <h3 style={{ fontSize: 'clamp(1rem,2vw,1.2rem)', marginBottom: '8px' }}>{colony.name}</h3>
                                        <span style={{ background: 'rgba(212,175,55,0.1)', color: 'var(--accent)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700', display: 'inline-block', marginBottom: '12px' }}>₹{colony.avgRate}/sqft</span>
                                        <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.7', marginBottom: '14px' }}>{colony.description.substring(0, 100)}...</p>
                                        <span style={{ color: 'var(--accent)', fontSize: '0.84rem', fontWeight: '700' }}>View Details →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Rate Snapshot */}
            {areaRate && (
                <section className="section" style={{ background: 'var(--background)' }}>
                    <div className="container">
                        <div className="grid grid-cols-2" style={{ gap: '32px', alignItems: 'center' }}>
                            <div>
                                <h2 style={{ marginBottom: '14px' }}>{area.name} Property Rates  -  2026</h2>
                                <div className="accent-line" style={{ marginBottom: '24px' }} />
                                <p className="text-muted" style={{ lineHeight: '1.85', marginBottom: '16px' }}>{areaRate.description}</p>
                                <p style={{ color: 'var(--accent)', fontSize: '1.5rem', fontWeight: '800', fontFamily: "'Playfair Display',serif", marginBottom: '8px' }}>{areaRate.priceRange}</p>
                                <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '24px' }}>per sqft · February 2026</p>
                                <Link to={`/areas/${area.slug}/rates`} className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                                    Full Rate History <ArrowRight size={14} style={{ marginLeft: '8px' }} />
                                </Link>
                            </div>
                            <div className="card">
                                <div className="card-body" style={{ textAlign: 'center', padding: '36px 24px' }}>
                                    <TrendingUp size={48} color="var(--accent)" style={{ margin: '0 auto 16px', display: 'block' }} />
                                    <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>Market Trend</p>
                                    <p style={{ color: '#22c55e', fontSize: '1.4rem', fontWeight: '800', marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><TrendingUp size={24} color="#22c55e" /> {areaRate.trend}</p>
                                    <p className="text-muted" style={{ fontSize: '0.88rem', lineHeight: '1.7', marginBottom: '20px' }}>Ujjain\'s overall real estate market has recorded <strong>10.52% revenue growth</strong>. {area.name} is among the top-performing localities.</p>
                                    <Link to="/ujjain-property-rates" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)', width: '100%', justifyContent: 'center' }}>All Ujjain Rates</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Legal Checklist */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Legal Checklist  -  Buying Property in {area.name}</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {legalChecklist.map((l, idx) => (
                            <div key={idx} className="card">
                                <div className="card-body" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '16px 20px' }}>
                                    <CheckCircle size={17} color="var(--accent)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                    <div>
                                        <strong style={{ display: 'block', fontSize: '0.95rem', marginBottom: '3px' }}>{l.item}</strong>
                                        <span className="text-muted" style={{ fontSize: '0.87rem', lineHeight: '1.6' }}>{l.desc}</span>
                                    </div>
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
                            heading={`Market Insights: Real Estate in ${area.name}, Ujjain`}
                            content={`${area.name} is a rapidly developing ${area.type.toLowerCase()} in Ujjain. The current average property rate here is ₹${area.avgRate}/sqft. Driven by continuous infrastructure growth and high buyer demand, property values in ${area.name} are experiencing steady year-over-year appreciation.`}
                            keyFacts={[
                                `Current Average Rate: ₹${area.avgRate}/sqft`,
                                `Available Properties: Plots, Houses, Commercial`,
                                `Key Landmarks: ${area.landmarks.slice(0, 2).join(', ')}`,
                                `Investment Status: High demand from both end-users and investors`
                            ]}
                        />
                </div>
            </section>
            {/* FAQ */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Property in {area.name}, Ujjain</h2>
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

            {/* Explore Other Areas */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Explore Other Areas in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 36px' }} />
                    <div className="grid grid-cols-4">
                        {otherAreas.map(a => (
                            <Link key={a.id} to={`/areas/${a.slug}`} className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
                                <div className="card-body" style={{ padding: '18px 12px' }}>
                                    <MapPin size={20} color="var(--accent)" style={{ margin: '0 auto 8px' }} />
                                    <h3 style={{ fontSize: '0.95rem', marginBottom: '5px' }}>{a.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', margin: 0 }}>₹{a.avgRate}/sqft</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: 'linear-gradient(135deg,#0a0a1a,#16162d)', padding: 'clamp(52px,8vw,100px) 0', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <h2 style={{ color: 'white', marginBottom: '16px' }}>Interested in Property in <span style={{ color: 'var(--accent)' }}>{area.name}</span>?</h2>
                    <p style={{ color: '#94a3b8', maxWidth: '620px', margin: '0 auto 32px', lineHeight: '1.8', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Get a personalised shortlist of verified properties in {area.name}, Ujjain. Rajendra Kumawat will call back within hours.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="tel:+919826644597" className="btn btn-primary">
                            <Phone size={17} style={{ marginRight: '8px' }} /> Call Rajendra Kumawat
                        </a>
                        <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            💬 WhatsApp
                        </a>
                        <Link to="/sell-property-ujjain" className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
                            Sell in {area.name}
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}




