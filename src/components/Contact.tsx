'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, MessageSquare } from 'lucide-react';

const CONTACT_INFO = [
    {
        icon: <MessageSquare size={20} />,
        label: 'WhatsApp Directo',
        value: '+56 959-499-345',
        href: 'https://wa.me/56959499345',
    },
    {
        icon: <Mail size={20} />,
        label: 'Correo Corporativo',
        value: 'skyx26@yahoo.com',
        href: 'mailto:skyx26@yahoo.com',
    },
    {
        icon: <MapPin size={20} />,
        label: 'Base de Operaciones',
        value: 'Villa Alemana, Valparaíso',
        href: '#',
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Aquí iría la lógica real de envío
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section
            id="contacto"
            style={{
                padding: '100px 0',
                position: 'relative', overflow: 'hidden',
                background: 'radial-gradient(ellipse at top, #1e293b 0%, #020617 70%)',
            }}
        >
            {/* Glows decorativos */}
            <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '500px', height: '500px', background: 'rgba(239,68,68,0.04)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '500px', height: '500px', background: 'rgba(56,189,248,0.04)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />

            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '64px',
                    alignItems: 'center',
                }}>

                    {/* ── Columna izquierda: Info ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}
                    >
                        <div>
                            <span style={{
                                display: 'block', fontSize: '11px', fontWeight: 700,
                                textTransform: 'uppercase', letterSpacing: '0.3em',
                                color: 'var(--blue)', marginBottom: '16px',
                            }}>
                                Next Level Support
                            </span>
                            <h2 style={{
                                fontWeight: 900, textTransform: 'uppercase',
                                fontSize: 'clamp(32px, 4vw, 52px)',
                                lineHeight: 1.05, letterSpacing: '-0.03em',
                                color: '#ffffff', marginBottom: '20px',
                            }}>
                                HABLEMOS DE{' '}
                                <span style={{
                                    background: 'linear-gradient(135deg, #ef4444, #f97316)',
                                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                                }}>
                                    TU FUTURO
                                </span>
                            </h2>
                            <p style={{ fontSize: '17px', color: '#94a3b8', fontWeight: 500, lineHeight: 1.7, maxWidth: '420px' }}>
                                ¿Listo para escalar tu infraestructura? Conectemos y diseñemos la solución perfecta para tu negocio.
                            </p>
                        </div>

                        {/* Tarjetas de contacto */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {CONTACT_INFO.map((item, i) => (
                                <a
                                    key={i}
                                    href={item.href}
                                    target={item.href.startsWith('http') ? '_blank' : undefined}
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '20px',
                                        padding: '18px 20px',
                                        background: 'rgba(30,41,59,0.4)',
                                        border: '1px solid rgba(148,163,184,0.07)',
                                        borderRadius: '12px',
                                        textDecoration: 'none',
                                        transition: 'all 0.25s',
                                    }}
                                    onMouseEnter={e => {
                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(56,189,248,0.4)';
                                        (e.currentTarget as HTMLElement).style.background = 'rgba(30,41,59,0.8)';
                                    }}
                                    onMouseLeave={e => {
                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148,163,184,0.07)';
                                        (e.currentTarget as HTMLElement).style.background = 'rgba(30,41,59,0.4)';
                                    }}
                                >
                                    <div style={{
                                        width: '44px', height: '44px', flexShrink: 0,
                                        background: 'rgba(56,189,248,0.1)',
                                        borderRadius: '10px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: 'var(--blue)',
                                    }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#64748b', marginBottom: '4px' }}>
                                            {item.label}
                                        </span>
                                        <span style={{ fontSize: '16px', fontWeight: 800, color: '#ffffff' }}>
                                            {item.value}
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* ── Columna derecha: Formulario ── */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        style={{
                            background: 'rgba(15,23,42,0.9)',
                            border: '1px solid rgba(148,163,184,0.1)',
                            borderRadius: '24px',
                            padding: 'clamp(32px, 5vw, 56px)',
                            backdropFilter: 'blur(20px)',
                            boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
                            position: 'relative', overflow: 'hidden',
                        }}
                    >
                        <div style={{
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 60%)',
                            pointerEvents: 'none',
                        }} />

                        <h3 style={{
                            fontWeight: 900, textTransform: 'uppercase',
                            fontSize: '24px', color: '#ffffff',
                            letterSpacing: '-0.02em', marginBottom: '32px',
                            position: 'relative',
                        }}>
                            ENVIAR CONSULTA
                        </h3>

                        {sent ? (
                            <div style={{
                                textAlign: 'center', padding: '48px 24px',
                                color: '#34d399', fontWeight: 700, fontSize: '16px',
                            }}>
                                ✓ Mensaje enviado correctamente. ¡Nos pondremos en contacto pronto!
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#64748b', marginBottom: '8px' }}>
                                        Tu Nombre
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="John Doe"
                                        className="form-field"
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#64748b', marginBottom: '8px' }}>
                                        Correo Electrónico
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="name@company.com"
                                        className="form-field"
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#64748b', marginBottom: '8px' }}>
                                        Mensaje
                                    </label>
                                    <textarea
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Cuéntanos sobre tu proyecto..."
                                        className="form-field"
                                        style={{ resize: 'none' }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    style={{
                                        width: '100%', padding: '18px',
                                        background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                                        color: '#ffffff', fontWeight: 900,
                                        fontSize: '13px', textTransform: 'uppercase',
                                        letterSpacing: '0.1em', border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '10px', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                                        transition: 'box-shadow 0.25s, transform 0.2s',
                                    }}
                                    onMouseEnter={e => {
                                        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 25px rgba(239,68,68,0.5)';
                                        (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)';
                                    }}
                                    onMouseLeave={e => {
                                        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                                        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                                    }}
                                >
                                    INICIAR MISIÓN <Send size={16} />
                                </button>
                            </form>
                        )}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
