import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Buy', path: '/house-for-sale-ujjain' },
        { name: 'Sell', path: '/sell-property-ujjain' },
        { name: 'Rates', path: '/ujjain-property-rates' },
        { name: 'Areas', path: '/areas/freeganj' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <header className="navbar">
            <div className="container flex justify-between items-center" style={{ height: '100%' }}>
                {/* Premium Logo */}
                <Link to="/" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #c9a961 0%, #b8954d 100%)',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(201, 169, 97, 0.25)'
                    }}>
                        <span style={{
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '1.3rem',
                            fontFamily: "'Playfair Display', serif"
                        }}>PU</span>
                    </div>
                    <div>
                        <span style={{
                            display: 'block',
                            fontWeight: '600',
                            fontSize: '1.3rem',
                            lineHeight: '1',
                            fontFamily: "'Playfair Display', serif",
                            color: 'var(--primary)'
                        }}>PropertyUjjain</span>
                        <span style={{
                            fontSize: '0.7rem',
                            color: 'var(--accent)',
                            fontWeight: '500',
                            letterSpacing: '0.05em'
                        }}>PREMIUM REAL ESTATE</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-menu flex items-center gap-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a href="tel:+919876543210" className="btn btn-primary" style={{ marginLeft: '1rem', padding: '10px 20px', fontSize: '0.9rem' }}>
                        <Phone size={16} style={{ marginRight: '8px' }} /> Call Now
                    </a>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div style={{
                    position: 'absolute',
                    top: 'var(--header-height)',
                    left: 0,
                    right: 0,
                    background: 'rgba(255, 255, 255, 0.98)',
                    backdropFilter: 'blur(12px)',
                    borderBottom: '1px solid var(--border-light)',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                }}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                            style={{ display: 'block', padding: '14px 16px' }}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a href="tel:+919876543210" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
                        <Phone size={16} style={{ marginRight: '8px' }} /> Call Now
                    </a>
                </div>
            )}
        </header>
    );
}
