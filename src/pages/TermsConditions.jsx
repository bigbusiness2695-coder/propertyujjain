import React from 'react';
import SEOHead from '../components/SEOHead';
import { Scale } from 'lucide-react';

export default function TermsConditions() {
    return (
        <>
            <SEOHead
                title="Terms & Conditions | PropertyUjjain.com"
                description="Review the terms and conditions governing the use of PropertyUjjain.com and our real estate consultation services in Ujjain."
                canonicalUrl="/terms"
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
                    <Scale size={48} color="var(--accent)" style={{ margin: '0 auto 24px' }} />
                    <h1 style={{ color: 'white', marginBottom: '16px', fontFamily: "'Cinzel', serif" }}>Terms & Conditions</h1>
                    <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>Operational Guidelines & Legal Agreements</p>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div className="card" style={{ padding: '40px', background: 'var(--surface)' }}>
                        <p style={{ lineHeight: '1.8', marginBottom: '24px', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                            By accessing <strong>PropertyUjjain.com</strong> and utilizing the elite consultation services of Rajendra Kumawat, you mathematically agree to be bound by the following comprehensive operational terms and conditions.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>1. Nature of Real Estate Services</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '24px', color: 'var(--text-main)' }}>
                            PropertyUjjain acts as a premium, highly specialized real estate advisory and facilitation firm operating exclusively within Ujjain, Madhya Pradesh. We actively assist clients in identifying, negotiating, and officially registering high-value residential plots, luxury bungalows, and commercial land assets. However, the final execution of all financial transactions occurs strictly between the formalized buyer and the documented property seller/colonizer.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>2. Absolute Accuracy of Market Data</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '24px', color: 'var(--text-main)' }}>
                            While our dedicated advisory team aggressively maintains hyper-accurate, real-time pricing databases reflecting peak Ujjain market valuations (especially concerning the upcoming Simhastha 2028 infrastructure boom), real estate valuations are fundamentally dynamic. Listed property prices, exact square footages, and RERA approval statuses are strictly subject to immediate market fluctuation and must be legally verified prior to executing any massive capital deployment.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>3. Intellectual Property Rights</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '24px', color: 'var(--text-main)' }}>
                            All localized market research, custom area photography, proprietary pricing algorithms, and the elite <strong>PropertyUjjain.com</strong> brand identity belong exclusively to our corporate entity. Unauthorized scraping, replication, or distribution of our proprietary market insights for external commercial gain is strictly prohibited and subject to immediate legal action.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>4. Advisory Limitation of Liability</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '24px', color: 'var(--text-main)' }}>
                            We mathematically guarantee operating with absolute, uncompromising fiduciary transparency during your acquisition process. However, PropertyUjjain shall not be held financially liable for localized municipal zoning alterations, sudden government infrastructure shifts, or unforeseen legal encumbrances that fundamentally materialize after the official sub-registrar registry execution has been legally finalized.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>5. Governing Legal Jurisdiction</h2>
                        <p style={{ lineHeight: '1.8', color: 'var(--text-main)' }}>
                            These Terms and Conditions are governed precisely by the real estate operational laws of Madhya Pradesh, India. Any operational disputes arising from massive capital transactions facilitated through this platform shall be subject strictly to the exclusive legal jurisdiction of the competent courts physically located within Ujjain.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}



