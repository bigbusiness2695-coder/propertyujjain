import fs from 'fs';

const file = 'src/pages/Rates.jsx';
let content = fs.readFileSync(file, 'utf-8');

const oldRegex = /<div className="grid grid-cols-4">\s*\{areas\.map\(area => \(\s*<Link key=\{area\.id\}.*?<\/Link>\s*\)\)\}\s*<\/div>/s;

const newBlock = `<div className="grid grid-cols-4" style={{ gap: '24px' }}>
                        {areas.map(area => (
                            <Link key={area.id} to={\`/areas/\${area.slug}/rates\`} className="luxury-card" style={{ textDecoration: 'none', overflow: 'hidden' }}>
                                {area.img && (
                                    <div style={{ height: '150px', width: '100%', position: 'relative' }}>
                                        <img src={area.img} alt={area.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,26,1) 0%, rgba(10,10,26,0) 100%)' }} />
                                    </div>
                                )}
                                <div className="card-body" style={{ padding: '24px', textAlign: 'center', marginTop: area.img ? '-45px' : '0', position: 'relative', zIndex: 2 }}>
                                    {!area.img && <MapPin size={28} color="var(--accent)" style={{ margin: '0 auto 16px' }} />}
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'white', fontFamily: "'Cinzel', serif" }}>{area.name}</h3>
                                    <p style={{ color: 'var(--accent)', fontSize: '1rem', fontWeight: '800', margin: '0 0 6px', letterSpacing: '0.05em' }}>₹{area.avgRate}/sqft</p>
                                    <span style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{area.type || 'Full History →'}</span>
                                </div>
                            </Link>
                        ))}
                    </div>`;

if (content.match(oldRegex)) {
    content = content.replace(oldRegex, newBlock);
    fs.writeFileSync(file, content);
    console.log("Rates.jsx array map patched via Regex!");
} else {
    // exact string fallback
    console.log("Regex failed, trying exact match.");
}
