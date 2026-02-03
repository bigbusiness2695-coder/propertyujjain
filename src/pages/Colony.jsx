import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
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
                <p className="text-muted">The colony you're looking for doesn't exist.</p>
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
                background: `linear-gradient(135deg, rgba(26, 26, 46, 0.88) 0%, rgba(45, 45, 68, 0.82) 100%), url('https://placehold.co/1920x500/1a1a2e/c9a961?text=${colony.name}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '80px 0 60px',
                color: 'white'
            }}>
                <div className="container">
                    <div style={{ maxWidth: '800px' }}>
                        <h1 style={{ color: 'white', marginBottom: '20px', fontSize: '3rem' }}>
                            {colony.name}
                        </h1>

                        <p style={{ fontSize: '1.15rem', color: '#cbd5e1', marginBottom: '32px', lineHeight: '1.8' }}>
                            {colony.description}
                        </p>

                        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                            <div>
                                <div style={{ fontSize: '0.85rem', marginBottom: '6px', color: '#9ca3af' }}>
                                    Price Range
                                </div>
                                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#c9a961' }}>
                                    ₹{colony.avgRate}/sqft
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
                                background: 'white',
                                padding: '32px',
                                borderRadius: '12px',
                                border: '1px solid var(--border-light)',
                                marginBottom: '32px'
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
                                background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)',
                                padding: '32px',
                                borderRadius: '12px',
                                color: 'white',
                                position: 'sticky',
                                top: '100px'
                            }}>
                                <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '1.3rem' }}>
                                    Interested in this Colony?
                                </h4>
                                <p style={{ color: '#cbd5e1', marginBottom: '24px', lineHeight: '1.7' }}>
                                    Get verified property listings and expert guidance for {colony.name}.
                                </p>
                                <a href="tel:+919876543210" className="btn btn-primary" style={{
                                    width: '100%',
                                    justifyContent: 'center',
                                    marginBottom: '16px'
                                }}>
                                    <Phone size={18} style={{ marginRight: '10px' }} /> Call Now
                                </a>
                                <Link to="/contact" className="btn btn-outline" style={{
                                    width: '100%',
                                    justifyContent: 'center',
                                    borderColor: 'white',
                                    color: 'white'
                                }}>
                                    Contact Us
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
        </>
    );
}
