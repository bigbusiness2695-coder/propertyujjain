import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { colonies } from '../data/colonies';
import { areas } from '../data/areas';
import { MapPin, TrendingUp, Home, ArrowLeft, Phone } from 'lucide-react';

export default function Colony() {
    const { slug } = useParams();
    const colony = colonies.find(c => c.slug === slug);

    if (!colony) {
        return (
            <div className="container section" style={{ textAlign: 'center' }}>
                <h1>Colony Not Found</h1>
                <p className="text-muted">The colony you\'re looking for doesn\'t exist.</p>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '24px' }}>
                    Back to Home
                </Link>
            </div>
        );
    }

    const parentArea = areas.find(a => a.id === colony.areaId);

    return (
        <>
            <SEOHead
                title={`Property in ${colony.name} Ujjain | Houses for Sale | PropertyUjjain`}
                description={`${colony.description} Price: ₹${colony.avgRate}/sqft. Find verified properties in ${colony.name}, Ujjain.`}
                canonicalUrl={`/colonies/${colony.slug}`}
                keywords={`${colony.name} property ujjain, ${colony.name} house for sale, property in ${colony.name}, ${colony.name} ujjain`}
            />

            {/* Schema Markup */}
            <SchemaMarkup
                type="BreadcrumbList"
                data={{
                    breadcrumbs: [
                        { name: 'Home', url: '/' },
                        ...(parentArea ? [{ name: parentArea.name, url: `/areas/${parentArea.slug}` }] : []),
                        { name: colony.name, url: `/colonies/${colony.slug}` }
                    ]
                }}
            />
            <SchemaMarkup
                type="RealEstateListing"
                data={{
                    name: colony.name,
                    description: colony.description,
                    url: `/colonies/${colony.slug}`,
                    locality: colony.name,
                    price: colony.avgRate
                }}
            />

            {/* Breadcrumb */}
            <div style={{ background: 'var(--surface-elevated)', borderBottom: '1px solid var(--border-light)' }}>
                <div className="container" style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem' }}>
                        <Link to="/" style={{ color: 'var(--text-muted)' }}>Home</Link>
                        <span style={{ color: 'var(--text-light)' }}>/</span>
                        {parentArea && (
                            <>
                                <Link to={`/areas/${parentArea.slug}`} style={{ color: 'var(--text-muted)' }}>
                                    {parentArea.name}
                                </Link>
                                <span style={{ color: 'var(--text-light)' }}>/</span>
                            </>
                        )}
                        <span style={{ color: 'var(--accent)', fontWeight: '500' }}>{colony.name}</span>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section style={{
                background: `linear-gradient(135deg, rgba(10, 10, 26, 0.85) 0%, rgba(10, 10, 26, 0.75) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '100px 0 80px',
                color: 'white',
                borderBottom: '1px solid var(--border)'
            }}>
                <div className="container">
                    <div style={{ maxWidth: '800px' }}>
                        <h1 style={{ color: 'white', marginBottom: '24px', fontSize: '2.8rem', fontFamily: "'Cinzel', serif" }}>
                            {colony.name}
                        </h1>
                        

                        <p style={{ fontSize: '1.25rem', color: '#94a3b8', marginBottom: '40px', lineHeight: '1.8' }}>
                            {colony.description}
                        </p>

                        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                            <div>
                                <div style={{ fontSize: '0.85rem', marginBottom: '6px', color: '#9ca3af' }}>
                                    Price Range
                                </div>
                                <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent)', fontFamily: "'Cinzel', serif" }}>
                                    ₹{colony.avgRate}<span style={{ fontSize: '0.9rem', fontWeight: '400', color: '#64748b' }}>/sqft</span>
                                </div>
                            </div>
                            {parentArea && (
                                <div>
                                    <div style={{ fontSize: '0.85rem', marginBottom: '6px', color: '#9ca3af' }}>
                                        Area
                                    </div>
                                    <div style={{ fontSize: '1.3rem', fontWeight: '600', color: 'white' }}>
                                        {parentArea.name}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Colony Details */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div className="grid grid-cols-3">

                        {/* Main Content */}
                        <div style={{ gridColumn: 'span 2' }}>
                            <h2 style={{ marginBottom: '16px' }}>About {colony.name}</h2>
                            <div className="accent-line" style={{ marginBottom: '28px' }}></div>

                            <div style={{
                                background: 'var(--surface)',
                                padding: '40px',
                                borderRadius: '24px',
                                border: '1px solid var(--border)',
                                marginBottom: '40px',
                                backdropFilter: 'var(--glass-blur)'
                            }}>
                                <p style={{ fontSize: '1.05rem', lineHeight: '1.9', color: 'var(--text-main)', marginBottom: '24px' }}>
                                    {colony.description}
                                </p>

                                <h3 style={{ fontSize: '1.4rem', marginBottom: '20px', marginTop: '32px' }}>
                                    Nearby Landmarks
                                </h3>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                                    {colony.landmarks.map((landmark, idx) => (
                                        <div key={idx} style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            background: 'rgba(201, 169, 97, 0.08)',
                                            padding: '10px 18px',
                                            borderRadius: '8px',
                                            border: '1px solid rgba(201, 169, 97, 0.2)'
                                        }}>
                                            <MapPin size={16} color="#c9a961" />
                                            <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>{landmark}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div style={{
                                background: 'white',
                                padding: '32px',
                                borderRadius: '12px',
                                border: '1px solid var(--border-light)'
                            }}>
                                <h3 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>
                                    Why Invest in {colony.name}?
                                </h3>
                                <ul style={{
                                    listStyle: 'none',
                                    padding: 0,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '16px'
                                }}>
                                    <li style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
                                        <div style={{
                                            minWidth: '6px',
                                            height: '6px',
                                            background: 'var(--accent)',
                                            borderRadius: '50%',
                                            marginTop: '10px'
                                        }}></div>
                                        <span style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
                                            Excellent connectivity to major landmarks and roads
                                        </span>
                                    </li>
                                    <li style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
                                        <div style={{
                                            minWidth: '6px',
                                            height: '6px',
                                            background: 'var(--accent)',
                                            borderRadius: '50%',
                                            marginTop: '10px'
                                        }}></div>
                                        <span style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
                                            Growing infrastructure and development in the area
                                        </span>
                                    </li>
                                    <li style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
                                        <div style={{
                                            minWidth: '6px',
                                            height: '6px',
                                            background: 'var(--accent)',
                                            borderRadius: '50%',
                                            marginTop: '10px'
                                        }}></div>
                                        <span style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
                                            Competitive property rates with good appreciation potential
                                        </span>
                                    </li>
                                    <li style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
                                        <div style={{
                                            minWidth: '6px',
                                            height: '6px',
                                            background: 'var(--accent)',
                                            borderRadius: '50%',
                                            marginTop: '10px'
                                        }}></div>
                                        <span style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
                                            Proximity to schools, hospitals, and shopping centers
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div>
                            <div style={{
                                background: 'rgba(212, 175, 55, 0.05)',
                                padding: '40px',
                                borderRadius: '24px',
                                color: 'white',
                                position: 'sticky',
                                top: '120px',
                                border: '1px solid var(--border)',
                                backdropFilter: 'var(--glass-blur)'
                            }}>
                                <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '1.4rem', fontFamily: "'Cinzel', serif" }}>
                                    Elite Consultation
                                </h4>
                                <p style={{ color: '#94a3b8', marginBottom: '32px', lineHeight: '1.8' }}>
                                    Connect with Rajendra Kumawat for verified property listings and expert guidance in {colony.name}.
                                </p>
                                <a href="tel:+919826644597" className="btn btn-primary" style={{
                                    width: '100%',
                                    justifyContent: 'center',
                                    marginBottom: '16px',
                                    paddingSize: '16px'
                                }}>
                                    <Phone size={18} style={{ marginRight: '10px' }} /> Call: 98266 44597
                                </a>
                                <Link to="/contact" className="btn btn-outline" style={{
                                    width: '100%',
                                    justifyContent: 'center',
                                    color: 'white',
                                    borderColor: 'rgba(255,255,255,0.2)'
                                }}>
                                    Contact Rajendra
                                </Link>

                                <div style={{
                                    marginTop: '32px',
                                    paddingTop: '24px',
                                    borderTop: '1px solid rgba(255, 255, 255, 0.15)'
                                }}>
                                    <div style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '8px' }}>
                                        Price Range
                                    </div>
                                    <div style={{ fontSize: '1.8rem', fontWeight: '700', color: '#c9a961', marginBottom: '20px' }}>
                                        ₹{colony.avgRate}/sqft
                                    </div>

                                    {parentArea && (
                                        <>
                                            <div style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '8px' }}>
                                                Part of
                                            </div>
                                            <Link to={`/areas/${parentArea.slug}`} style={{
                                                color: '#e5d4a6',
                                                fontSize: '1.1rem',
                                                fontWeight: '600'
                                            }}>
                                                {parentArea.name} →
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* dynamic FAQs */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Property in {colony.name}</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { q: `What is the current property rate in ${colony.name}?`, a: `The average property rate in ${colony.name} is currently ₹${colony.avgRate} per sqft. Rates can vary slightly based on plot corner positioning, park-facing advantage, and road width.` },
                            { q: `Is ${colony.name} a legal, approved colony?`, a: `Yes, properties listed in ${colony.name} follow TNCP layouts and regulatory approvals required for safe, dispute-free ownership in Ujjain. ${colony.rera ? 'It is also RERA registered.' : ''}` },
                            { q: `Can I get a home loan for a plot in ${colony.name}?`, a: `Yes. Since it is a legally recognized development, major banks including SBI, HDFC, and ICICI offer plot loans and home construction loans for properties in ${colony.name}.` },
                            { q: `Why should I invest in ${colony.name} over other areas?`, a: `${colony.whyBuy} It represents a strong balance of current livability and future capital appreciation.` },
                            { q: `What are the typical plot sizes available in ${colony.name}?`, a: `The typical plot sizes in this locality are ${colony.plotSizes || '1000 - 1500 sqft'}. This allows for both mid-sized family homes and larger premium bungalows.` },
                            { q: `How is the connectivity from ${colony.name} to Mahakal Temple?`, a: `It features excellent road connectivity to the city core, ensuring you can reach Mahakal Temple and the railway station conveniently via main arterial routes.` },
                            { q: `Are there schools and hospitals near ${colony.name}?`, a: `Yes, the colony\'s strategic placement in ${parentArea ? parentArea.name : 'Ujjain'} guarantees rapid access to top-tier educational institutions and multi-specialty hospitals within a 5-10 minute drive.` },
                            { q: `Is it safe to buy resale property in ${colony.name}?`, a: `Buying resale is safe provided you conduct a 30-year title search to ensure clear ownership. PropertyUjjain assists in full legal verification for properties in this colony.` },
                            { q: `Does ${colony.name} experience water-logging during monsoons?`, a: `No, this is a planned development with proper drainage infrastructure, ensuring streets remain clear and accessible during the Madhya Pradesh monsoon season.` },
                            { q: `How do I book a unit or visit ${colony.name}?`, a: `You can contact Rajendra Kumawat at +91 98266 44597 to schedule a free site visit to ${colony.name} and explore current inventory.` }
                        ].map((faq, idx) => (
                            <details key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '18px 24px' }}>
                                <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: '600', fontSize: 'clamp(0.88rem,2vw,1rem)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none' }}>
                                    {faq.q}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '12px', flexShrink: 0 }}>+</span>
                                </summary>
                                <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.92rem', marginTop: '12px' }}>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
{/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                            heading={`Market Insights: ${colony.name} Real Estate Profile`}
                            content={`Positioned in a high-demand zone, ${colony.name} offers a strategic mix of residential comfort and investment potential. With current rates averaging ₹${colony.avgRate}/sqft and a stabilizing market trend, it is a prime target for buyers in the ${parentArea ? parentArea.name : 'Ujjain'} district.`}
                            keyFacts={[
                                `Average Rate: ₹${colony.avgRate} per sqft`,
                                `Market Trend: ${colony.trend}`,
                                `Key Benefit: ${colony.whyBuy.split('.')[0]}`,
                                `Status: ${colony.rera ? 'RERA Registered' : 'TNCP Approved Layout'}`
                            ]}
                            dark={true}
                        />
                </div>
            </section>
        </>
    );
}




