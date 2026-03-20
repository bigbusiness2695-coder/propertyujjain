import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, TrendingUp, Phone } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { rates, rateHistory } from '../data/rates';

export default function AreaRates() {
    const { slug } = useParams();
    const areaRate = rates.find((r) => r.slug === slug);

    if (!areaRate) {
        return (
            <div className="container section" style={{ textAlign: 'center' }}>
                <h1>Area rates not found</h1>
                <Link to="/ujjain-property-rates" className="btn btn-primary" style={{ marginTop: '24px' }}>View All Rates</Link>
            </div>
        );
    }

    const history = rateHistory[slug] || [];
    const toLabel = (s) => s.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    const faqs = [
        { q: `What are the current property rates in ${areaRate.area}, Ujjain?`, a: `As of 2026, property rates in ${areaRate.area} range around ${areaRate.priceRange} per sqft. Rates depend heavily on exact location, road width, and whether the property is residential or commercial.` },
        { q: `Are property prices in ${areaRate.area} increasing?`, a: `Yes, the market trend in ${areaRate.area} is currently ${areaRate.trend.toLowerCase()}. Driven by Ujjain\'s rapid infrastructure development preceding Simhastha 2028, ${areaRate.area} is experiencing strong appreciation.` },
        { q: `Is it a good time to invest in ${areaRate.area}?`, a: `Given the ${areaRate.trend} trend and continuous civic upgrades in Ujjain, investing in ${areaRate.area} now offers excellent capital appreciation potential over a 3-5 year horizon.` },
        { q: `What factors affect land rates in ${areaRate.area}?`, a: `Proximity to main roads, TNCP/UDA layout approval, RERA registration status, corner plot advantage, and distance from major landmarks like Mahakal Lok directly impact rates in ${areaRate.area}.` },
        { q: `How do I find the verified govt guideline value for ${areaRate.area}?`, a: `You can check the official Collector Guideline (Circle Rate) for ${areaRate.area} on the MP IGRV platform (Sampada) or consult our local Ujjain property experts for the latest figures.` },
        { q: `Can I get a home loan for buying land in ${areaRate.area}?`, a: `Yes, plotting projects and houses in ${areaRate.area} that have clear titles, Diversion Certificates, and RERA approval are easily financed by major banks like SBI and HDFC.` },
        { q: `Why are rates in ${areaRate.area} different from other parts of Ujjain?`, a: `${areaRate.area} rates are distinct due to its unique micro-market dynamics, specific infrastructure (like Metro proximity or Highway access), and distinct buyer demand profiles compared to other Ujjain zones.` },
        { q: `What is the historical price appreciation in ${areaRate.area}?`, a: `Over the past 3 years, ${areaRate.area} has consistently shown stable upward price movement. Please refer to our detailed rate history table on this page for exact year-on-year percentage changes.` },
        { q: `Are commercial rates higher than residential rates in ${areaRate.area}?`, a: `Yes, commercial plots and main-road facing shops in ${areaRate.area} command a 30% to 50% premium over standard internal residential rates due to higher rental yield potential.` },
        { q: `Who is the best property dealer for ${areaRate.area}?`, a: `Rajendra Kumawat is a highly trusted real estate consultant specializing in ${areaRate.area}, Ujjain. With deep market knowledge, we ensure clear-title properties at the best competitive rates.` },
    ];

    return (
        <>
            <SEOHead
                title={`Property Rates in ${areaRate.area} Ujjain  -  Current Price per Sqft`}
                description={`Current property rates in ${areaRate.area}, Ujjain. Price: ${areaRate.priceRange}/sqft. Market trend: ${areaRate.trend}. Get expert valuation from Rajendra Kumawat.`}
                canonicalUrl={`/areas/${slug}/rates`}
                keywords={`property rates ${areaRate.area.toLowerCase()} ujjain, ${areaRate.area.toLowerCase()} property price per sqft, ${areaRate.area.toLowerCase()} real estate rates 2026`}
                breadcrumbs={[
                    { name: 'Property Rates', url: '/ujjain-property-rates' },
                    { name: `${areaRate.area} Rates`, url: `/areas/${slug}/rates` },
                ]}
            />
            <SchemaMarkup type="FAQPage" data={{ faqs: faqs.map(f => ({ question: f.q, answer: f.a })) }} />

            <section style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)', padding: 'clamp(48px,8vw,100px) 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>CURRENT MARKET RATES 2026</p>
                    <h1 style={{ color: 'white', marginBottom: '16px' }}>
                        Property Rates in <span style={{ color: 'var(--accent)' }}>{areaRate.area}</span>, Ujjain
                    </h1>
                    <div className="accent-line" style={{ margin: '16px auto 24px' }} />
                    
                    <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto', lineHeight: '1.8', fontSize: 'clamp(0.95rem,2vw,1.1rem)' }}>
                        {areaRate.description}
                    </p>
                </div>
            </section>

            {/* Rate Card */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div className="grid grid-cols-3" style={{ gap: '20px', marginBottom: '52px' }}>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div className="card-body">
                                <p className="text-muted" style={{ marginBottom: '8px', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Price Range</p>
                                <p style={{ color: 'var(--accent)', fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: '800', fontFamily: "'Playfair Display', serif", margin: 0 }}>{areaRate.priceRange}</p>
                                <p className="text-muted" style={{ fontSize: '0.82rem', marginTop: '4px' }}>per sqft</p>
                            </div>
                        </div>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div className="card-body">
                                <p className="text-muted" style={{ marginBottom: '8px', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Market Trend</p>
                                <p style={{ color: areaRate.trendDir === 'up' ? '#22c55e' : '#94a3b8', fontSize: 'clamp(1.2rem,2.5vw,1.6rem)', fontWeight: '800', margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    {areaRate.trendDir === 'up' ? <TrendingUp size={28} /> : <ArrowRight size={28} />} {areaRate.trend}
                                </p>
                            </div>
                        </div>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div className="card-body">
                                <p className="text-muted" style={{ marginBottom: '8px', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Property Type</p>
                                <p style={{ color: 'var(--text-main)', fontSize: 'clamp(0.95rem,2vw,1.2rem)', fontWeight: '700', margin: 0 }}>{rates.find(r => r.slug === slug)?.area || toLabel(slug)}</p>
                            </div>
                        </div>
                    </div>

                    {/* Rate History Table */}
                    {history.length > 0 && (
                        <>
                            <h2 style={{ marginBottom: '14px' }}>Rate History  -  {areaRate.area}</h2>
                            <div className="accent-line" style={{ marginBottom: '28px' }} />
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.85rem,1.8vw,1rem)' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                            {['Period', 'Avg Rate (₹/sqft)', 'Change'].map((h) => (
                                                <th key={h} style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: '600', fontFamily: "'Outfit', sans-serif", textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.08em' }}>{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {history.map((row, idx) => {
                                            const prev = idx > 0 ? history[idx - 1].rate : null;
                                            const change = prev ? (((row.rate - prev) / prev) * 100).toFixed(1) : null;
                                            return (
                                                <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.2s' }}
                                                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,175,55,0.05)'}
                                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                                    <td style={{ padding: '14px 16px', color: 'var(--text-main)' }}>{row.period}</td>
                                                    <td style={{ padding: '14px 16px', color: 'var(--accent)', fontWeight: '700' }}>₹{row.rate.toLocaleString()}</td>
                                                    <td style={{ padding: '14px 16px', color: change && parseFloat(change) > 0 ? '#22c55e' : '#94a3b8' }}>
                                                        {change ? `${change > 0 ? '+' : ''}${change}%` : ' - '}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}

                    {/* CTA */}
                    <div style={{ marginTop: '48px', textAlign: 'center' }}>
                        <a href="tel:+919826644597" className="btn btn-primary" style={{ marginRight: '14px' }}>
                            <Phone size={17} aria-hidden="true" style={{ marginRight: '8px' }} /> Get Free Valuation
                        </a>
                        <Link to="/ujjain-property-rates" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                            All Area Rates <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                        </Link>
                    </div>
                </div>
            </section>
{/* ── MARKET INSIGHTS SECTION ── */}
            <section className="section" aria-labelledby="market-insights-heading">
                <div className="container" style={{ padding: '0 16px' }}>
                    <AIFeaturedSnippet
                        heading={`Market Insights: Property Rates in ${areaRate.area} (2026)`}
                        content={`The current market property rate in ${areaRate.area}, Ujjain is approximately ${areaRate.priceRange} per sqft. The zone is witnessing a ${areaRate.trend.toLowerCase()} trend driven by strong investor interest and infrastructure upgrades.`}
                        keyFacts={[
                            `Current Rate: ${areaRate.priceRange} / sqft`,
                            `Market Trend: ${areaRate.trend}`,
                            `Appreciation Outlook: Highly positive due to upcoming Simhastha 2028`,
                            `Legal Advice: Always verify the Collector Guideline value before registration`
                        ]}
                    />
                </div>
            </section>
        </>
    );
}




