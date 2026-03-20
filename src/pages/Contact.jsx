import React, { useState } from 'react';
import SEOHead from '../components/SEOHead';
import SchemaMarkup from '../components/SchemaMarkup';
import AIFeaturedSnippet from '../components/AIFeaturedSnippet';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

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
        window.open(`https://wa.me/919826644597?text=${whatsappMessage}`, '_blank');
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
            title: 'Direct Call',
            details: ['+91 98266 44597', 'Rajendra Kumawat'],
            color: 'var(--accent)'
        },
        {
            icon: Mail,
            title: 'Email Us',
            details: ['contact@propertyujjain.com'],
            color: 'var(--accent)'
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
                title="Contact Rajendra Kumawat | PropertyUjjain Luxury Estates"
                description="Connect with Rajendra Kumawat for elite real estate services and luxury bungalow construction in Ujjain. Call +91 98266 44597 or visit us in Freeganj."
                canonicalUrl="/contact"
                keywords="contact Rajendra Kumawat, property dealer ujjain contact, real estate ujjain contact, bungalow construction ujjain"
            />

            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, #0a0a1a 0%, #16162d 100%)',
                padding: '120px 0 80px',
                textAlign: 'center',
                color: 'white',
                borderBottom: '1px solid var(--border)'
            }}>
                <div className="container">
                    <h1 style={{ color: 'white', marginBottom: '24px', fontFamily: "'Cinzel', serif" }}>Get In Touch</h1>
                    
                    <div className="accent-line" style={{ margin: '24px auto' }}></div>
                    <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '700px', margin: '0 auto', lineHeight: '1.8' }}>
                        Experience excellence in real estate. Whether it\'s elite property acquisition or premium bungalow construction, we are ready to assist you.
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
                                padding: '32px',
                                background: 'rgba(212, 175, 55, 0.05)',
                                borderRadius: '16px',
                                border: '1px solid var(--border)',
                                backdropFilter: 'blur(10px)'
                            }}>
                                <h4 style={{ marginBottom: '16px', fontSize: '1.2rem', fontFamily: "'Cinzel', serif" }}>Connect with Rajendra</h4>
                                <p className="text-muted" style={{ marginBottom: '24px', lineHeight: '1.8' }}>
                                    For direct consultation regarding luxury bungalows and construction solutions, reach out directly.
                                </p>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <a href="tel:+919826644597" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                        <Phone size={18} style={{ marginRight: '10px' }} /> Call Now: 98266 44597
                                    </a>
                                    <a href="https://wa.me/919826644597" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', borderColor: 'var(--accent)' }}>
                                        <MessageCircle size={18} style={{ marginRight: '10px' }} /> WhatsApp Chat
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* dynamic FAQs */}
            <section className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
                <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '14px' }}>Frequently Asked Questions</h2>
                    <div className="accent-line" style={{ margin: '0 auto 40px' }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { q: 'Is there any consultation fee for meeting Rajendra Kumawat?', a: 'Absolutely not. At PropertyUjjain, we fundamentally prioritize establishing deep, long-term trust and absolute market transparency long before initiating any finalized commercial transactions. Consequently, your initial, highly comprehensive property consultation meeting directly with Rajendra Kumawat, including in-depth localized market valuation discussions and expertly curated, zero-pressure physical site tours across Ujjain\'s premium corridors, are provided entirely free of charge. We actively encourage prospective buyers and sellers to leverage our extensive fifteen years of specialized hyper-local expertise to thoroughly educate themselves on exactly how the incoming Simhastha 2028 infrastructure boom impacts their specific financial positioning, ensuring you make a completely informed, highly profitable investment decision without any upfront advisory financial commitments.' },
                            { q: 'Do I need an appointment before visiting the Freeganj office?', a: 'While our corporate headquarters physically located centrally within Freeganj, Ujjain actively maintains fully staffed operational business hours exclusively from Monday through Saturday, 10 AM to 7 PM, we highly and strongly mandate securely scheduling a formalized appointment prior to your arrival. Because Rajendra Kumawat actively oversees demanding, localized on-ground operations - frequently executing highly complex physical site inspections across expansive township peripheries or personally actively supervising massive, multi-lakh sub-registrar registry executions at government administrative offices - a pre-scheduled booking completely mathematically guarantees his direct, undivided personal availability. Simply call or WhatsApp +91 98266 44597 to instantly lock in a dedicated consultation timeslot, ensuring your real estate inquiry receives the absolute highest level of uninterrupted, elite focus.' },
                            { q: 'How fast do you respond to WhatsApp inquiries?', a: 'We explicitly engineer our entire digital communication infrastructure to operate with absolute maximum velocity, completely recognizing that highly lucrative, fast-moving prime real estate transactions in Ujjain\'s fiercely competitive market demand instantaneous, highly accurate responses. Our dedicated, elite advisory team continuously and aggressively monitors our central corporate WhatsApp hotline (+91 98266 44597) constantly throughout our standardized operational business hours. You can fundamentally expect a highly detailed, comprehensive reply - including requested master layout PDFs, current exact plot inventory availability, and hyper-accurate pricing structures - typically within a rigorous 15 to 30-minute operational window. Even for highly complex, off-hours inquiries submitted late or overnight, our system mathematically guarantees a structured priority response immediately upon the commencement of the very next business day.' },
                            { q: 'Can I contact you on Sundays?', a: 'Yes, we absolutely operate with full, strategic flexibility to accommodate the intensive schedules of our elite client base. We fundamentally recognize that premium real estate acquisition is inherently a highly intensive, weekend-heavy industry, as out-of-town corporate professionals, NRIs, and massive local business owners overwhelmingly prefer to conduct their expansive physical site tours and critical family decision-making during the weekend. Therefore, while our central Freeganj administrative office formally remains closed for standard walk-ins on Sunday, our elite advisory team is absolutely available explicitly by prior, securely booked appointment. Whether you require a hyper-focused weekend tour of our premium township corridors or need to execute an urgent, time-sensitive financial deal closure, Sunday operations are seamlessly executed for serious buyers.' },
                            { q: 'What details should I keep ready before calling?', a: 'To mathematically optimize our initial consultation and instantly filter our extensive Ujjain property database to match your exact parameters, we strongly request preparing specific, targeted operational details before initiating contact. If you are aggressively entering the market as a buyer, please explicitly define your absolute maximum liquid capital budget, your specific desired asset class (e.g., residential plot, commercial shop, luxury built bungalow), and your targeted geographical growth corridors (e.g., Dewas Road, Nanakheda). Conversely, if you are actively positioned as a seller demanding rapid liquidation, it is absolutely critical you physically possess your modernized digital Khasra/Khatoni land records, your finalized sub-registrar physical registry documentation, and a realistic, heavily researched expectation of your optimal final financial exit price relative to 2026 market benchmarks.' },
                            { q: 'Do you help with property loans?', a: 'Absolutely, navigating the highly complex, massively bureaucratic institutional financing pipeline is a structural cornerstone of our elite, end-to-end real estate service. We actively maintain immense, heavily fortified strategic organizational tie-ups and deeply rooted internal banking relationships directly with India\'s absolute largest, tier-1 financial heavyweights, specifically including the State Bank of India (SBI), HDFC Bank, ICICI, and LIC Housing Finance. Because the overwhelming majority of the premium Ujjain property we transact boasts flawless TNCP master layout approvals and fully active MP-RERA registrations, these premier banking institutions actively pre-approve our specific inventory. This mathematically allows us to rapidly fast-track your multi-lakh plot acquisition or luxury home construction loan applications while aggressively negotiating the absolute lowest possible retail interest rates on your behalf.' },
                            { q: 'Can NRIs consult with you easily?', a: 'Yes, facilitating entirely frictionless, highly secure remote real estate acquisition for Non-Resident Indians (NRIs) and Overseas Citizens of India (OCIs) is a deeply specialized, highly robust operational vertical within PropertyUjjain. We fundamentally understand the severe logistical complexities of executing massive international capital deployments. Consequently, we seamlessly execute highly detailed, comprehensive property consultations strictly utilizing encrypted video platforms like Zoom and WhatsApp video calls. We mathematically act as your absolute, uncompromising localized operational proxy on the ground in Ujjain. From completely managing complex FEMA-compliant capital transfers and conducting exhaustive, hyper-secure 30-year legal due diligence, to legally representing you during the final localized sub-registrar registry execution via authorized power of attorney, we absolutely guarantee an end-to-end, stress-free international acquisition pipeline.' },
                            { q: 'Will my contact details be shared with other brokers?', a: 'Absolutely, categorically never. Under no circumstances will your highly sensitive personal contact information, your specific massive financial budget constraints, or your deeply targeted investment parameters ever be externalized, sold, or unprofessionally shared with any unauthorized third-party localized brokers or external marketing agencies. At PropertyUjjain, operating with absolute, uncompromising client confidentiality is the fundamental, foundational pillar of our elite 15-year reputation within the Ujjain market. All highly sensitive client communication and active transactional data are strictly maintained exclusively within our secure, heavily fortified internal corporate ecosystem. We utilize this critical data exclusively and meticulously to isolate, verify, and aggressively negotiate your exact, perfect property match, strictly guaranteeing your multi-lakh financial maneuvers remain entirely private and completely secure from public market visibility.' },
                            { q: 'Can you arrange a pick-up for a site visit?', a: 'Yes, delivering an absolutely flawless, ultra-premium client experience is our ultimate operational mandate. We frequently serve a massive influx of out-of-town corporate professionals, high-net-worth investors, and NRI clients actively converging upon Ujjain exclusively to evaluate substantial real estate portfolios. To perfectly accommodate your logistical requirements, if you are arriving directly via the Ujjain Railway Junction, the central Nanakheda bus terminus, or even navigating inward from the Indore airport corridor, we will seamlessly intercept and coordinate complimentary, highly comfortable private transportation. This allows you to immediately bypass localized transit complexities and transition directly into a highly focused, expertly guided VIP site tour exploring our premium RERA-registered townships, massive active construction sites, and highly lucrative commercial property zones.' },
                            { q: 'How do I submit my property for selling quickly?', a: 'To immediately initiate the rapid, highly aggressive market liquidation of your physical Ujjain real estate asset at absolute peak 2026 valuation, the process is streamlined for maximum velocity. You can instantly submit your preliminary property specifications securely utilizing the detailed contact form embedded directly above this FAQ section. However, for the fastest, most explosive instantaneous market response, we strongly mandate directly utilizing our dedicated corporate WhatsApp pipeline at +91 98266 44597. Immediately transmit high-resolution, unedited physical photographs of the specific plot or structure, alongside the exact geographical localized coordinates and a brief summary of the finalized legal registry documentation. Upon receipt, our elite valuation desk will instantly execute a strict, hyper-local analytical market assessment, contacting you within mere hours to outline our aggressive sales strategy.' }
                        ].map((faq, idx) => (
                            <details key={idx} style={{ background: 'var(--background)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '18px 24px' }}>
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
                        heading="Market Insights: Expert Real Estate Consultation"
                        content="Rajendra Kumawat is Ujjain\'s leading real estate consultant, specializing in end-to-end property solutions. With over 15 years of market presence and strict adherence to clear-title transactions, he facilitates secure plot purchases, luxury bungalow construction, and commercial investments."
                        keyFacts={[
                            "Primary Contact: +91 98266 44597 (Direct & WhatsApp)",
                            "Office Location: Freeganj, Ujjain (MP 456010)",
                            "Specialty: Verified Plots, Township Bookings, Custom Engineering",
                            "Consultation Tone: No-pressure, completely transparent guidance"
                        ]}
                    />
                </div>
            </section>
        </>
    );
}




