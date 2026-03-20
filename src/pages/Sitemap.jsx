import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { areas } from '../data/areas';
import { colonies } from '../data/colonies';
import { Map, MapPin, Building2, Home, Construction, TrendingUp, Users } from 'lucide-react';

export default function Sitemap() {
    const sitemapData = [
        {
            title: 'Core Real Estate (Money Pillars)',
            icon: Building2,
            links: [
                { path: '/', label: 'Home  -  PropertyUjjain.com' },
                { path: '/property-for-sale-ujjain', label: 'All Property For Sale' },
                { path: '/plot-for-sale-ujjain', label: 'Plots For Sale' },
                { path: '/house-for-sale-ujjain', label: 'Houses & Villas For Sale' },
                { path: '/flat-for-sale-ujjain', label: 'Flats & Apartments For Sale' },
                { path: '/commercial-property-ujjain', label: 'Commercial Property' }
            ]
        },
        {
            title: 'Seller Services',
            icon: Home,
            links: [
                { path: '/sell-property-ujjain', label: 'Sell Your Property' },
                { path: '/sell-plot-in-ujjain', label: 'Sell Plot' },
                { path: '/sell-house-in-ujjain', label: 'Sell House' },
                { path: '/sell-commercial-property-in-ujjain', label: 'Sell Commercial Property' },
                { path: '/post-property-requirement-ujjain', label: 'Post a Property Requirement' }
            ]
        },
        {
            title: 'Property Rates & Trends',
            icon: TrendingUp,
            links: [
                { path: '/ujjain-property-rates', label: 'Current Property Rates 2026' },
                { path: '/ujjain-plot-rates', label: 'Plot Rates in Ujjain' },
                { path: '/ujjain-house-rates', label: 'House Rates in Ujjain' },
                { path: '/ujjain-flat-rates', label: 'Flat Rates in Ujjain' },
                { path: '/property-price-trend-ujjain-2020-2026', label: 'Historical Price Trends (2020-2026)' },
            ]
        },
        {
            title: 'Construction & Agents',
            icon: Construction,
            links: [
                { path: '/construction-services-ujjain', label: 'Expert Construction Services' },
                { path: '/house-construction-in-ujjain', label: 'House & Villa Construction' },
                { path: '/building-contractors-in-ujjain', label: 'Class-A Building Contractors' },
                { path: '/architects-in-ujjain', label: 'Premium Architects' },
                { path: '/interior-designers-in-ujjain', label: 'Luxury Interior Designers' },
                { path: '/property-dealers-ujjain', label: 'Verified Property Dealers' },
                { path: '/best-property-broker-in-ujjain', label: 'Best Real Estate Brokers' }
            ]
        },
        {
            title: 'Market Intelligence',
            icon: Users,
            links: [
                { path: '/ujjain-real-estate-market-report-2026', label: 'Ujjain Real Estate Market Report 2026' },
                { path: '/is-ujjain-good-for-property-investment', label: 'Investment Guide: Is Ujjain a Good Investment?' },
                { path: '/ujjain-property-price-prediction-2030', label: 'Price Prediction to 2030 (Simhastha Impact)' },
                { path: '/best-areas-to-invest-in-ujjain', label: 'Best High-Yield Investment Areas' },
                { path: '/property-verification-checklist-ujjain', label: 'Property Title Verification Checklist' }
            ]
        },
        {
            title: 'Townships & Colonisers',
            icon: Map,
            links: [
                { path: '/colonies-in-ujjain', label: 'All RERA Colonies in Ujjain' },
                { path: '/premium-colonies-in-ujjain', label: 'Premium Luxury Colonies' },
                { path: '/growing-colonies-in-ujjain', label: 'High-Growth Emerging Colonies' },
                { path: '/new-township-colonies-in-ujjain', label: 'New Master-Planned Townships' },
                { path: '/tirupati-colonies-in-ujjain', label: 'Tirupati Group Developments' },
                { path: '/colonisers-in-ujjain', label: 'Verified Ujjain Colonisers Hub' },
                { path: '/top-colonisers-in-ujjain', label: 'Top 10 Tier-1 Colonisers' },
                { path: '/rera-approved-projects-in-ujjain', label: 'RERA Approved Projects 2026' }
            ]
        },
    ];

    // Dynamic Areas
    const areaLinks = areas.map(area => ({
        path: `/areas/${area.slug}`,
        label: `Property in ${area.name}`
    }));

    // Dynamic Colonies
    const colonyLinks = colonies.map(colony => ({
        path: `/colonies/${colony.slug}`,
        label: `${colony.name} (${colony.type})`
    }));

    return (
        <>
            <SEOHead
                title="Sitemap | PropertyUjjain.com"
                description="Navigate all property listings, market rates, area guides, and investment resources on PropertyUjjain.com  -  Ujjain\'s most trusted real estate portal."
                canonicalUrl="/sitemap"
                noIndex={true}
            />

            <section style={{
                background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)',
                padding: '120px 0 80px',
                textAlign: 'center',
                color: 'white',
                borderBottom: '1px solid var(--border)'
            }}>
                <div className="container">
                    <Map size={48} color="var(--accent)" style={{ margin: '0 auto 24px' }} />
                    <h1 style={{ color: 'white', marginBottom: '16px', fontFamily: "'Cinzel', serif" }}>Platform Sitemap</h1>
                    <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>Comprehensive Directory of Ujjain Real Estate</p>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">

                    {/* Core Static Silos */}
                    <div className="grid grid-cols-2" style={{ gap: '32px', marginBottom: '40px' }}>
                        {sitemapData.map((silo, index) => (
                            <div key={index} className="card" style={{ padding: '32px', background: 'var(--surface)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                                    <div style={{ padding: '10px', background: 'rgba(212,175,55,0.1)', borderRadius: '8px' }}>
                                        <silo.icon size={24} color="var(--accent)" />
                                    </div>
                                    <h2 style={{ fontSize: '1.3rem', margin: 0, fontFamily: "'Cinzel', serif" }}>{silo.title}</h2>
                                </div>

                                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {silo.links.map((link, idx) => (
                                        <li key={idx} style={{ paddingLeft: '20px', position: 'relative' }}>
                                            <span style={{ position: 'absolute', left: 0, top: '6px', width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '50%' }}></span>
                                            <Link to={link.path} style={{ color: 'var(--text-main)', textDecoration: 'none', transition: 'color 0.2s', fontSize: '1.05rem' }}
                                                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                                                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-main)'}
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Massive Dynamic Growth Corridors (Areas) */}
                    <div className="card" style={{ padding: '40px', background: 'var(--surface)', marginBottom: '40px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '20px' }}>
                            <div style={{ padding: '10px', background: 'rgba(212,175,55,0.1)', borderRadius: '8px' }}>
                                <MapPin size={24} color="var(--accent)" />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', margin: 0, fontFamily: "'Cinzel', serif" }}>Growth Corridors & Localities</h2>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                            {areaLinks.map((link, idx) => (
                                <Link key={idx} to={link.path} style={{
                                    padding: '12px 16px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: '8px',
                                    color: 'var(--text-main)', textDecoration: 'none', transition: 'all 0.3s'
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-main)'; }}>
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Highly Specific Premium Colonies */}
                    <div className="card" style={{ padding: '40px', background: 'var(--surface)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '20px' }}>
                            <div style={{ padding: '10px', background: 'rgba(212,175,55,0.1)', borderRadius: '8px' }}>
                                <Building2 size={24} color="var(--accent)" />
                            </div>
                            <h2 style={{ fontSize: '1.5rem', margin: 0, fontFamily: "'Cinzel', serif" }}>Premium Townships & Colonies</h2>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                            {colonyLinks.map((link, idx) => (
                                <Link key={idx} to={link.path} style={{
                                    padding: '12px 16px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: '8px',
                                    color: '#cbd5e1', textDecoration: 'none', transition: 'all 0.3s', fontSize: '0.9rem'
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'white'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = '#cbd5e1'; }}>
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}




