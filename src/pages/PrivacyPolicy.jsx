import React from 'react';
import SEOHead from '../components/SEOHead';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicy() {
    return (
        <>
            <SEOHead
                title="Privacy Policy | PropertyUjjain.com - Secure Data Handling"
                description="Our strict privacy policy ensures your personal and financial data remains 100% confidential. Learn how PropertyUjjain.com secures your real estate inquiries."
                canonicalUrl="/privacy-policy"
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
                    <ShieldCheck size={48} color="var(--accent)" style={{ margin: '0 auto 24px' }} />
                    <h1 style={{ color: 'white', marginBottom: '16px', fontFamily: "'Cinzel', serif" }}>Privacy Policy</h1>
                    <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>Last Updated: March 2026</p>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div className="card" style={{ padding: '40px', background: 'var(--surface)' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>1. Introduction</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '24px', color: 'var(--text-main)' }}>
                            At <strong>PropertyUjjain.com</strong>, we hold the privacy and security of your personal data to the highest standard. Operating in the elite real estate sector requires absolute confidentiality. This Privacy Policy outlines precisely how we collect, use, and irrevocably protect the information you provide when interacting with our digital platform or consulting with Rajendra Kumawat.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>2. Information We Collect</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '12px', color: 'var(--text-main)' }}>
                            We strictly minimize data collection to what is operationally essential to facilitate your real estate acquisition or sale:
                        </p>
                        <ul style={{ paddingLeft: '20px', marginBottom: '24px', color: 'var(--text-main)', lineHeight: '1.8' }}>
                            <li><strong>Identity Data:</strong> Full name, organizational titles (for commercial entities).</li>
                            <li><strong>Contact Channels:</strong> Verified phone numbers, WhatsApp contacts, and active email addresses.</li>
                            <li><strong>Financial Parameters:</strong> Your indicated investment budget precisely to filter matching plot or bungalow inventory across Ujjain.</li>
                        </ul>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>3. Zero-Sharing Mandate</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '24px', color: 'var(--text-main)' }}>
                            We operate a strict, foundational zero-sharing mandate. Your contact information, investment capabilities, and browsing inquiries are <strong>never sold, rented, or distributed</strong> to any third-party marketing agencies, external localized brokers, or independent contractors. All data remains exclusively within the fortified PropertyUjjain ecosystem to solely service your direct requests.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>4. Data Security Protocols</h2>
                        <p style={{ lineHeight: '1.8', marginBottom: '24px', color: 'var(--text-main)' }}>
                            Our localized servers and CRM databases utilize modern encryption protocols to prevent unauthorized interception. While no digital platform is invulnerable, we deploy rigorous organizational safeguards to ensure your financial constraints and contact mechanisms remain hidden from public market visibility.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--accent)' }}>5. Contact Our Privacy Team</h2>
                        <p style={{ lineHeight: '1.8', color: 'var(--text-main)' }}>
                            If you require immediate deletion of your consultation records or have specific questions regarding this policy, contact our Director of Operations, Rajendra Kumawat, directly at <strong>+91 98266 44597</strong> or visit our central Freeganj administrative office.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}



