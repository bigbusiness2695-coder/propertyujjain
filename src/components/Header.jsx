import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown, Map, Home, Building, Building2, MapPin, Landmark, LineChart, TrendingUp, Activity, Star, CheckCircle, Handshake, ClipboardList, Briefcase, Users, Wrench, PenTool, BookOpen } from 'lucide-react';
import Logo from './Logo';

/* ── Nav structure ─────────────────────────────────────────── */
const navItems = [
    {
        label: 'Properties',
        href: '/property-for-sale-ujjain',
        children: [
            { label: 'Plots / Land', href: '/plot-for-sale-ujjain', icon: <Map size={16} color="var(--accent)" /> },
            { label: 'Houses & Villas', href: '/house-for-sale-ujjain', icon: <Home size={16} color="var(--accent)" /> },
            { label: 'Commercial Spaces', href: '/commercial-property-ujjain', icon: <Building size={16} color="var(--accent)" /> },
            { label: 'Premium Colonies', href: '/premium-colonies-in-ujjain', icon: <Star size={16} color="var(--accent)" /> },
        ]
    },
    {
        label: 'Sell / Post',
        href: '/sell-property-ujjain',
        // Removed dropdown to reduce clutter, direct link to action
    },
    {
        label: 'Market Rates',
        href: '/ujjain-property-rates',
        // Removed dropdown, direct link to the main comprehensive hub
    },
    {
        label: 'Insights & Network',
        href: '/blog',
        children: [
            { label: 'Market Intelligence Blog', href: '/blog', icon: <BookOpen size={16} color="var(--accent)" /> },
            { label: 'Simhastha 2028 Impact', href: '/blog/ujjain-property-rates-simhastha-2028-impact', icon: <Landmark size={16} color="var(--accent)" /> },
            { label: 'NRI Investment Guide', href: '/blog/top-5-colonies-for-nri-investment-in-ujjain', icon: <CheckCircle size={16} color="var(--accent)" /> },
            { label: 'Top Developers & Dealers', href: '/colonisers-in-ujjain', icon: <Users size={16} color="var(--accent)" /> },
        ]
    }
];

/* ── Dropdown Sub-menu ──────────────────────────────────────── */
function Dropdown({ items, visible, isTwoCol }) {
    if (!visible) return null;
    return (
        <div style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(10,10,26,0.97)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            padding: '12px',
            minWidth: isTwoCol ? '380px' : '220px',
            boxShadow: '0 20px 48px rgba(0,0,0,0.6)',
            zIndex: 2000,
            animation: 'menuFadeIn 0.15s ease-out',
        }}>
            <style>{`@keyframes menuFadeIn{from{opacity:0;transform:translateX(-50%) translateY(-6px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`}</style>
            <div style={{ display: 'grid', gridTemplateColumns: isTwoCol ? '1fr 1fr' : '1fr', gap: '4px' }}>
                {items.map((item) => (
                    <Link key={item.href + item.label} to={item.href} style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        padding: '10px 14px', borderRadius: '8px', color: 'var(--text-muted)',
                        fontSize: '0.9rem', fontWeight: '500', transition: 'all 0.2s', textDecoration: 'none',
                    }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,175,55,0.1)'; e.currentTarget.style.color = 'var(--accent)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
                    >
                        <span aria-hidden="true" style={{ fontSize: '1rem' }}>{item.icon}</span>
                        {item.label}
                    </Link>
                ))}
            </div>
        </div>
    );
}

/* ── Main Header ────────────────────────────────────────────── */
export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileExpanded, setMobileExpanded] = useState(null);
    const location = useLocation();
    const closeTimer = useRef(null);

    // Close everything on route change
    useEffect(() => {
        setMenuOpen(false);
        setActiveDropdown(null);
        setMobileExpanded(null);
    }, [location.pathname]);

    // Body scroll lock
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const openDropdown = (label) => {
        clearTimeout(closeTimer.current);
        setActiveDropdown(label);
    };

    const scheduleClose = () => {
        closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
    };

    return (
        <header className="navbar" role="banner">
            <div className="container header-container">

                {/* Logo */}
                <Link to="/" aria-label="PropertyUjjain Home" style={{ textDecoration: 'none', flexShrink: 0 }}>
                    <Logo />
                </Link>

                {/* Desktop Mega-Menu */}
                <nav className="desktop-menu" aria-label="Main navigation" style={{ alignItems: 'center', gap: '2px' }}>
                    {navItems.map((item) => (
                        <div key={item.label} style={{ position: 'relative' }}
                            onMouseEnter={() => item.children && openDropdown(item.label)}
                            onMouseLeave={() => item.children && scheduleClose()}
                        >
                            <Link
                                to={item.href}
                                className={`nav-link ${location.pathname === item.href ? 'active' : ''}`}
                                aria-current={location.pathname === item.href ? 'page' : undefined}
                                aria-haspopup={item.children ? 'true' : undefined}
                                aria-expanded={item.children ? activeDropdown === item.label : undefined}
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.88rem', padding: '10px 10px' }}
                            >
                                {item.label}
                                {item.children && <ChevronDown size={13} aria-hidden="true" style={{ transition: 'transform 0.2s', transform: activeDropdown === item.label ? 'rotate(180deg)' : 'rotate(0deg)' }} />}
                            </Link>
                            {item.children && (
                                <div onMouseEnter={() => openDropdown(item.label)} onMouseLeave={scheduleClose}>
                                    <Dropdown items={item.children} visible={activeDropdown === item.label} isTwoCol={item.children.length > 4} />
                                </div>
                            )}
                        </div>
                    ))}

                    <a href="tel:+919826644597" className="btn btn-primary" style={{ marginLeft: '10px', padding: '10px 18px', fontSize: '0.85rem' }} aria-label="Call Rajendra Kumawat">
                        <Phone size={14} aria-hidden="true" style={{ marginRight: '6px' }} /> Call Now
                    </a>
                </nav>

                {/* Hamburger */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-nav"
                >
                    {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                </button>
            </div>

            {/* Mobile Nav Accordion */}
            {menuOpen && (
                <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" style={{ padding: '12px 16px 20px', maxHeight: 'calc(100dvh - var(--header-height))', overflowY: 'auto' }}>
                    {navItems.map((item) => (
                        <div key={item.label}>
                            {item.children ? (
                                <div>
                                    <button
                                        onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                                        style={{
                                            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            padding: '14px 12px', background: 'none', border: 'none', cursor: 'pointer',
                                            color: 'var(--text-main)', fontSize: '1rem', fontWeight: '600', borderBottom: '1px solid rgba(255,255,255,0.05)',
                                            borderRadius: '6px',
                                        }}
                                        aria-expanded={mobileExpanded === item.label}
                                    >
                                        <span>{item.label}</span>
                                        <ChevronDown size={16} aria-hidden="true" style={{ transition: 'transform 0.2s', transform: mobileExpanded === item.label ? 'rotate(180deg)' : 'rotate(0)' }} />
                                    </button>
                                    {mobileExpanded === item.label && (
                                        <div style={{ paddingLeft: '8px', paddingBottom: '8px' }}>
                                            {item.children.map((child) => (
                                                <Link key={child.href + child.label} to={child.href}
                                                    style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 12px', color: 'var(--text-muted)', fontSize: '0.92rem', borderRadius: '6px' }}
                                                    onClick={() => setMenuOpen(false)}
                                                >
                                                    <span aria-hidden="true">{child.icon}</span> {child.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <Link to={item.href} onClick={() => setMenuOpen(false)}
                                    style={{ display: 'block', padding: '14px 12px', color: 'var(--text-main)', fontSize: '1rem', fontWeight: '600', borderBottom: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px' }}
                                >
                                    {item.label}
                                </Link>
                            )}
                        </div>
                    ))}

                    <a href="tel:+919826644597" className="btn btn-primary" style={{ marginTop: '16px', width: '100%', justifyContent: 'center', padding: '16px' }} aria-label="Call Rajendra Kumawat">
                        <Phone size={18} aria-hidden="true" style={{ marginRight: '10px' }} /> Call +91 98266 44597
                    </a>
                </nav>
            )}
        </header>
    );
}
