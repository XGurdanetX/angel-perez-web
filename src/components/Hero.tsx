'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Cloud, Cpu } from 'lucide-react';

const FEATURE_CARDS = [
    { title: 'Zero Trust', desc: 'Seguridad perimetral total.', icon: <ShieldCheck size={28} /> },
    { title: 'Cloud Native', desc: 'Arquitecturas escalables AWS.', icon: <Cloud size={28} /> },
    { title: 'DevOps', desc: 'Automatización continua CI/CD.', icon: <Cpu size={28} /> },
];

const Hero = () => {
    return (
        <section id="inicio" className="hero-stx">
            {/* Fondo */}
            <div style={{ position: 'absolute', inset: 0, background: '#0f172a' }} />
            <div
                style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `url('https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=2070')`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    opacity: 0.15,
                }}
            />
            <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom, transparent 0%, rgba(15,23,42,0.7) 60%, #020617 100%)',
            }} />

            {/* Contenido principal */}
            <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Badge */}
                    <span style={{
                        display: 'inline-block', padding: '6px 16px',
                        borderRadius: '999px',
                        background: 'rgba(56,189,248,0.1)',
                        border: '1px solid rgba(56,189,248,0.3)',
                        color: 'var(--blue)', fontWeight: 700, fontSize: '11px',
                        textTransform: 'uppercase', letterSpacing: '0.2em',
                        marginBottom: '28px',
                    }}>
                        Infraestructura de Misión Crítica
                    </span>

                    {/* Título */}
                    <h1 style={{
                        fontWeight: 900, textTransform: 'uppercase',
                        fontSize: 'clamp(40px, 7vw, 80px)',
                        lineHeight: 1.05, letterSpacing: '-0.03em',
                        color: '#ffffff', marginBottom: '24px',
                    }}>
                        EL FUTURO DE TUS{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #38bdf8, #67e8f9)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>
                            SISTEMAS
                        </span>
                        <br />COMIENZA AQUÍ
                    </h1>

                    {/* Subtítulo */}
                    <p style={{
                        color: '#94a3b8', fontSize: '18px', fontWeight: 500,
                        maxWidth: '600px', margin: '0 auto 40px',
                        lineHeight: 1.7,
                    }}>
                        Consultoría experta en administración de servidores, redes y seguridad.
                        Diseñamos la arquitectura que sostiene tu negocio.
                    </p>

                    {/* CTAs */}
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '80px' }}>
                        <a
                            href="https://api.whatsapp.com/send/?phone=56959499345&text&type=phone_number&app_absent=0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-reserve"
                            style={{ padding: '14px 32px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
                        >
                            CONSULTORÍA GRATIS <ChevronRight size={16} />
                        </a>
                        <a
                            href="#servicios"
                            onClick={(e) => {
                                e.preventDefault();
                                const el = document.querySelector('#servicios');
                                if (el) window.scrollTo({ top: (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
                            }}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                padding: '14px 32px', border: '1px solid rgba(148,163,184,0.3)',
                                borderRadius: '6px', color: '#cbd5e1', fontWeight: 700,
                                fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em',
                                cursor: 'pointer', transition: 'all 0.25s',
                                textDecoration: 'none',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = '#ffffff'; e.currentTarget.style.color = '#ffffff'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(148,163,184,0.3)'; e.currentTarget.style.color = '#cbd5e1'; }}
                        >
                            VER CATÁLOGO
                        </a>
                    </div>
                </motion.div>

                {/* Tarjetas flotantes — posicionadas dentro del padding-bottom del hero */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '20px',
                    position: 'relative',
                    zIndex: 20,
                }}>
                    {FEATURE_CARDS.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
                            style={{
                                background: 'rgba(30,41,59,0.85)',
                                border: '1px solid rgba(148,163,184,0.1)',
                                backdropFilter: 'blur(16px)',
                                borderRadius: '12px',
                                padding: '28px 24px',
                                textAlign: 'left',
                                cursor: 'default',
                                transition: 'border-color 0.3s, box-shadow 0.3s',
                            }}
                            whileHover={{
                                borderColor: 'rgba(56,189,248,0.5)',
                                boxShadow: '0 0 30px rgba(56,189,248,0.1)',
                            }}
                        >
                            <div style={{
                                width: '44px', height: '44px',
                                background: 'rgba(56,189,248,0.1)',
                                borderRadius: '10px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'var(--blue)', marginBottom: '16px',
                            }}>
                                {card.icon}
                            </div>
                            <h3 style={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '16px', color: '#ffffff', marginBottom: '8px', letterSpacing: '0.03em' }}>
                                {card.title}
                            </h3>
                            <p style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 500 }}>
                                {card.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
