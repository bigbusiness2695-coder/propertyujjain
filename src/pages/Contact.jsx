import React, { useState } from 'react';
import SEOHead from '../components/SEOHead';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission (WhatsApp or email)
        const whatsappMessage = `Name: ${formData.name}%0APhone: ${formData.phone}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`;
        window.open(`https://wa.me/919876543210?text=${whatsappMessage}`, '_blank');
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: 'Visit Our Office',
            details: ['Freeganj, Ujjain', 'Madhya Pradesh 456010'],
            color: '#c9a961'
        },
        {
            icon: Phone,
            title: 'Call Us',
            details: ['+91 98765 43210', '+91 98765 43211'],
            color: '#c9a961'
        },
        {
            icon: Mail,
            title: 'Email Us',
            details: ['hello@propertyujjain.com', 'support@propertyujjain.com'],
            color: '#c9a961'
        },
        {
            icon: Clock,
            title: 'Working Hours',
            details: ['Mon - Sat: 10 AM - 7 PM', 'Sunday: By Appointment'],
            color: '#c9a961'
        }
    ];

    return (
        <>
            <SEOHead
                title="Contact PropertyUjjain | Real Estate Services in Ujjain"
                description="Get in touch with PropertyUjjain for expert real estate services in Ujjain. Visit our office in Freeganj, call +91 98765 43210, or send us a message for property buying, selling, and consultation."
                canonicalUrl="/contact"
                keywords="contact propertyujjain, property dealer ujjain contact, real estate ujjain contact, property consultant ujjain"
            />

            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)',
                padding: '80px 0 60px',
                textAlign: 'center',
                color: 'white'
            }}>
                <div className="container">
                    <h1 style={{ color: 'white', marginBottom: '16px' }}>Get In Touch</h1>
                    <div className="accent-line" style={{ margin: '20px auto' }}></div>
                    <p style={{ fontSize: '1.2rem', color: '#cbd5e1', maxWidth: '600px', margin: '0 auto' }}>
                        Have questions about properties in Ujjain? We're here to help you find your perfect home or investment.
                    </p>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="section" style={{ background: 'var(--background)', paddingTop: '80px' }}>
                <div className="container">
                    <div className="grid grid-cols-4">
                        {contactInfo.map((info, idx) => (
                            <div key={idx} className="card" style={{ textAlign: 'center' }}>
                                <div className="card-body" style={{ padding: '40px 24px' }}>
                                    <div style={{
                                        width: '70px',
                                        height: '70px',
                                        background: 'linear-gradient(135deg, rgba(201, 169, 97, 0.15) 0%, rgba(201, 169, 97, 0.05) 100%)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 24px',
                                        border: '1.5px solid rgba(201, 169, 97, 0.3)'
                                    }}>
                                        <info.icon size={32} color={info.color} />
                                    </div>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>{info.title}</h4>
                                    {info.details.map((detail, i) => (
                                        <p key={i} className="text-muted" style={{ marginBottom: '8px', fontSize: '0.95rem' }}>
                                            {detail}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="section" style={{ background: 'var(--surface)' }}>
                <div className="container">
                    <div className="grid grid-cols-2" style={{ gap: '60px', alignItems: 'start' }}>

                        {/* Contact Form */}
                        <div>
                            <h2 style={{ marginBottom: '16px' }}>Send Us a Message</h2>
                            <div className="accent-line" style={{ marginBottom: '32px' }}></div>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                <div>
                                    <label style={{
                                        display: 'block',
                                        marginBottom: '8px',
                                        fontWeight: '500',
                                        color: 'var(--text-main)'
                                    }}>
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '14px 18px',
                                            borderRadius: '8px',
                                            border: '1.5px solid var(--border)',
                                            fontSize: '1rem',
                                            transition: 'border-color 0.3s',
                                            fontFamily: 'Inter, sans-serif'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                                        onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                    />
                                </div>

                                <div>
                                    <label style={{
                                        display: 'block',
                                        marginBottom: '8px',
                                        fontWeight: '500',
                                        color: 'var(--text-main)'
                                    }}>
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '14px 18px',
                                            borderRadius: '8px',
                                            border: '1.5px solid var(--border)',
                                            fontSize: '1rem',
                                            transition: 'border-color 0.3s',
                                            fontFamily: 'Inter, sans-serif'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                                        onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                    />
                                </div>

                                <div>
                                    <label style={{
                                        display: 'block',
                                        marginBottom: '8px',
                                        fontWeight: '500',
                                        color: 'var(--text-main)'
                                    }}>
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '14px 18px',
                                            borderRadius: '8px',
                                            border: '1.5px solid var(--border)',
                                            fontSize: '1rem',
                                            transition: 'border-color 0.3s',
                                            fontFamily: 'Inter, sans-serif'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                                        onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                    />
                                </div>

                                <div>
                                    <label style={{
                                        display: 'block',
                                        marginBottom: '8px',
                                        fontWeight: '500',
                                        color: 'var(--text-main)'
                                    }}>
                                        Your Message *
                                    </label>
                                    <textarea
                                        required
                                        rows="5"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '14px 18px',
                                            borderRadius: '8px',
                                            border: '1.5px solid var(--border)',
                                            fontSize: '1rem',
                                            transition: 'border-color 0.3s',
                                            fontFamily: 'Inter, sans-serif',
                                            resize: 'vertical'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                                        onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '16px 32px' }}>
                                    <Send size={18} style={{ marginRight: '10px' }} /> Send Message
                                </button>
                            </form>
                        </div>

                        {/* Map */}
                        <div>
                            <h2 style={{ marginBottom: '16px' }}>Find Us on Map</h2>
                            <div className="accent-line" style={{ marginBottom: '32px' }}></div>

                            <div style={{
                                borderRadius: '12px',
                                overflow: 'hidden',
                                border: '1px solid var(--border-light)',
                                boxShadow: 'var(--shadow-md)',
                                height: '500px'
                            }}>
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58617.36!2d75.7849!3d23.1765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39637469de00ff23%3A0x7f82abdf7899d412!2sUjjain%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>

                            <div style={{
                                marginTop: '32px',
                                padding: '24px',
                                background: 'linear-gradient(135deg, rgba(201, 169, 97, 0.08) 0%, rgba(201, 169, 97, 0.03) 100%)',
                                borderRadius: '12px',
                                border: '1px solid rgba(201, 169, 97, 0.2)'
                            }}>
                                <h4 style={{ marginBottom: '12px', fontSize: '1.1rem' }}>Quick Contact</h4>
                                <p className="text-muted" style={{ marginBottom: '16px', lineHeight: '1.7' }}>
                                    For immediate assistance, feel free to call or WhatsApp us directly.
                                </p>
                                <a href="tel:+919876543210" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                    <Phone size={18} style={{ marginRight: '10px' }} /> Call: +91 98765 43210
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
