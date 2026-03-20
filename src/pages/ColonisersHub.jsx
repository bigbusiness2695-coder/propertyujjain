import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Phone, ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { colonisers, townships } from '../data/colonisers';

export default function ColonisersHub() {
    return (
        <>
            <SEOHead
                title="Colonisers in Ujjain  -  Top Developers & Township Projects 2026"
                description="Explore the top colonisers, builders and township developers in Ujjain. RERA-registered projects, plotted layouts and township communities. Guided by Rajendra Kumawat."
                canonicalUrl="/colonisers-in-ujjain"
                keywords="colonisers in ujjain, builders ujjain, developers ujjain, township ujjain, residential township ujjain, rera projects ujjain"
                breadcrumbs={[{ name: 'Colonisers', url: '/colonisers-in-ujjain' }]}
            />

            <section style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)', padding: 'clamp(48px,8vw,100px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>RERA REGISTERED · TRUSTED DEVELOPERS</p>
                    <h1 style={{ color: 'white', marginBottom: '16px' }}>Colonisers & Developers in <span style={{ color: 'var(--accent)' }}>Ujjain</span></h1>
                    
                    <div className="accent-line" style={{ margin: '16px auto 24px' }} />
                    <p style={{ color: '#94a3b8', maxWidth: '640px', margin: '0 auto', lineHeight: '1.8', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        Discover Ujjain\'s top colonisers, plotted developments and integrated township projects. All developers listed here are verified and RERA-compliant.
                    </p>
                </div>
            </section>

            {/* Coloniser Cards */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2>Top Colonisers in Ujjain</h2>
                        <div className="accent-line" style={{ margin: '14px auto' }} />
                    </header>
                    <div className="grid grid-cols-2" style={{ gap: '24px' }}>
                        {colonisers.map((c) => (
                            <Link key={c.id} to={`/colonisers/${c.slug}`} className="card" style={{ textDecoration: 'none' }} aria-label={`View ${c.name} projects`}>
                                <div className="card-body">
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
                                        <div style={{ width: '52px', height: '52px', background: 'linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(212,175,55,0.05) 100%)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', flexShrink: 0 }}>
                                            <Building2 size={26} color="var(--accent)" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: 'clamp(1rem,2vw,1.2rem)', marginBottom: '4px' }}>{c.name}</h3>
                                            <p style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>{c.type}</p>
                                        </div>
                                    </div>
                                    <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '0.92rem', marginBottom: '16px' }}>{c.description}</p>
                                    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', borderTop: '1px solid var(--border-light)', paddingTop: '14px' }}>
                                        <span className="text-muted" style={{ fontSize: '0.85rem' }}>🏗 {c.projectsCompleted} Projects Done</span>
                                        <span className="text-muted" style={{ fontSize: '0.85rem' }}>📅 Est. {c.established}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                                        <span className="accent-text" style={{ fontSize: '0.85rem', fontWeight: '700' }}>View Projects <ArrowRight size={14} style={{ display: 'inline', marginLeft: '4px', verticalAlign: 'middle' }} /></span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Township Projects */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2>Township Projects in Ujjain</h2>
                        <div className="accent-line" style={{ margin: '14px auto' }} />
                        <p className="text-muted">Large-scale planned communities shaping Ujjain\'s future</p>
                    </header>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.82rem,1.8vw,0.95rem)' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                    {['Township', 'Developer', 'Location', 'Total Area', 'Units', 'Status'].map(h => (
                                        <th key={h} style={{ padding: '14px 12px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: "'Outfit', sans-serif" }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {townships.map((t, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.04)'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                        <td style={{ padding: '14px 12px' }}>
                                            <Link to={`/colonisers/${t.slug}`} style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '0.92rem' }}>{t.name}</Link>
                                        </td>
                                        <td style={{ padding: '14px 12px', color: 'var(--text-muted)' }}>{t.developer}</td>
                                        <td style={{ padding: '14px 12px', color: 'var(--text-muted)' }}>{t.location}</td>
                                        <td style={{ padding: '14px 12px', color: 'var(--text-muted)' }}>{t.area}</td>
                                        <td style={{ padding: '14px 12px', color: 'var(--text-muted)' }}>{t.units}</td>
                                        <td style={{ padding: '14px 12px' }}><span style={{ background: t.status === 'Ready to Move' ? 'rgba(34,197,94,0.12)' : 'rgba(251,146,60,0.12)', color: t.status === 'Ready to Move' ? '#22c55e' : '#fb923c', padding: '3px 10px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '700' }}>{t.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* dynamic FAQs */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  Developers & Colonisers in Ujjain</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { q: 'Why is it important to buy only from RERA-registered colonisers in Ujjain?', a: 'MP-RERA registration ensures the developer\'s financial accountability, legal transparency of the land title, strict adherence to promised delivery timelines, and up to 5 years of structural defect liability.' },
                            { q: 'Who are the top tier colonisers operating in Ujjain?', a: 'As of 2026, the elite tier includes names like Tirupati Builders, Sankalp Group, YDA, and RA Construction. These groups possess massive land banks and a proven history of delivering integrated townships.' },
                            { q: 'What is the "developer premium" on plots?', a: 'Tier-1 developers charge a 15% to 25% premium over standalone unorganized plots. This premium reflects the guarantee of wide concrete roads, underground electrification, operational STPs, and superior resale liquidity.' },
                            { q: 'How do I check a coloniser\'s legal background in Ujjain?', a: 'You can verify their track record, litigation history, and project approval status publicly on the MP-RERA portal (mprera.mp.gov.in) using their mandatory RERA registration number.' },
                            { q: 'Are township plots better than normal colony plots?', a: 'Yes. Integrated township plots offer significantly higher security (gated, CCTV), centralized amenities (clubhouse, parks), and generally attract a more premium demographic, leading to faster value appreciation.' },
                            { q: 'Do major Ujjain colonisers help secure bank loans for buyers?', a: 'Absolutely. Established developers pre-approve their projects with major leading banks (SBI, HDFC, ICICI). This allows buyers to secure plot or home loans seamlessly with minimal legal paperwork hurdles.' },
                            { q: 'What is a Construction-Linked Payment (CLP) plan?', a: 'When buying an under-construction property or plot from a top developer, you pay in stages linked to physical milestones (e.g., roads laid, drainage complete) rather than upfront, minimizing your risk.' },
                            { q: 'Where are the biggest township projects located in Ujjain?', a: 'The largest and most premium integrated townships span across the Dewas Road and Indore Road corridors, anticipating the massive infrastructural push of Simhastha 2028 and the Metro alignment.' },
                            { q: 'Can NRIs buy from these top colonisers easily?', a: 'Yes. Top developers are well-versed in digital transactions and FEMA regulations, making the buying and registry process extremely smooth and legally compliant for Non-Resident Indians.' },
                            { q: 'Should I negotiate directly with the developer or use an expert consultant?', a: 'Engaging a top Ujjain property consultant like Rajendra Kumawat costs you nothing extra but provides you with comparative market insights, better pre-launch access, and independent legal verification.' }
                        ].map((faq, idx) => (
                            <details key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '18px 24px' }}>
                                <summary style={{ cursor: 'pointer', listStyle: 'none', fontWeight: '600', fontSize: 'clamp(0.88rem,2vw,1rem)', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', userSelect: 'none' }}>
                                    {faq.q}<span aria-hidden="true" style={{ color: 'var(--accent)', marginLeft: '12px', flexShrink: 0 }}>+</span>
                                </summary>
                                <p className="text-muted" style={{ lineHeight: '1.85', fontSize: '0.92rem', marginTop: '12px' }}>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
{/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading="Market Insights: Top Ujjain Real Estate Developers 2026"
                        content="Ujjain\'s real estate transformation is spearheaded by a select group of top-tier colonisers and developers. These RERA-compliant builders focus on master-planned townships and premium plotting layouts, ensuring legal safety and high-end infrastructure."
                        keyFacts={[
                            "Market Structure: Dominated by 5-7 major RERA-registered entities",
                            "Key Deliverables: Integrated Townships, Premium plotting, Gated safety",
                            "Trust Indicator: Registration with MP-RERA is strictly recommended",
                            "Hot Corridors: High developer concentration on Dewas & Indore roads"
                        ]}
                    />
                </div>
            </section>
        </>
    );
}




