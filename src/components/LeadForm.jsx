import React, { useState } from 'react';
import { Phone, Send, CheckCircle } from 'lucide-react';
import { areas } from '../data/areas';
import { trackFormSubmit, trackCallClick } from '../utils/analytics';

const propertyTypes = ['Residential Plot', 'House / Bungalow', 'Flat / Apartment', 'Commercial Property', 'Agricultural Land'];
const budgetRanges = ['Under ₹20 Lakh', '₹20–50 Lakh', '₹50–1 Crore', '₹1–2 Crore', 'Above ₹2 Crore'];

export default function LeadForm({ title = 'Get Best Deal in This Area', subtitle = 'Share your requirement. Rajendra Kumawat will call back within 2 hours.' }) {
    const [form, setForm] = useState({ name: '', phone: '', area: '', budget: '', type: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    const submit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.phone.trim()) { setError('Name and phone are required.'); return; }
        if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) { setError('Enter a valid 10-digit Indian mobile number.'); return; }
        setError('');
        // Build WhatsApp message
        const msg = encodeURIComponent(
            `New Lead  -  PropertyUjjain.com\n\nName: ${form.name}\nPhone: ${form.phone}\nArea: ${form.area || ' - '}\nBudget: ${form.budget || ' - '}\nType: ${form.type || ' - '}\nMessage: ${form.message || ' - '}`
        );
        window.open(`https://wa.me/919826644597?text=${msg}`, '_blank', 'noopener');
        trackFormSubmit('lead_form', form.area || 'ujjain');
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div style={{ textAlign: 'center', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <CheckCircle size={56} color="#22c55e" aria-hidden="true" />
                <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Query Sent!</h3>
                <p className="text-muted" style={{ lineHeight: '1.7', maxWidth: '320px' }}>
                    Your requirement has been sent to Rajendra Kumawat on WhatsApp. Expect a call within 2 hours.
                </p>
                <a href="tel:+919826644597" className="btn btn-primary" style={{ marginTop: '8px' }}
                    onClick={() => trackCallClick('lead_form_success')}>
                    <Phone size={16} aria-hidden="true" style={{ marginRight: '8px' }} /> Call Directly
                </a>
            </div>
        );
    }

    return (
        <div>
            <h3 style={{ fontSize: 'clamp(1.05rem,2.5vw,1.25rem)', marginBottom: '8px' }}>{title}</h3>
            <p className="text-muted" style={{ fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '22px' }}>{subtitle}</p>

            <form onSubmit={submit} noValidate aria-label="Property enquiry form">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                        <label htmlFor="lead-name" style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Full Name *</label>
                        <input id="lead-name" name="name" type="text" value={form.name} onChange={handle} placeholder="Your name" required
                            style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 14px', color: 'var(--text-main)', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
                            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                        />
                    </div>

                    <div>
                        <label htmlFor="lead-phone" style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Mobile Number *</label>
                        <input id="lead-phone" name="phone" type="tel" value={form.phone} onChange={handle} placeholder="10-digit mobile" required maxLength={10}
                            style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 14px', color: 'var(--text-main)', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
                            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                        />
                    </div>

                    <div>
                        <label htmlFor="lead-area" style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Preferred Area</label>
                        <select id="lead-area" name="area" value={form.area} onChange={handle}
                            style={{ width: '100%', background: 'rgba(10,10,26,0.9)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 14px', color: form.area ? 'var(--text-main)' : '#9ca3af', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
                            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                        >
                            <option value="">Any area in Ujjain</option>
                            {areas.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="lead-budget" style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Budget</label>
                        <select id="lead-budget" name="budget" value={form.budget} onChange={handle}
                            style={{ width: '100%', background: 'rgba(10,10,26,0.9)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 14px', color: form.budget ? 'var(--text-main)' : '#9ca3af', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
                            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                        >
                            <option value="">Select budget range</option>
                            {budgetRanges.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="lead-type" style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Property Type</label>
                        <select id="lead-type" name="type" value={form.type} onChange={handle}
                            style={{ width: '100%', background: 'rgba(10,10,26,0.9)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 14px', color: form.type ? 'var(--text-main)' : '#9ca3af', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
                            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                            onBlur={e => e.target.style.borderColor = 'var(--border)'}
                        >
                            <option value="">Select property type</option>
                            {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>

                    {error && <p role="alert" style={{ color: '#f87171', fontSize: '0.85rem', margin: 0 }}>{error}</p>}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                        <Send size={16} aria-hidden="true" style={{ marginRight: '8px' }} /> Request Latest Price
                    </button>

                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', margin: 0 }}>
                        Or call directly: <a href="tel:+919826644597" style={{ color: 'var(--accent)', fontWeight: '700' }}>+91 98266 44597</a>
                    </p>
                </div>
            </form>
        </div>
    );
}

