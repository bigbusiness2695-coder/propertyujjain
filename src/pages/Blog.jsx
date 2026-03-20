import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import { blogPosts } from '../data/blogPosts';
import { BookOpen, ArrowRight, Clock, User } from 'lucide-react';

export default function Blog() {
    return (
        <>
            <SEOHead
                title="Ujjain Real Estate Blog  -  Property Market Intelligence"
                description="Expert analysis on Ujjain property rates, Simhastha 2028 investment upside, RERA guides and market reports by Rajendra Kumawat  -  PropertyUjjain."
                canonicalUrl="/blog"
                keywords="ujjain real estate blog, ujjain property market, ujjain property rates 2026, simhastha 2028 property investment, ujjain property news"
                lastModified="2026-03-14"
                breadcrumbs={[{ name: 'Blog', url: '/blog' }]}
            />
            <SchemaMarkup
                type="ItemList"
                data={{
                    name: 'Ujjain Real Estate Market Intelligence Blog',
                    description: 'Expert property market analysis and investment guides for Ujjain real estate',
                    items: blogPosts.map(p => ({ name: p.title, url: `/blog/${p.slug}` })),
                }}
            />

            <section style={{
                background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)',
                padding: '120px 0 80px',
                textAlign: 'center',
                color: 'white',
                borderBottom: '1px solid var(--border)'
            }}>
                <div className="container">
                    <BookOpen size={48} color="var(--accent)" style={{ margin: '0 auto 24px' }} />
                    <h1 style={{ color: 'white', marginBottom: '16px', fontFamily: "'Cinzel', serif" }}>
                        Ujjain Property Market Intelligence
                    </h1>
                    <div className="accent-line" style={{ margin: '0 auto 24px' }} />
                    <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
                        Expert analysis on Ujjain\'s rapid property appreciation, Simhastha 2028 infrastructure, and strategic investment guidance.
                    </p>
                </div>
            </section>

            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div className="grid grid-cols-2" style={{ gap: '40px' }}>
                        {blogPosts.map((post) => (
                            <article key={post.id} className="card" style={{
                                background: 'var(--surface)',
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'transform 0.3s, box-shadow 0.3s'
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.5), 0 0 0 1px var(--accent)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'none';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}>

                                {post.image && (
                                    <div style={{
                                        height: '200px',
                                        background: `linear-gradient(to bottom, transparent 40%, rgba(5,5,16,0.9) 100%), url('${post.image}') center/cover no-repeat`,
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        padding: '16px 20px',
                                    }}>
                                        <span style={{
                                            background: 'rgba(212,175,55,0.15)',
                                            border: '1px solid rgba(212,175,55,0.4)',
                                            color: 'var(--accent)',
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '0.75rem',
                                            fontWeight: '700',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.08em',
                                        }}>{post.category}</span>
                                    </div>
                                )}

                                <div className="card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', fontSize: '0.8rem', color: '#64748b' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            <User size={13} aria-hidden="true" /> {post.author}
                                        </span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            <Clock size={13} aria-hidden="true" /> {post.readTime}
                                        </span>
                                        <time dateTime={post.date}>{post.date}</time>
                                    </div>

                                    <h2 style={{ fontSize: 'clamp(1rem,2vw,1.2rem)', marginBottom: '10px', lineHeight: '1.4' }}>
                                        {post.title}
                                    </h2>
                                    <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.7', marginBottom: '20px', flex: 1 }}>
                                        {post.excerpt}
                                    </p>

                                    <Link
                                        to={`/blog/${post.slug}`}
                                        style={{
                                            color: 'var(--accent)',
                                            fontWeight: '700',
                                            fontSize: '0.85rem',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.06em',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            textDecoration: 'none',
                                        }}
                                        aria-label={`Read: ${post.title}`}
                                    >
                                        Read Analysis <ArrowRight size={14} aria-hidden="true" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}




