import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ArrowRight, Home, Building2, TrendingUp, Users } from 'lucide-react';
import Logo from './Logo';

const quickLinks = [
    { label: 'Property for Sale in Ujjain', to: '/property-for-sale-ujjain' },
    { label: 'Plots for Sale in Ujjain', to: '/plot-for-sale-ujjain' },
    { label: 'Houses for Sale in Ujjain', to: '/house-for-sale-ujjain' },
    { label: 'Flats for Sale in Ujjain', to: '/flat-for-sale-ujjain' },
    { label: 'Commercial Property Ujjain', to: '/commercial-property-ujjain' },
    { label: 'Sell Your Property', to: '/sell-property-ujjain' },
    { label: 'Property Rates 2026', to: '/ujjain-property-rates' },
    { label: 'Investment Guide Ujjain', to: '/is-ujjain-good-for-property-investment' },
];

const areaLinks = [
    { label: 'Nanakheda', to: '/areas/nanakheda' },
    { label: 'Dewas Road', to: '/areas/dewas-road' },
    { label: 'Freeganj', to: '/areas/freeganj' },
    { label: 'Mahakal Area', to: '/areas/mahakal-area' },
    { label: 'Indore Road', to: '/areas/indore-road' },
    { label: 'Agar Road', to: '/areas/agar-road' },
    { label: 'Sethi Nagar', to: '/areas/sethi-nagar' },
    { label: 'Rishi Nagar', to: '/areas/rishi-nagar' },
];

const developerLinks = [
    { label: 'All Colonisers in Ujjain', to: '/colonisers-in-ujjain' },
    { label: 'Township Projects', to: '/township-projects-in-ujjain' },
    { label: 'RERA Approved Projects', to: '/rera-approved-projects-in-ujjain' },
    { label: 'New Projects 2026', to: '/new-projects-in-ujjain' },
    { label: 'House Construction', to: '/house-construction-in-ujjain' },
    { label: 'Building Contractors', to: '/building-contractors-in-ujjain' },
    { label: 'Architects in Ujjain', to: '/architects-in-ujjain' },
    { label: 'Interior Designers', to: '/interior-designers-in-ujjain' },
];

const stats = [
    { icon: Home, label: 'Properties Listed', value: '500+' },
    { icon: Users, label: 'Happy Clients', value: '1,200+' },
    { icon: Building2, label: 'Projects Verified', value: '80+' },
    { icon: TrendingUp, label: 'Years Experience', value: '15+' },
];

const footerLinkStyle = {
    color: '#94a3b8',
    fontSize: '0.88rem',
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    minHeight: '32px',
    textDecoration: 'none',
    transition: 'color 0.2s',
};

export default function Footer() {
    return (
        <footer
            role="contentinfo"
            style={{
                background: 'linear-gradient(160deg, #07071a 0%, #0d0d25 50%, #111130 100%)',
                color: 'white',
                marginTop: 'auto',
                borderTop: '1px solid rgba(212,175,55,0.25)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background glow accents */}
            <div aria-hidden="true" style={{
                position: 'absolute', top: '-80px', left: '-80px',
                width: '320px', height: '320px',
                background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />
            <div aria-hidden="true" style={{
                position: 'absolute', bottom: '-60px', right: '-60px',
                width: '260px', height: '260px',
                background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)',
                pointerEvents: 'none',
            }} />

            {/* ── STATS BAR ──────────────────────────────────── */}
            <div style={{
                borderBottom: '1px solid rgba(212,175,55,0.12)',
                background: 'rgba(212,175,55,0.04)',
                padding: '20px 0',
            }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                        gap: '16px',
                        textAlign: 'center',
                    }}>
                        {stats.map(({ icon: Icon, label, value }) => (
                            <div key={label} style={{ padding: '8px' }}>
                                <div style={{
                                    display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', gap: '8px', marginBottom: '4px',
                                }}>
                                    <Icon size={16} color="var(--accent)" aria-hidden="true" />
                                    <span style={{
                                        fontSize: 'clamp(1.1rem,2vw,1.5rem)', fontWeight: '800',
                                        background: 'linear-gradient(90deg,#C9A941,#F5E17A)',
                                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                    }}>{value}</span>
                                </div>
                                <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: '500', letterSpacing: '0.05em', textTransform: 'uppercase', margin: 0 }}>{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── MAIN FOOTER GRID ────────────────────────────── */}
            <div className="container" style={{ paddingTop: '52px', paddingBottom: '16px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: '40px 32px',
                }}>

                    {/* Col 1  -  Brand + Contact */}
                    <div>
                        <div style={{ marginBottom: '20px' }}>
                            <Logo light size="sm" />
                        </div>
                        <p style={{ color: '#94a3b8', lineHeight: '1.75', fontSize: '0.9rem', marginBottom: '24px' }}>
                            <strong style={{ color: '#cbd5e1' }}>PropertyUjjain.com</strong>  -  Ujjain's most trusted real estate advisor. Premium plots, houses, flats and commercial properties  -  all verified. Expert guidance by <strong style={{ color: '#e2e8f0' }}>Rajendra Kumawat</strong>.
                        </p>

                        {/* WhatsApp CTA */}
                        <a
                            href="https://wa.me/919826644597"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp Rajendra Kumawat for property inquiry"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                background: 'linear-gradient(135deg,#1a7f3c,#25D366)',
                                color: 'white', fontWeight: '700', fontSize: '0.88rem',
                                padding: '10px 18px', borderRadius: '8px',
                                textDecoration: 'none', marginBottom: '24px',
                                boxShadow: '0 4px 15px rgba(37,211,102,0.25)',
                            }}
                        >
                            <MessageCircle size={16} aria-hidden="true" />
                            WhatsApp for Free Advice
                        </a>

                        {/* NAP  -  Name Address Phone (Local SEO) */}
                        <address style={{ fontStyle: 'normal' }}>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none' }}>
                                <li>
                                    <a href="https://maps.google.com/?q=Freeganj,Ujjain,MP" target="_blank" rel="noopener noreferrer"
                                        style={{ ...footerLinkStyle, color: '#cbd5e1' }}
                                        aria-label="View office on Google Maps"
                                        onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#cbd5e1'}
                                    >
                                        <span style={{ background: 'rgba(212,175,55,0.1)', padding: '6px', borderRadius: '6px', flexShrink: 0 }}>
                                            <MapPin size={15} color="var(--accent)" aria-hidden="true" />
                                        </span>
                                        Freeganj, Ujjain  -  456010, MP
                                    </a>
                                </li>
                                <li>
                                    <a href="tel:+919826644597" style={{ ...footerLinkStyle, color: '#cbd5e1' }}
                                        onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#cbd5e1'}
                                        aria-label="Call Rajendra Kumawat"
                                    >
                                        <span style={{ background: 'rgba(212,175,55,0.1)', padding: '6px', borderRadius: '6px', flexShrink: 0 }}>
                                            <Phone size={15} color="var(--accent)" aria-hidden="true" />
                                        </span>
                                        +91 98266 44597
                                    </a>
                                </li>
                                <li>
                                    <a href="mailto:contact@propertyujjain.com" style={{ ...footerLinkStyle, color: '#cbd5e1' }}
                                        onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                                        onMouseLeave={e => e.currentTarget.style.color = '#cbd5e1'}
                                        aria-label="Email PropertyUjjain"
                                    >
                                        <span style={{ background: 'rgba(212,175,55,0.1)', padding: '6px', borderRadius: '6px', flexShrink: 0 }}>
                                            <Mail size={15} color="var(--accent)" aria-hidden="true" />
                                        </span>
                                        contact@propertyujjain.com
                                    </a>
                                </li>
                            </ul>
                        </address>
                    </div>

                    {/* Col 2  -  Quick Links */}
                    <nav aria-label="Footer property links">
                        <h3 style={{ color: 'white', fontSize: '0.98rem', fontWeight: '700', marginBottom: '20px', fontFamily: "'Cinzel',serif", letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                            Property Links
                        </h3>
                        <div style={{ width: '36px', height: '2px', background: 'linear-gradient(90deg,var(--accent),transparent)', marginBottom: '16px', borderRadius: '2px' }} />
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', listStyle: 'none' }}>
                            {quickLinks.map(({ label, to }) => (
                                <li key={to}>
                                    <Link to={to} style={footerLinkStyle}
                                        onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '4px'; }}
                                        onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.paddingLeft = '0'; }}
                                    >
                                        <ArrowRight size={12} color="var(--accent)" aria-hidden="true" />
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Col 3  -  Top Areas */}
                    <nav aria-label="Top property areas in Ujjain">
                        <h3 style={{ color: 'white', fontSize: '0.98rem', fontWeight: '700', marginBottom: '20px', fontFamily: "'Cinzel',serif", letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                            Top Areas
                        </h3>
                        <div style={{ width: '36px', height: '2px', background: 'linear-gradient(90deg,var(--accent),transparent)', marginBottom: '16px', borderRadius: '2px' }} />
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', listStyle: 'none' }}>
                            {areaLinks.map(({ label, to }) => (
                                <li key={to}>
                                    <Link to={to} style={footerLinkStyle}
                                        onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '4px'; }}
                                        onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.paddingLeft = '0'; }}
                                    >
                                        <ArrowRight size={12} color="var(--accent)" aria-hidden="true" />
                                        Property in {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Col 4  -  Developers & Services */}
                    <nav aria-label="Developers and construction services">
                        <h3 style={{ color: 'white', fontSize: '0.98rem', fontWeight: '700', marginBottom: '20px', fontFamily: "'Cinzel',serif", letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                            Developers & Services
                        </h3>
                        <div style={{ width: '36px', height: '2px', background: 'linear-gradient(90deg,var(--accent),transparent)', marginBottom: '16px', borderRadius: '2px' }} />
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', listStyle: 'none' }}>
                            {developerLinks.map(({ label, to }) => (
                                <li key={to}>
                                    <Link to={to} style={footerLinkStyle}
                                        onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.paddingLeft = '4px'; }}
                                        onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.paddingLeft = '0'; }}
                                    >
                                        <ArrowRight size={12} color="var(--accent)" aria-hidden="true" />
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* ── TRUST BADGES ──────────────────────────────── */}
                <div style={{
                    marginTop: '44px',
                    padding: '20px 24px',
                    background: 'rgba(212,175,55,0.05)',
                    borderRadius: '12px',
                    border: '1px solid rgba(212,175,55,0.12)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '16px',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    {[
                        '✅ RERA Verified Projects',
                        '🏆 15+ Years Experience',
                        '📍 Locally Trusted in Ujjain',
                        '🔒 Legally Vetted Properties',
                        '⭐ 1,200+ Satisfied Clients',
                    ].map(badge => (
                        <span key={badge} style={{
                            fontSize: '0.82rem', color: '#cbd5e1', fontWeight: '500',
                            padding: '6px 14px', background: 'rgba(255,255,255,0.04)',
                            borderRadius: '20px', border: '1px solid rgba(255,255,255,0.08)',
                            whiteSpace: 'nowrap',
                        }}>{badge}</span>
                    ))}
                </div>

                {/* ── BOTTOM BAR ──────────────────────────────────── */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.07)',
                    marginTop: '32px',
                    paddingTop: '20px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <span style={{ color: '#4b5563', fontSize: '0.82rem' }}>
                        © {new Date().getFullYear()} <strong style={{ color: '#6b7280' }}>PropertyUjjain.com</strong> · All rights reserved · Freeganj, Ujjain MP
                    </span>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <Link to="/sitemap" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                            onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
                        >
                            Sitemap
                        </Link>
                        <span style={{ color: 'rgba(255,255,255,0.1)' }}>|</span>
                        <Link to="/privacy-policy" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                            onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
                        >
                            Privacy Policy
                        </Link>
                        <Link to="/terms" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                            onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
                        >
                            Terms
                        </Link>
                        <Link to="/disclaimer" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                            onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
                        >
                            Disclaimer
                        </Link>
                        <span style={{ color: 'rgba(255,255,255,0.1)' }}>|</span>
                        <Link to="/property-verification-checklist-ujjain" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                            onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
                        >
                            Verification Checklist
                        </Link>
                        <Link to="/contact" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                            onMouseLeave={e => e.currentTarget.style.color = '#6b7280'}
                        >
                            Contact
                        </Link>
                        <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer"
                            style={{ color: '#25D366', fontWeight: '700', fontSize: '0.82rem', textDecoration: 'none' }}
                            aria-label="WhatsApp us"
                        >
                            💬 WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

