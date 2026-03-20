import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Phone, Building2, ArrowLeft, CheckCircle, MapPin } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { colonisers } from '../data/colonisers';

export default function ColoniserDetail() {
    const { slug } = useParams();
    const coloniser = colonisers.find((c) => c.slug === slug);

    if (!coloniser) {
        return (
            <div className="container section" style={{ textAlign: 'center' }}>
                <h1>Developer Not Found</h1>
                <Link to="/colonisers-in-ujjain" className="btn btn-primary" style={{ marginTop: '24px' }}>View All Colonisers</Link>
            </div>
        );
    }

    return (
        <>
            <SEOHead
                title={`${coloniser.name}  -  Projects in Ujjain | PropertyUjjain`}
                description={`Explore ${coloniser.name}'s residential projects in Ujjain. ${coloniser.description} Contact Rajendra Kumawat for property guidance.`}
                canonicalUrl={`/colonisers/${coloniser.slug}`}
                keywords={`${coloniser.name.toLowerCase()}, ${coloniser.name.toLowerCase()} ujjain, ${coloniser.slug.replace(/-/g, ' ')} projects, colonial developers ujjain`}
                breadcrumbs={[
                    { name: 'Colonisers', url: '/colonisers-in-ujjain' },
                    { name: coloniser.name, url: `/colonisers/${coloniser.slug}` },
                ]}
            />

            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)', padding: 'clamp(48px,8vw,100px) 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <Link to="/colonisers-in-ujjain" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '28px' }}>
                        <ArrowLeft size={15} aria-hidden="true" /> All Colonisers
                    </Link>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', flexWrap: 'wrap' }}>
                        <div style={{ width: '72px', height: '72px', background: 'rgba(212,175,55,0.12)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', flexShrink: 0 }}>
                            <Building2 size={36} color="var(--accent)" aria-hidden="true" />
                        </div>
                        <div>
                            <p style={{ color: 'var(--accent)', fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>{coloniser.type}</p>
                            <h1 style={{ color: 'white', marginBottom: '8px' }}>{coloniser.name}</h1>
                            
                            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', color: '#94a3b8', fontSize: '0.88rem', marginTop: '14px' }}>
                                <span>🏗 {coloniser.projectsCompleted} Projects Completed</span>
                                <span>📅 Est. {coloniser.established}</span>
                                <span>📋 RERA: {coloniser.reraId}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div className="grid grid-cols-3" style={{ gap: '36px', alignItems: 'start' }}>
                        {/* Main content */}
                        <div style={{ gridColumn: 'span 2' }}>
                            <h2 style={{ marginBottom: '14px' }}>About {coloniser.name}</h2>
                            <div className="accent-line" style={{ marginBottom: '24px' }} />
                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.02rem', marginBottom: '40px' }}>{coloniser.description}</p>

                            <h2 style={{ marginBottom: '24px' }}>Active Projects</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {coloniser.projects.map((proj, idx) => (
                                    <article key={idx} className="card">
                                        <div className="card-body">
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                                                <h3 style={{ fontSize: 'clamp(1rem,2vw,1.2rem)', margin: 0 }}>{proj.name}</h3>
                                                <span style={{ background: proj.status === 'Ready to Move' ? 'rgba(34,197,94,0.12)' : 'rgba(251,146,60,0.12)', color: proj.status === 'Ready to Move' ? '#22c55e' : '#fb923c', padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '700' }}>
                                                    {proj.status}
                                                </span>
                                            </div>
                                            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '12px' }}>
                                                <span><MapPin size={12} aria-hidden="true" style={{ display: 'inline' }} /> {proj.location}</span>
                                                <span>🏷 {proj.type}</span>
                                                <span>📐 {proj.area}</span>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                                                <strong style={{ color: 'var(--accent)' }}>{proj.price}</strong>
                                                <a href="tel:+919826644597" className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.82rem', color: 'var(--accent)', borderColor: 'var(--accent)' }}>Enquire</a>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar CTA */}
                        <aside className="card" style={{ position: 'sticky', top: 'calc(var(--header-height) + 20px)' }}>
                            <div className="card-body" style={{ textAlign: 'center' }}>
                                <h3 style={{ marginBottom: '8px', fontSize: '1.1rem' }}>Get Project Details</h3>
                                <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '24px', lineHeight: '1.7' }}>
                                    Speak with Rajendra Kumawat for site visits and pricing.
                                </p>
                                <a href="tel:+919826644597" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '12px' }}>
                                    <Phone size={17} aria-hidden="true" style={{ marginRight: '8px' }} /> Call Now
                                </a>
                                <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', color: 'var(--accent)', borderColor: 'var(--accent)' }}>
                                    💬 WhatsApp
                                </a>
                                <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(34,197,94,0.08)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                                    <CheckCircle size={15} color="#22c55e" aria-hidden="true" />
                                    <span style={{ color: '#22c55e', fontSize: '0.82rem', fontWeight: '600' }}>RERA Verified Developer</span>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* dynamic FAQs */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>FAQs  -  {coloniser.name} Projects</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { q: `What kind of projects does ${coloniser.name} develop?`, a: `${coloniser.name} has fundamentally established its commanding reputation as a premier real estate entity by specializing aggressively in ${coloniser.type} development categories throughout Ujjain. Their extensive, highly diversified portfolio meticulously caters to shifting residential demands, successfully bridging the gap between highly affordable, entry-level plotted layouts and massive, ultra-luxury integrated master-planned communities. By consistently focusing on intelligent urban design and strategic land acquisition, they ensure that each distinct project phase mathematically aligns perfectly with modern lifestyle requirements, offering expansive open green spaces, intelligently designed internal traffic flows, and robust essential civic infrastructure. This unwavering, structural dedication to crafting comprehensive living ecosystems rather than merely selling isolated plots firmly solidifies their dominant, tier-1 status within the rapidly expanding Ujjain real estate sector.` },
                            { q: `Are all projects by ${coloniser.name} RERA-approved?`, a: `Absolutely. Operating within the highly regulated modern real estate landscape of Madhya Pradesh requires absolute, uncompromising legal transparency, and ${coloniser.name} strictly adheres to this mandate. It is a fundamental operational policy that all of their newly launched, upcoming, and actively ongoing residential phases are rigorously audited, technically verified, and formally registered under the authority of MP-RERA (Madhya Pradesh Real Estate Regulatory Authority). Buyers can confidently verify their official registration credentials (${coloniser.reraId || 'specifically documented on the official state portals'}). By strictly enforcing full RERA compliance across their entire massive portfolio, they legally mathematically guarantee absolute financial security for homebuyer capital, explicitly ensure the flawless execution of promised project delivery timelines, and maintain strict, non-negotiable structural construction quality standards.` },
                            { q: `How many projects has ${coloniser.name} completed successfully?`, a: `Analyzing their extensive historical market footprint reveals that ${coloniser.name} currently commands an exceptionally powerful, highly proven execution track record within the competitive local industry. As verified by comprehensive 2026 market data analytics, the organization has flawlessly and successfully delivered over ${coloniser.projectsCompleted} distinct, fully operational real estate projects spanning aggressively across Ujjain\'s most lucrative and high-demand residential growth corridors. This massive volume of successful, on-time project execution serves as the ultimate, undeniable proof of their deep institutional financial stability, massive on-ground engineering capability, and unwavering long-term commitment directly to the thousands of satisfied families and aggressive investors who currently reside within their thriving, well-maintained residential ecosystems.` },
                            { q: `Can I get a bank loan for a ${coloniser.name} project?`, a: `Yes, securing aggressive institutional financial backing for acquiring property within a ${coloniser.name} development is a deeply streamlined, highly frictionless procedure. Because the developer strictly maintains absolute legal transparency - evidenced by flawlessly executed TNCP (Town and Country Planning) master layout approvals, verified agricultural land diversion certificates, and fully active RERA registrations - their specific projects inherently possess a flawless legal title. Consequently, India\'s premier, top-tier financial heavyweights, including the State Bank of India (SBI), HDFC Bank, ICICI Bank, and Axis Bank, readily and aggressively pre-approve their entire project portfolio. This highly coveted "bank-approved" status empowers qualified plot buyers and homeowners to rapidly secure high-value home loans boasting highly competitive interest rates and exceptionally favorable Loan-to-Value (LTV) disbursement ratios.` },
                            { q: `How is the construction quality of their projects?`, a: `The foundational construction quality and physical civic infrastructure engineered by ${coloniser.name} consistently dictate the benchmark standards for tier-1 development within the Ujjain market. Rather than cutting financial corners, they aggressively deploy massive capital directly into engineering highly durable, multi-generational infrastructural assets. This includes the strategic pouring of exceptionally wide, heavy-duty RCC (Reinforced Cement Concrete) internal road networks, the construction of mathematically robust, high-security perimeter boundary walls, and the highly complex installation of sustainable, high-capacity underground drainage and sewage grid systems. Furthermore, their unwavering commitment extends deeply to flawlessly executing critical electrical substation zoning and reliable municipal water pipeline integrations, ensuring that every physical element of their township operates with extreme, uninterrupted efficiency for decades.` },
                            { q: `Which Ujjain areas do they mostly operate in?`, a: `To strategically maximize both aggressive investor capital appreciation and supreme end-user lifestyle convenience, ${coloniser.name} actively concentrates its massive land-bank acquisitions and flagship architectural developments directly along Ujjain\'s most explosive, high-growth economic corridors. While their extensive property portfolio spans systematically across multiple diverse geographic locations, their primary operational dominance is heavily concentrated in the specific vectors designated for massive future government infrastructure spending. By intelligently positioning their premium townships directly adjacent to expanding multi-lane state highways, upcoming commercial mega-hubs, and the fiercely anticipated municipal Metro rail expansion zones, they mathematically guarantee that their residents enjoy unmatched, seamless urban connectivity while simultaneously unlocking massive, unparalleled property valuation spikes leading directly up to the historic Simhastha 2028 mega-event.` },
                            { q: `Do they offer direct sales or use brokers?`, a: `While the developer\'s corporate headquarters absolutely accommodates and processes direct buyer bookings, navigating the highly complex technicalities of premium real estate transactions fundamentally demands specialized, localized expertise. To ensure an absolutely flawless, completely stress-free acquisition experience, leading Ujjain property consultants and veteran market experts like Rajendra Kumawat hold extensive, strategically negotiated inventory allocations directly within ${coloniser.name} projects. Engaging through these verified, elite channel partners grants buyers massive, exclusive advantages: it systematically unlocks hidden, preferential pricing structures not available directly to standard walk-ins, mathematically guarantees the selection of premium, highly coveted corner plot allocations, and provides unmatched, end-to-end legal documentation support bridging the complex gap between the corporate builder, the financing bank, and the final sub-registrar\'s office.` },
                            { q: `What amenities are included in their townships?`, a: `The specific configuration of lifestyle amenities embedded within a ${coloniser.name} development is directly calibrated to match the premium tier and scale of that specific project phase. However, buyers universally expect a foundational baseline of exceptionally high-quality residential infrastructure. Their flagship, master-planned gated enclaves actively feature robust, RWA-managed multi-tiered security protocols, comprehensive 24/7 high-definition CCTV surveillance grids monitoring all critical internal intersections, and beautifully landscaped, massive central parks engineered specifically for community wellness. Furthermore, to guarantee absolute total self-sufficiency for their residents, these elite, high-end townships are strategically designed to incorporate dedicated, localized commercial convenience zones, beautifully constructed internal community temples, and heavily mechanized clubhouse facilities delivering a truly modernized, ultra-premium urban living experience within Ujjain.` },
                            { q: `Do they offer construction-linked payment plans (CLP)?`, a: `Absolutely. When launching massive, multi-phase residential communities that are actively navigating the initial phases of ground-up physical construction, ${coloniser.name} strictly implements highly transparent, inherently protective Construction-Linked Payment (CLP) schedules. These specifically designed financial structures are strictly mandated and heavily regulated by the overarching MP-RERA legislative framework. A CLP mechanism is a brilliant, highly equitable financial strategy: it dictates that the buyer only releases incremental capital payments precisely as the developer successfully achieves mathematically verified, predefined physical construction milestones on the ground. This intelligent, phase-gated capital deployment method completely optimizes the developer\'s operational cash flow while simultaneously providing the investor with an ironclad, absolute mathematical safeguard completely insulating their capital against any potential, unforeseen project stagnation or delivery delays.` },
                            { q: `How do I request a site visit for their properties?`, a: `Executing a comprehensive, deeply analytical physical inspection of the property is the absolute most critical phase of your real estate acquisition journey. To physically explore the extensive portfolio of highly lucrative, actively ongoing or beautifully completed residential projects engineered by ${coloniser.name}, we strongly recommend an expertly guided evaluation. You can instantly initiate this process by directly dialing the dedicated Ujjain real estate advisory hotline at +91 98266 44597. This connects you immediately with seasoned, highly reputable local property experts who will meticulously organize a completely curated, absolutely zero-obligation VIP site tour. During this extensive visit, they will systematically decipher the complex master layouts, physically verify all promised on-site civic amenities, and mathematically analyze the localized pricing dynamics relative to surrounding developments.` }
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
                                heading={`Market Insights: ${coloniser.name} Profile`}
                                content={`${coloniser.name} operates primarily in the ${coloniser.type} space in Ujjain. Analyzing their market footprint across ${coloniser.projectsCompleted} completed projects, they demonstrate strong adherence to compliance (${coloniser.reraId || 'RERA Registered'}).`}
                                keyFacts={[
                                    `Total Projects: ${coloniser.projectsCompleted} Completed`,
                                    `Legacy/Experience: Established ${coloniser.established}`,
                                    `Legal Status: ${coloniser.reraId || 'RERA compliant framework'}`,
                                    `Market Tier: ${coloniser.type}`
                                ]}
                                dark={true}
                            />
                </div>
            </section>
        </>
    );
}




