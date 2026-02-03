import React from 'react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, MapPin, TrendingUp, Phone, ArrowRight, Shield, Award, Users, CheckCircle, Star } from 'lucide-react';
import { areas } from '../data/areas';

export default function Home() {
    const stats = [
        { number: '500+', label: 'Properties Sold' },
        { number: '1000+', label: 'Happy Clients' },
        { number: '15+', label: 'Years Experience' },
        { number: '30+', label: 'Localities Covered' }
    ];

    const whyChooseUs = [
        {
            icon: Shield,
            title: 'Verified Listings',
            desc: 'Every property is personally verified by our local experts'
        },
        {
            icon: Award,
            title: 'Transparent Pricing',
            desc: 'Honest market rates with no hidden charges'
        },
        {
            icon: Users,
            title: 'Local Expertise',
            desc: 'Deep knowledge of Ujjain\'s property market and localities'
        },
        {
            icon: CheckCircle,
            title: 'End-to-End Support',
            desc: 'From property search to registry, we guide you through everything'
        }
    ];

    const testimonials = [
        {
            name: 'Rajesh Sharma',
            location: 'Bought in Nanakheda',
            text: 'PropertyUjjain helped me find my dream home. Their local knowledge and honest guidance made the entire process smooth.',
            rating: 5
        },
        {
            name: 'Priya Patel',
            location: 'Sold in Freeganj',
            text: 'I sold my property within 2 weeks at the best market price. Highly professional and trustworthy service.',
            rating: 5
        },
        {
            name: 'Amit Verma',
            location: 'Invested in Dewas Road',
            text: 'Best real estate consultants in Ujjain. They provided accurate market insights and helped me make a smart investment.',
            rating: 5
        }
    ];

    const faqs = [
        {
            q: 'What areas do you cover in Ujjain?',
            a: 'We cover all major areas including Nanakheda, Freeganj, Dewas Road, Sanwer Road, Indore Road, and 30+ colonies across Ujjain.'
        },
        {
            q: 'Are your property listings verified?',
            a: 'Yes, every property is personally verified by our team. We ensure accurate details, clear ownership, and fair pricing.'
        },
        {
            q: 'Do you charge brokerage fees?',
            a: 'We follow transparent pricing. Our brokerage is competitive and clearly communicated upfront with no hidden charges.'
        },
        {
            q: 'Can you help with property registration?',
            a: 'Absolutely! We provide end-to-end support including documentation, registry process, and legal verification.'
        }
    ];

    return (
        <>
            <SEOHead
                title="Buy & Sell Property in Ujjain | PropertyUjjain - Verified Listings"
                description="Find verified houses, plots, and land for sale in Ujjain. Expert local guidance, transparent pricing, and 500+ properties sold. Trusted real estate services in Nanakheda, Freeganj, Dewas Road & more."
                canonicalUrl="/"
                keywords="property in ujjain, house for sale ujjain, plot for sale ujjain, real estate ujjain, property dealer ujjain, nanakheda property, freeganj property, dewas road property"
            />

            {/* Schema Markup for SEO */}
            <SchemaMarkup type="LocalBusiness" />
            <SchemaMarkup
                type="FAQPage"
                data={{
                    faqs: faqs.map(faq => ({
                        question: faq.q,
                        answer: faq.a
                    }))
                }}
            />

            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.92) 0%, rgba(45, 45, 68, 0.88) 100%), url("/luxury_property_hero.webp") center/cover',
                minHeight: '650px',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                borderBottom: '3px solid var(--accent)'
            }}>
                <div className="container">
                    <div style={{ maxWidth: '750px', color: 'white' }} className="fade-in-up">
                        <div style={{
                            display: 'inline-block',
                            background: 'rgba(201, 169, 97, 0.15)',
                            border: '1px solid rgba(201, 169, 97, 0.3)',
                            padding: '10px 24px',
                            borderRadius: '30px',
                            marginBottom: '28px',
                            fontSize: '0.95rem',
                            fontWeight: '500',
                            color: '#e5d4a6'
                        }}>
                            ✨ Premium Real Estate in Ujjain
                        </div>

                        <h1 style={{
                            fontSize: '3.8rem',
                            marginBottom: '28px',
                            color: 'white',
                            lineHeight: '1.1',
                            fontWeight: '700'
                        }}>
                            Find Your Dream Property in <span style={{ color: '#c9a961' }}>Ujjain</span>
                        </h1>

                        <p style={{
                            fontSize: '1.25rem',
                            marginBottom: '44px',
                            color: '#cbd5e1',
                            lineHeight: '1.8'
                        }}>
                            Discover verified listings, transparent pricing, and expert local guidance for houses, plots, and land across Ujjain's most sought-after locations.
                        </p>

                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                            <Link to="/house-for-sale-ujjain" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '18px 40px' }}>
                                Browse Properties <ArrowRight size={20} style={{ marginLeft: '10px' }} />
                            </Link>
                            <a href="tel:+919876543210" className="btn btn-outline" style={{
                                fontSize: '1.05rem',
                                padding: '18px 40px',
                                borderColor: 'white',
                                color: 'white'
                            }}>
                                <Phone size={20} style={{ marginRight: '10px' }} /> Contact Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)',
                padding: '60px 0',
                borderBottom: '1px solid rgba(201, 169, 97, 0.2)'
            }}>
                <div className="container">
                    <div className="grid grid-cols-4" style={{ textAlign: 'center' }}>
                        {stats.map((stat, idx) => (
                            <div key={idx}>
                                <div style={{
                                    fontSize: '3rem',
                                    fontWeight: '700',
                                    background: 'linear-gradient(135deg, #c9a961 0%, #e5d4a6 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    marginBottom: '8px',
                                    fontFamily: "'Playfair Display', serif"
                                }}>
                                    {stat.number}
                                </div>
                                <div style={{ color: '#cbd5e1', fontSize: '1.05rem', fontWeight: '500' }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 70px' }}>
                        <h2>Our Services</h2>
                        <div className="accent-line" style={{ margin: '20px auto' }}></div>
                        <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>
                            Comprehensive real estate solutions tailored for Ujjain's property market
                        </p>
                    </div>

                    <div className="grid grid-cols-3">
                        {[
                            { icon: HomeIcon, title: 'Buy Property', desc: 'Verified houses and plots across premium localities', link: '/house-for-sale-ujjain' },
                            { icon: TrendingUp, title: 'Sell Property', desc: 'List your property and connect with genuine buyers', link: '/sell-property-ujjain' },
                            { icon: MapPin, title: 'Property Rates', desc: 'Current market rates and trends for all areas', link: '/ujjain-property-rates' }
                        ].map((service, idx) => (
                            <Link key={idx} to={service.link} className="card" style={{ textDecoration: 'none' }}>
                                <div className="card-body" style={{ textAlign: 'center', padding: '48px 28px' }}>
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        background: 'linear-gradient(135deg, rgba(201, 169, 97, 0.12) 0%, rgba(201, 169, 97, 0.05) 100%)',
                                        borderRadius: '16px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 28px',
                                        border: '1.5px solid rgba(201, 169, 97, 0.25)',
                                        transition: 'all 0.3s'
                                    }}>
                                        <service.icon size={36} color="#c9a961" />
                                    </div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{service.title}</h3>
                                    <p className="text-muted" style={{ lineHeight: '1.7' }}>{service.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Areas */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 70px' }}>
                        <h2>Explore Top Areas</h2>
                        <div className="accent-line" style={{ margin: '20px auto' }}></div>
                        <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>
                            Discover Ujjain's most desirable neighborhoods and investment hotspots
                        </p>
                    </div>

                    <div className="grid grid-cols-3">
                        {areas.slice(0, 6).map((area) => (
                            <Link key={area.id} to={`/areas/${area.slug}`} className="card">
                                <div style={{
                                    height: '200px',
                                    background: `linear-gradient(135deg, rgba(26, 26, 46, 0.75) 0%, rgba(45, 45, 68, 0.65) 100%), url('https://placehold.co/600x400/1a1a2e/c9a961?text=${area.name}')`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    display: 'flex',
                                    alignItems: 'flex-end',
                                    padding: '28px'
                                }}>
                                    <div>
                                        <h3 style={{ color: 'white', fontSize: '1.6rem', marginBottom: '6px' }}>{area.name}</h3>
                                        <p style={{ color: '#e5d4a6', fontSize: '0.95rem', fontWeight: '500' }}>₹{area.avgRate}/sqft</p>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <p className="text-muted" style={{ marginBottom: '16px', lineHeight: '1.7' }}>
                                        {area.description.substring(0, 110)}...
                                    </p>
                                    <span className="accent-text" style={{ fontSize: '0.95rem', fontWeight: '600' }}>
                                        Explore Area →
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section" style={{
                background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)'
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 70px' }}>
                        <h2>Why Choose PropertyUjjain</h2>
                        <div className="accent-line" style={{ margin: '20px auto' }}></div>
                        <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>
                            Your trusted partner for real estate in Ujjain with proven expertise and commitment
                        </p>
                    </div>

                    <div className="grid grid-cols-4">
                        {whyChooseUs.map((item, idx) => (
                            <div key={idx} style={{ textAlign: 'center', padding: '20px' }}>
                                <div style={{
                                    width: '90px',
                                    height: '90px',
                                    background: 'linear-gradient(135deg, #c9a961 0%, #b8954d 100%)',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 24px',
                                    boxShadow: '0 8px 20px rgba(201, 169, 97, 0.3)'
                                }}>
                                    <item.icon size={40} color="white" />
                                </div>
                                <h4 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>{item.title}</h4>
                                <p className="text-muted" style={{ lineHeight: '1.7' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 70px' }}>
                        <h2>What Our Clients Say</h2>
                        <div className="accent-line" style={{ margin: '20px auto' }}></div>
                        <p className="text-muted" style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>
                            Real experiences from satisfied property buyers and sellers in Ujjain
                        </p>
                    </div>

                    <div className="grid grid-cols-3">
                        {testimonials.map((testimonial, idx) => (
                            <div key={idx} className="card">
                                <div className="card-body" style={{ padding: '32px' }}>
                                    <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} size={18} fill="#c9a961" color="#c9a961" />
                                        ))}
                                    </div>
                                    <p style={{
                                        fontSize: '1.05rem',
                                        lineHeight: '1.8',
                                        marginBottom: '24px',
                                        color: 'var(--text-main)',
                                        fontStyle: 'italic'
                                    }}>
                                        "{testimonial.text}"
                                    </p>
                                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                                        <div style={{ fontWeight: '600', fontSize: '1.05rem', marginBottom: '4px' }}>
                                            {testimonial.name}
                                        </div>
                                        <div className="text-muted" style={{ fontSize: '0.9rem' }}>
                                            {testimonial.location}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section" style={{ background: 'var(--background)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 70px' }}>
                        <h2>Frequently Asked Questions</h2>
                        <div className="accent-line" style={{ margin: '20px auto' }}></div>
                    </div>

                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        {faqs.map((faq, idx) => (
                            <div key={idx} style={{
                                background: 'white',
                                padding: '32px',
                                borderRadius: '12px',
                                marginBottom: '20px',
                                border: '1px solid var(--border-light)',
                                boxShadow: 'var(--shadow-sm)'
                            }}>
                                <h4 style={{
                                    fontSize: '1.2rem',
                                    marginBottom: '12px',
                                    color: 'var(--primary)'
                                }}>
                                    {faq.q}
                                </h4>
                                <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)',
                padding: '90px 0',
                textAlign: 'center',
                color: 'white'
            }}>
                <div className="container">
                    <h2 style={{ color: 'white', marginBottom: '20px', fontSize: '2.5rem' }}>
                        Ready to Find Your Perfect Property?
                    </h2>
                    <p style={{
                        fontSize: '1.25rem',
                        color: '#cbd5e1',
                        marginBottom: '40px',
                        maxWidth: '700px',
                        margin: '0 auto 40px',
                        lineHeight: '1.8'
                    }}>
                        Connect with our local experts and get personalized assistance for your real estate needs in Ujjain.
                    </p>
                    <a href="tel:+919876543210" className="btn btn-primary" style={{ fontSize: '1.15rem', padding: '18px 44px' }}>
                        <Phone size={22} style={{ marginRight: '12px' }} /> Call Now: +91 98765 43210
                    </a>
                </div>
            </section>
        </>
    );
}
