import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import { areas } from '../data/areas';
import { colonies } from '../data/colonies';
import { MapPin, TrendingUp, Home, ArrowRight } from 'lucide-react';

export default function Area() {
    const { slug } = useParams();
    const area = areas.find(a => a.id === slug || a.slug === slug);

    if (!area) {
        return (
            <div className="container section" style={{ textAlign: 'center' }}>
                <h1>Area Not Found</h1>
                <p className="text-muted">The area you're looking for doesn't exist.</p>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '24px' }}>
                    Back to Home
                </Link>
            </div>
        );
    }

    const areaColonies = colonies.filter(c => c.areaId === area.id);

    return (
        <>
            <SEOHead
                title={`${area.name} Property Ujjain | Houses & Plots for Sale | PropertyUjjain`}
                description={`${area.description} Average rate: ₹${area.avgRate}/sqft. Explore verified properties in ${area.name}, Ujjain.`}
                canonicalUrl={`/areas/${area.slug}`}
                keywords={`${area.name} property ujjain, ${area.name} house for sale, ${area.name} plot ujjain, property in ${area.name}`}
            />

            {/* Schema Markup */}
            <SchemaMarkup
                type="BreadcrumbList"
                data={{
                    breadcrumbs: [
                        { name: 'Home', url: '/' },
                        { name: area.name, url: `/areas/${area.slug}` }
                    ]
                }}
            />
            <SchemaMarkup
                type="Place"
                data={{
                    name: area.name,
                    description: area.description
                }}
            />

            {/* Hero Section */}
            <section style={{
                background: `linear-gradient(135deg, rgba(26, 26, 46, 0.88) 0%, rgba(45, 45, 68, 0.82) 100%), url('https://placehold.co/1920x600/1a1a2e/c9a961?text=${area.name}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '100px 0 80px',
                color: 'white',
                borderBottom: '3px solid var(--accent)'
            }}>
                <div className="container">
                    <div style={{ maxWidth: '700px' }}>
                        <div style={{
                            display: 'inline-block',
                            background: 'rgba(201, 169, 97, 0.2)',
                            border: '1px solid rgba(201, 169, 97, 0.4)',
                            padding: '8px 20px',
                            borderRadius: '30px',
                            marginBottom: '20px',
                            fontSize: '0.9rem',
                            fontWeight: '500',
                            color: '#e5d4a6'
                        }}>
                            {area.type}
                        </div>

                        <h1 style={{ color: 'white', marginBottom: '20px', fontSize: '3.2rem' }}>
                            {area.name}
                        </h1>

                        <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '32px', lineHeight: '1.8' }}>
                            {area.description}
                        </p>

                        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                            <div>
                                <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '6px', color: '#9ca3af' }}>
                                    Average Rate
                                </div>
                                <div style={{ fontSize: '1.8rem', fontWeight: '700', color: '#c9a961' }}>
                                    ₹{area.avgRate}/sqft
                                </div>
                            </div>
                            <div>
                                <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '6px', color: '#9ca3af' }}>
                                    Colonies Available
                                </div>
                                <div style={{ fontSize: '1.8rem', fontWeight: '700', color: 'white' }}>
                                    {areaColonies.length}+
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Highlights */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '16px' }}>Key Highlights</h2>
                    <div className="accent-line" style={{ marginBottom: '40px' }}></div>

                    <div className="grid grid-cols-3">
                        <div className="card">
                            <div className="card-body" style={{ textAlign: 'center', padding: '40px 24px' }}>
                                <div style={{
                                    width: '70px',
                                    height: '70px',
                                    background: 'linear-gradient(135deg, rgba(201, 169, 97, 0.12) 0%, rgba(201, 169, 97, 0.05) 100%)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 20px',
                                    border: '1.5px solid rgba(201, 169, 97, 0.25)'
                                }}>
                                    <MapPin size={32} color="#c9a961" />
                                </div>
                                <h4 style={{ marginBottom: '12px' }}>Prime Location</h4>
                                <p className="text-muted" style={{ lineHeight: '1.7' }}>
                                    {area.landmarks.join(', ')}
                                </p>
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-body" style={{ textAlign: 'center', padding: '40px 24px' }}>
                                <div style={{
                                    width: '70px',
                                    height: '70px',
                                    background: 'linear-gradient(135deg, rgba(201, 169, 97, 0.12) 0%, rgba(201, 169, 97, 0.05) 100%)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 20px',
                                    border: '1.5px solid rgba(201, 169, 97, 0.25)'
                                }}>
                                    <TrendingUp size={32} color="#c9a961" />
                                </div>
                                <h4 style={{ marginBottom: '12px' }}>Market Trend</h4>
                                <p className="text-muted" style={{ lineHeight: '1.7' }}>
                                    Steady appreciation with high demand from buyers and investors
                                </p>
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-body" style={{ textAlign: 'center', padding: '40px 24px' }}>
                                <div style={{
                                    width: '70px',
                                    height: '70px',
                                    background: 'linear-gradient(135deg, rgba(201, 169, 97, 0.12) 0%, rgba(201, 169, 97, 0.05) 100%)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 20px',
                                    border: '1.5px solid rgba(201, 169, 97, 0.25)'
                                }}>
                                    <Home size={32} color="#c9a961" />
                                </div>
                                <h4 style={{ marginBottom: '12px' }}>Property Types</h4>
                                <p className="text-muted" style={{ lineHeight: '1.7' }}>
                                    Residential plots, independent houses, and premium villas
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Colonies in this Area */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '16px' }}>Colonies in {area.name}</h2>
                    <div className="accent-line" style={{ marginBottom: '40px' }}></div>

                    {areaColonies.length > 0 ? (
                        <div className="grid grid-cols-3">
                            {areaColonies.map(colony => (
                                <Link key={colony.id} to={`/colonies/${colony.slug}`} className="card" style={{ textDecoration: 'none' }}>
                                    <div className="card-body" style={{ padding: '28px' }}>
                                        <h3 style={{ fontSize: '1.4rem', marginBottom: '12px', color: 'var(--primary)' }}>
                                            {colony.name}
                                        </h3>
                                        <div style={{
                                            display: 'inline-block',
                                            background: 'rgba(201, 169, 97, 0.1)',
                                            padding: '6px 14px',
                                            borderRadius: '20px',
                                            fontSize: '0.9rem',
                                            fontWeight: '600',
                                            color: 'var(--accent)',
                                            marginBottom: '16px'
                                        }}>
                                            ₹{colony.avgRate}/sqft
                                        </div>
                                        <p className="text-muted" style={{ marginBottom: '16px', lineHeight: '1.7' }}>
                                            {colony.description.substring(0, 120)}...
                                        </p>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            color: 'var(--accent)',
                                            fontWeight: '600',
                                            fontSize: '0.95rem'
                                        }}>
                                            View Details <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '60px 0' }}>
                            <p className="text-muted" style={{ fontSize: '1.1rem' }}>
                                More colonies coming soon in this area.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)',
                padding: '70px 0',
                textAlign: 'center',
                color: 'white'
            }}>
                <div className="container">
                    <h2 style={{ color: 'white', marginBottom: '16px' }}>
                        Interested in {area.name}?
                    </h2>
                    <p style={{ fontSize: '1.15rem', color: '#cbd5e1', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
                        Get personalized assistance and verified property listings in this area.
                    </p>
                    <a href="tel:+919876543210" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
                        Contact Our Experts
                    </a>
                </div>
            </section>
        </>
    );
}
