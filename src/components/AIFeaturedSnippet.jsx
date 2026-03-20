import React from 'react';
import { TrendingUp, CheckCircle } from 'lucide-react';

/**
 * Market Insights & Overview Block
 * Upgraded to an ultra-premium, full-width grid layout.
 */
export default function AIFeaturedSnippet({ heading, content, keyFacts = [] }) {
    if (!content) return null;

    return (
        <aside
            aria-label="Market Insights Overview"
            style={{
                background: 'linear-gradient(145deg, rgba(20,20,35,0.95) 0%, rgba(10,10,20,0.98) 100%)',
                border: '1px solid rgba(212,175,55,0.3)',
                borderRadius: '16px',
                padding: 'clamp(24px, 4vw, 40px)',
                margin: '0 auto 48px',
                width: '100%',
                boxShadow: '0 10px 30px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Top gold shine */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }} />

            <div style={{
                display: 'grid',
                gridTemplateColumns: keyFacts.length > 0 ? 'repeat(auto-fit, minmax(300px, 1fr))' : '1fr',
                gap: 'clamp(24px, 4vw, 40px)',
                alignItems: 'center'
            }}>

                {/* Left Column: Heading & Content */}
                <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(212,175,55,0.1)', padding: '6px 14px', borderRadius: '20px', marginBottom: '24px' }}>
                        <TrendingUp size={16} color="var(--accent)" />
                        <span style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Expert Market Intelligence</span>
                    </div>

                    <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', fontFamily: "'Cinzel', serif", color: 'white', marginBottom: '16px', lineHeight: '1.3' }}>
                        {heading || 'Market Insights'}
                    </h2>

                    <p style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
                        {content}
                    </p>
                </div>

                {/* Right Column: Key Facts Grid */}
                {keyFacts.length > 0 && (
                    <div style={{ background: 'rgba(5,5,10,0.5)', padding: 'clamp(20px, 3vw, 28px)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ fontSize: '1rem', color: 'white', marginBottom: '20px', fontFamily: "'Outfit', sans-serif", letterSpacing: '0.05em', textTransform: 'uppercase' }}>Key Takeaways</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none', padding: 0, margin: 0 }}>
                            {keyFacts.map((fact, idx) => {
                                const [label, ...rest] = fact.split(':');
                                const value = rest.join(':');
                                return (
                                    <li key={idx} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                        <CheckCircle size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                                        <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>
                                            <strong style={{ color: '#e2e8f0' }}>{label}:</strong>
                                            <span style={{ color: 'var(--text-muted)' }}>{value}</span>
                                        </p>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                )}
            </div>
        </aside>
    );
}
