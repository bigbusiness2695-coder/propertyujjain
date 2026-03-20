import fs from 'fs';

const file = 'src/pages/Home.jsx';
let content = fs.readFileSync(file, 'utf-8');

const oldBlock = `            {/* ── S5: PRICE SNAPSHOT ───────────────────────────────── */}
            <section className="section" style={{ background: 'linear-gradient(135deg,#0e0e22,#1c1c38)' }} aria-labelledby="price-h" >
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2 id="price-h" style={{ color: 'white' }}>Ujjain Property Price Snapshot — 2026</h2>
                        <div className="accent-line" style={{ margin: '14px auto 20px' }} />
                        <p className="text-muted">Current market benchmarks across all ujjain property types</p>
                    </header>

                    <div className="grid grid-cols-3" style={{ gap: '20px', marginBottom: '32px' }}>
                        {[
                            { label: 'City Average Drop', value: '₹6,886', sub: '/ sqft', color: 'var(--accent)' },
                            { label: 'Entry Level', value: '₹2,954', sub: '/ sqft (Outer)', color: '#4ade80' },
                            { label: 'Premium Peak', value: '₹23,148', sub: '/ sqft (Prime)', color: '#fbbf24' },
                        ].map((p, idx) => (
                            <div key={idx} style={{
                                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                                padding: '24px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                            }}>
                                <div>
                                    <p className="text-muted" style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>{p.label}</p>
                                    <p style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', fontWeight: '800', color: p.color, margin: 0 }}>{p.value}</p>
                                </div>
                                <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: '500' }}>{p.sub}</span>
                            </div>
                        ))}
                    </div>

                    {/* Compact Horizontal Rates Slider */}
                    <div style={{
                        display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '24px', marginBottom: '12px',
                        scrollbarWidth: 'thin', scrollbarColor: 'rgba(212,175,55,0.3) transparent',
                        WebkitOverflowScrolling: 'touch', snapType: 'x mandatory'
                    }}>
                        {rates.map((r, idx) => (
                            <Link key={idx} to={\`/areas/\${r.slug}/rates\`} style={{
                                flex: '0 0 auto', width: '240px', background: 'rgba(10,10,24,0.6)',
                                border: '1px solid rgba(212,175,55,0.15)', borderRadius: '16px',
                                padding: '20px', textDecoration: 'none', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                scrollSnapAlign: 'start'
                            }} className="hover:border-accent hover:transform hover:-translate-y-1">
                                <h3 style={{ fontSize: '1.05rem', color: 'white', marginBottom: '8px' }}>{r.area}</h3>
                                <p style={{ color: 'var(--accent)', fontWeight: '700', fontSize: '1.15rem', marginBottom: '12px', letterSpacing: '0.05em' }}>{r.priceRange}</p>
                                <span style={{ display: 'inline-block', background: 'rgba(34,197,94,0.15)', color: '#4ade80', padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700' }}>
                                    ▲ {r.trend}
                                </span>
                            </Link>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <Link to="/ujjain-property-rates" className="btn btn-primary">
                            Request Latest Rates <ArrowRight size={15} style={{ marginLeft: '8px' }} />
                        </Link>
                    </div>
                </div>
            </section>`;

const newBlock = `            {/* ── S5: ELITE PRICE SNAPSHOT ───────────────────────────── */}
            <section className="section" style={{ background: 'radial-gradient(circle at 50% 0%, #15152a 0%, #080812 100%)', borderTop: '1px solid rgba(212,175,55,0.1)', borderBottom: '1px solid rgba(212,175,55,0.1)' }} aria-labelledby="price-h" >
                <div className="container">
                    <header style={{ textAlign: 'center', marginBottom: '56px' }}>
                        <h2 id="price-h" style={{ color: 'white', fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 3.5vw, 2.5rem)', letterSpacing: '0.05em' }}>
                            Ujjain Property Price Snapshot
                        </h2>
                        <div className="accent-line" style={{ margin: '18px auto 24px' }} />
                        <p style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.85rem', fontWeight: '600' }}>
                            Current market benchmarks — 2026
                        </p>
                    </header>

                    {/* Top 3 Benchmark Cards */}
                    <div className="grid grid-cols-3" style={{ gap: '24px', marginBottom: '48px' }}>
                        {[
                            { label: 'City Average Drop', value: '₹6,886', sub: '/ sqft' },
                            { label: 'Entry Level', value: '₹2,954', sub: '/ sqft (Outer)' },
                            { label: 'Premium Peak', value: '₹23,148', sub: '/ sqft (Prime)' },
                        ].map((p, idx) => (
                            <div key={idx} style={{
                                background: 'linear-gradient(145deg, rgba(20,20,35,0.8), rgba(5,5,15,0.95))',
                                border: '1px solid rgba(212,175,55,0.25)',
                                padding: '32px 24px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)'
                            }}>
                                <div>
                                    <p style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>{p.label}</p>
                                    <p style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: '800', color: 'white', margin: 0, fontFamily: "'Outfit', sans-serif" }}>{p.value}</p>
                                </div>
                                <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {p.sub}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Luxury Horizontal Rates Slider */}
                    <div style={{
                        display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '32px', marginBottom: '20px',
                        scrollbarWidth: 'thin', scrollbarColor: 'rgba(212,175,55,0.3) transparent',
                        WebkitOverflowScrolling: 'touch', snapType: 'x mandatory'
                    }}>
                        {rates.map((r, idx) => (
                            <Link key={idx} to={\`/areas/\${r.slug}/rates\`} className="luxury-card" style={{
                                flex: '0 0 auto', width: '260px', padding: '24px', textDecoration: 'none', scrollSnapAlign: 'start',
                                borderTop: '2px solid rgba(212,175,55,0.5)'
                            }}>
                                <h3 style={{ fontSize: '1.1rem', color: 'white', marginBottom: '12px', fontFamily: "'Cinzel', serif" }}>{r.area}</h3>
                                <p style={{ color: 'var(--accent)', fontWeight: '800', fontSize: '1.25rem', marginBottom: '16px', letterSpacing: '0.05em' }}>{r.priceRange}</p>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(212,175,55,0.1)', color: 'var(--accent)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    <TrendingUp size={14} /> {r.trend}
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center' }}>
                         <Link to="/ujjain-property-rates" className="btn" style={{
                             padding: '16px 36px',
                             background: 'linear-gradient(135deg, #cf9c3f, #a07628)', color: '#000',
                             fontWeight: '800', borderRadius: '12px', boxShadow: '0 8px 25px rgba(212,175,55,0.25)',
                             border: 'none', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'inline-flex', alignItems: 'center'
                         }}>
                             Request Latest Rates <ArrowRight size={16} style={{ marginLeft: '10px' }} />
                         </Link>
                    </div>
                </div>
            </section>`;

if (content.includes(oldBlock)) {
    fs.writeFileSync(file, content.replace(oldBlock, newBlock));
    console.log("Successfully replaced S5 in Home.jsx via plain string match.");
} else {
    console.error("COULD NOT FIND EXACT STRING. Will try to regex replace between tags.");
    const regex = /\{\/\*\s*──\s*S5: PRICE SNAPSHOT.*?\n(.*?)\n\s*\{\/\*\s*──\s*S6: FEATURED PROJECTS/s;
    if (regex.test(content)) {
        content = content.replace(regex, newBlock + "\n\n            {/* ── S6: FEATURED PROJECTS");
        fs.writeFileSync(file, content);
        console.log("Replaced via regex.");
    } else {
        console.error("REGEX FAILED TOO.");
    }
}
