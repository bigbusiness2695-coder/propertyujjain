import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, Clock, User, Share2, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function BlogPost() {
    const { slug } = useParams();
    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    // JSON-LD Article Schema for Google Rich Snippets
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "image": [
            `https://propertyujjain.com${post.image}`
        ],
        "datePublished": new Date(post.date).toISOString(),
        "dateModified": new Date(post.date).toISOString(),
        "author": [{
            "@type": "Person",
            "name": post.author,
            "url": "https://propertyujjain.com/about"
        }],
        "publisher": {
            "@type": "Organization",
            "name": "PropertyUjjain.com",
            "logo": {
                "@type": "ImageObject",
                "url": "https://propertyujjain.com/logo.png"
            }
        },
        "description": post.excerpt
    };

    return (
        <>
            <SEOHead
                title={`${post.title} | PropertyUjjain`}
                description={post.excerpt}
                canonicalUrl={`/blog/${post.slug}`}
                ogType="article"
                ogImage={post.image || '/luxury_property_hero.webp'}
                keywords={`ujjain real estate, ${post.category.toLowerCase()}, ujjain property investment, simhastha 2028 property`}
                publishedTime={new Date(post.date).toISOString()}
                lastModified={new Date(post.date).toISOString()}
                author={post.author}
                breadcrumbs={[
                    { name: 'Blog', url: '/blog' },
                    { name: post.title, url: `/blog/${post.slug}` },
                ]}
            />

            <Helmet>
                <script type="application/ld+json">
                    {JSON.stringify(articleSchema)}
                </script>
            </Helmet>

            <article style={{ background: 'var(--background)', paddingBottom: '80px' }}>

                {/* Elite Hero Header */}
                <header style={{
                    position: 'relative',
                    padding: '160px 0 80px',
                    textAlign: 'center',
                    color: 'white',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundImage: `url(${post.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        zIndex: 0,
                        filter: 'brightness(0.3)'
                    }} />

                    <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
                        <Link to="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', textDecoration: 'none', marginBottom: '24px', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.9rem' }}>
                            <ArrowLeft size={16} /> Back to Hub
                        </Link>

                        <div style={{ display: 'inline-block', background: 'var(--accent)', color: '#0f172a', padding: '6px 16px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: '700', marginBottom: '24px' }}>
                            {post.category}
                        </div>

                        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontFamily: "'Cinzel', serif", lineHeight: '1.2', marginBottom: '24px', textShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                            {post.title}
                        </h1>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '24px', color: '#cbd5e1', fontSize: '0.95rem', flexWrap: 'wrap' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><User size={16} color="var(--accent)" /> {post.author}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={16} color="var(--accent)" /> {post.readTime}</span>
                            <span>{post.date}</span>
                        </div>
                    </div>
                </header>

                {/* Article Body */}
                <div className="container" style={{ maxWidth: '800px', marginTop: '-40px', position: 'relative', zIndex: 2 }}>

                    <div className="card" style={{ padding: '40px', background: 'var(--surface)', borderTop: '4px solid var(--accent)' }}>
                        <div
                            style={{
                                lineHeight: '1.8',
                                color: 'var(--text-main)',
                                fontSize: '1.1rem',
                                // Advanced CSS scoping for raw HTML injection
                                '--h2-color': 'white',
                                '--h3-color': 'var(--accent)',
                                '--ul-color': 'var(--text-muted)'
                            }}
                            dangerouslySetInnerHTML={{ __html: post.content }}
                            className="blog-content-renderer"
                        />

                        {/* Social Share / Action */}
                        <div style={{ marginTop: '60px', paddingTop: '32px', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ color: '#94a3b8', fontWeight: '600' }}>Share Article:</span>
                                {/* Demo Share Button - Not functional without Web Share API or strict URL routing */}
                                <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '8px 16px', borderRadius: '8px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                                    <Share2 size={16} /> Link
                                </button>
                            </div>

                            <a href="https://wa.me/919826644597" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '12px 24px' }}>
                                Discuss Investment <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                            </a>
                        </div>
                    </div>

                </div>
            </article>

            {/* Injected CSS for the raw HTML specifically to avoid global pollution */}
            <style>{`
                .blog-content-renderer h2 {
                    color: white;
                    font-family: 'Cinzel', serif;
                    font-size: 2rem;
                    margin-top: 2rem;
                    margin-bottom: 1rem;
                    border-bottom: 1px solid var(--border-light);
                    padding-bottom: 0.5rem;
                }
                .blog-content-renderer h3 {
                    color: var(--accent);
                    font-size: 1.5rem;
                    margin-top: 1.5rem;
                    margin-bottom: 0.75rem;
                }
                .blog-content-renderer h4 {
                    color: white;
                    font-size: 1.2rem;
                    margin-top: 1.25rem;
                    margin-bottom: 0.5rem;
                }
                .blog-content-renderer p {
                    margin-bottom: 1.5rem;
                }
                .blog-content-renderer ul {
                    margin-bottom: 1.5rem;
                    padding-left: 20px;
                    color: var(--ul-color);
                }
                .blog-content-renderer li {
                    margin-bottom: 0.5rem;
                }
                .blog-content-renderer .callout {
                    background: rgba(212, 175, 55, 0.05);
                    border-left: 4px solid var(--accent);
                    padding: 24px;
                    border-radius: 4px 12px 12px 4px;
                    margin: 2rem 0;
                    color: var(--text-main);
                }
                .blog-content-renderer strong {
                    color: white;
                    font-weight: 600;
                }
            `}</style>
        </>
    );
}



