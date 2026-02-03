import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
            color: 'white',
            marginTop: 'auto',
            borderTop: '1px solid rgba(201, 169, 97, 0.2)'
        }}>
            <div className="container section" style={{ paddingTop: '60px', paddingBottom: '40px' }}>
                <div className="grid grid-cols-3" style={{ gap: '48px' }}>

                    {/* Column 1: Brand & NAP */}
                    <div>
                        <div style={{ marginBottom: '24px' }}>
                            <h3 style={{
                                color: 'white',
                                marginBottom: '8px',
                                fontFamily: "'Playfair Display', serif",
                                fontSize: '1.5rem'
                            }}>PropertyUjjain</h3>
                            <div style={{
                                width: '50px',
                                height: '3px',
                                background: 'linear-gradient(90deg, #c9a961 0%, #e5d4a6 100%)',
                                marginBottom: '16px'
                            }}></div>
                        </div>
                        <p style={{ color: '#cbd5e1', marginBottom: '24px', lineHeight: '1.7' }}>
                            The most trusted local expertise for buying, selling, and investing in Ujjain real estate. Verified listings, transparent deals.
                        </p>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3" style={{ color: '#e5e7eb' }}>
                                <div style={{
                                    background: 'rgba(201, 169, 97, 0.15)',
                                    padding: '8px',
                                    borderRadius: '6px'
                                }}>
                                    <MapPin size={18} color="#c9a961" />
                                </div>
                                <span>Freeganj, Ujjain, MP 456010</span>
                            </div>
                            <div className="flex items-center gap-3" style={{ color: '#e5e7eb' }}>
                                <div style={{
                                    background: 'rgba(201, 169, 97, 0.15)',
                                    padding: '8px',
                                    borderRadius: '6px'
                                }}>
                                    <Phone size={18} color="#c9a961" />
                                </div>
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-3" style={{ color: '#e5e7eb' }}>
                                <div style={{
                                    background: 'rgba(201, 169, 97, 0.15)',
                                    padding: '8px',
                                    borderRadius: '6px'
                                }}>
                                    <Mail size={18} color="#c9a961" />
                                </div>
                                <span>hello@propertyujjain.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 style={{
                            color: 'white',
                            fontSize: '1.1rem',
                            marginBottom: '24px',
                            fontFamily: "'Playfair Display', serif"
                        }}>Quick Links</h4>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <Link to="/house-for-sale-ujjain" style={{
                                    color: '#cbd5e1',
                                    transition: 'color 0.3s'
                                }} onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                    onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>
                                    Buy House
                                </Link>
                            </li>
                            <li>
                                <Link to="/plot-for-sale-ujjain" style={{ color: '#cbd5e1' }}
                                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                    onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>
                                    Buy Plot
                                </Link>
                            </li>
                            <li>
                                <Link to="/sell-property-ujjain" style={{ color: '#cbd5e1' }}
                                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                    onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>
                                    Sell Property
                                </Link>
                            </li>
                            <li>
                                <Link to="/ujjain-property-rates" style={{ color: '#cbd5e1' }}
                                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                    onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>
                                    Current Rates
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" style={{ color: '#cbd5e1' }}
                                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                    onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Areas & Colonies */}
                    <div>
                        <h4 style={{
                            color: 'white',
                            fontSize: '1.1rem',
                            marginBottom: '24px',
                            fontFamily: "'Playfair Display', serif"
                        }}>Top Areas</h4>
                        <ul className="flex flex-col gap-3">
                            {['nanakheda', 'freeganj', 'dewas-road', 'sanwer-road', 'indore-road', 'ghatiya'].map(area => (
                                <li key={area}>
                                    <Link to={`/areas/${area}`} style={{ color: '#cbd5e1' }}
                                        onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                        onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>
                                        {area.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <h4 style={{
                            color: 'white',
                            fontSize: '0.95rem',
                            marginTop: '24px',
                            marginBottom: '16px',
                            fontFamily: "'Playfair Display', serif"
                        }}>Popular Colonies</h4>
                        <ul className="flex flex-col gap-2" style={{ fontSize: '0.9rem' }}>
                            <li>
                                <Link to="/colonies/rishi-nagar-property-ujjain" style={{ color: '#9ca3af' }}
                                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>
                                    Rishi Nagar
                                </Link>
                            </li>
                            <li>
                                <Link to="/colonies/sindhi-colony-property-ujjain" style={{ color: '#9ca3af' }}
                                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>
                                    Sindhi Colony
                                </Link>
                            </li>
                            <li>
                                <Link to="/colonies/vasant-vihar-property-ujjain" style={{ color: '#9ca3af' }}
                                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                                    onMouseLeave={(e) => e.target.style.color = '#9ca3af'}>
                                    Vasant Vihar
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    marginTop: '48px',
                    paddingTop: '24px',
                    textAlign: 'center',
                    color: '#9ca3af',
                    fontSize: '0.9rem'
                }}>
                    © {new Date().getFullYear()} PropertyUjjain.com. All rights reserved. | Crafted with excellence for Ujjain's real estate market.
                </div>
            </div>
        </footer>
    );
}
