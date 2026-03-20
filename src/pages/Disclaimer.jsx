import React from 'react';
import SEOHead from '../components/SEOHead';
import { AlertCircle } from 'lucide-react';

export default function Disclaimer() {
    return (
        <>
            <SEOHead
                title="Legal Disclaimer | PropertyUjjain.com"
                description="Understand the legal limits of our real estate advisory data. PropertyUjjain.com urges independent RERA verification for all Ujjain property acquisitions."
                canonicalUrl="/disclaimer"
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
                    <AlertCircle size={48} color="var(--accent)" style={{ margin: '0 auto 24px' }} />
                    <h1 style={{ color: 'white', marginBottom: '16px', fontFamily: "'Cinzel', serif" }}>Legal Disclaimer</h1>
                    <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>Critical real estate investment advisories.</p>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div className="card" style={{ padding: '40px', background: 'var(--surface)' }}>
                        <p style={{ lineHeight: '1.8', marginBottom: '32px', color: 'var(--text-main)', fontSize: '1.1rem', paddingBottom: '24px', borderBottom: '1px solid var(--border-light)' }}>
                            The comprehensive localized market data, predictive pricing analytics, and specific township listings provided across <strong>PropertyUjjain.com</strong> are published exclusively for general informational and educational purposes.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-main)' }}>No Financial or Legal Warranty</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '32px', color: 'var(--text-main)' }}>
                            While our elite advisory team, spearheaded by Rajendra Kumawat, executes massive, highly accurate intelligence gathering directly from on-ground operations in Ujjain, we make no absolute, legally binding warranties regarding the exact completeness, reliability, or instantaneous real-time accuracy of property rates. Any action you take strictly based upon the architectural market profiles, predictive trend models (e.g., surrounding Simhastha 2028), or specific plot availability displayed on this platform is fundamentally at your own personal financial risk.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-main)' }}>Independent RERA Verification Mandate</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '32px', color: 'var(--text-main)' }}>
                            We categorically mandate that every prospective buyer execute independent legal due diligence. You must personally verify the explicit <strong>Real Estate Regulatory Authority (RERA)</strong> registration status, the highly specific exact Town & Country Planning (TNCP) master layout approvals, and all localized municipal tax clearances fundamentally prior to initiating any massive capital deployment or executing formalized booking documents with any colonizer.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--text-main)' }}>External Third-Party Links</h2>
                        <p style={{ lineHeight: '1.8', color: 'var(--text-main)' }}>
                            Our platform may occasionally incorporate strategic digital routing to external third-party entities, government administrative portals, or banking institutions. We fundamentally possess no operational control over the specific, localized nature, active content, or exact availability of those independent domains. The explicit inclusion of any external digital link does not intrinsically imply an absolute, unconditional corporate recommendation or holistic endorsement of the views expressed within them.
                        </p>

                        <div style={{ marginTop: '40px', padding: '24px', background: 'rgba(212, 175, 55, 0.05)', borderRadius: '12px', border: '1px solid var(--accent)' }}>
                            <p style={{ margin: 0, color: 'var(--accent)', fontWeight: '600', textAlign: 'center' }}>
                                For explicit clarification regarding a specific Ujjain property listed on this platform, contact our elite operations desk instantly at +91 98266 44597 before deploying capital.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}



