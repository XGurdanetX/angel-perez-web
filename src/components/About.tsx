'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const HIGHLIGHTS = [
    { title: 'Consultoría Estratégica', desc: 'Alineación de TI con objetivos de negocio.' },
    { title: 'Arquitectura Cloud', desc: 'Diseño AWS/Azure de alta disponibilidad.' },
    { title: 'Mentoría Técnica', desc: 'Formación de equipos de alto rendimiento.' },
];

const About = () => {
    return (
        <section
            id="sobre-mi"
            style={{ background: '#020617', padding: '100px 0', position: 'relative', overflow: 'hidden' }}
        >
            {/* Glow decorativo */}
            <div style={{
                position: 'absolute', top: '-20%', left: '-10%',
                width: '500px', height: '500px',
                background: 'rgba(56,189,248,0.04)',
                borderRadius: '50%', filter: 'blur(80px)',
                pointerEvents: 'none',
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '64px',
                    alignItems: 'center',
                }}>

                    {/* ── Columna izquierda: Foto de perfil ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ position: 'relative' }}
                    >
                        {/* Contenedor de la foto */}
                        <div style={{
                            borderRadius: '20px',
                            overflow: 'hidden',
                            border: '1px solid rgba(148,163,184,0.1)',
                            aspectRatio: '4/5',
                            position: 'relative',
                            boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
                        }}>
                            {/* Foto real */}
                            <Image
                                src="/foto semi formal azul 1.jpg"
                                alt="Angel Jesús Pérez Velásquez — Ingeniero en Sistemas"
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                                priority
                            />

                            {/* Gradiente inferior para integrar con el fondo */}
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'linear-gradient(to top, rgba(2,6,23,0.85) 0%, rgba(2,6,23,0.2) 40%, transparent 70%)',
                                pointerEvents: 'none',
                            }} />

                            {/* Nombre sobre la foto */}
                            <div style={{
                                position: 'absolute', bottom: 0, left: 0, right: 0,
                                padding: '28px 24px',
                                zIndex: 10,
                            }}>
                                <h3 style={{
                                    fontWeight: 900, textTransform: 'uppercase',
                                    fontSize: '20px', color: '#ffffff',
                                    letterSpacing: '0.04em', lineHeight: 1.1,
                                    marginBottom: '6px',
                                }}>
                                    Angel Pérez
                                </h3>
                                <p style={{
                                    fontSize: '10px', textTransform: 'uppercase',
                                    letterSpacing: '0.3em', color: 'var(--blue)',
                                    fontWeight: 700,
                                }}>
                                    Systems Engineer · Consultor TI
                                </p>
                            </div>
                        </div>

                        {/* ── Badge flotante con foto ── */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                            style={{
                                position: 'absolute',
                                bottom: '-28px',
                                right: '-28px',
                                background: 'linear-gradient(135deg, #dc2626 0%, #7f1d1d 100%)',
                                borderRadius: '16px',
                                boxShadow: '0 8px 32px rgba(239,68,68,0.5), 0 0 0 1px rgba(248,113,113,0.25)',
                                border: '1px solid rgba(248,113,113,0.2)',
                                padding: '14px 18px 14px 14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                minWidth: '180px',
                                backdropFilter: 'blur(8px)',
                            }}
                        >
                            {/* Foto circular en miniatura */}
                            <div style={{
                                width: '52px',
                                height: '52px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                border: '2px solid rgba(255,255,255,0.3)',
                                flexShrink: 0,
                                position: 'relative',
                                boxShadow: '0 0 12px rgba(239,68,68,0.4)',
                            }}>
                                <Image
                                    src="/foto semi formal azul 1.jpg"
                                    alt="Angel Pérez"
                                    fill
                                    style={{ objectFit: 'cover', objectPosition: 'center top' }}
                                />
                            </div>

                            {/* Texto del badge */}
                            <div>
                                <span style={{
                                    display: 'block',
                                    fontSize: '32px',
                                    fontWeight: 900,
                                    color: '#ffffff',
                                    lineHeight: 1,
                                    letterSpacing: '-0.03em',
                                }}>
                                    15+
                                </span>
                                <span style={{
                                    display: 'block',
                                    fontSize: '9px',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.18em',
                                    color: 'rgba(255,255,255,0.75)',
                                    marginTop: '2px',
                                }}>
                                    Años de Exp.
                                </span>
                            </div>
                        </motion.div>

                        {/* Línea decorativa lateral */}
                        <div style={{
                            position: 'absolute',
                            top: '20%',
                            left: '-16px',
                            width: '3px',
                            height: '60%',
                            background: 'linear-gradient(to bottom, transparent, var(--red), transparent)',
                            borderRadius: '2px',
                        }} />
                    </motion.div>

                    {/* ── Columna derecha: Contenido ── */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
                    >
                        <div>
                            <span style={{
                                display: 'inline-block', fontSize: '11px', fontWeight: 700,
                                textTransform: 'uppercase', letterSpacing: '0.3em',
                                color: 'var(--blue)', marginBottom: '16px',
                                paddingLeft: '12px',
                                borderLeft: '2px solid var(--blue)',
                            }}>
                                Perfil Ejecutivo
                            </span>
                            <h2 style={{
                                fontWeight: 900, textTransform: 'uppercase',
                                fontSize: 'clamp(32px, 4vw, 48px)',
                                lineHeight: 1, letterSpacing: '-0.03em',
                                color: '#ffffff', marginBottom: '24px',
                            }}>
                                LIDERAZGO TÉCNICO{' '}
                                <span style={{
                                    background: 'linear-gradient(135deg, #ef4444, #f97316)',
                                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                                }}>
                                    SIN FRONTERAS
                                </span>
                            </h2>
                        </div>

                        <p style={{
                            fontSize: '17px', color: '#94a3b8', fontWeight: 500,
                            lineHeight: 1.75,
                            borderLeft: '1px solid rgba(255,255,255,0.1)',
                            paddingLeft: '24px',
                        }}>
                            Ingeniero de Sistemas con más de una década liderando infraestructuras críticas en Chile y el mundo.
                            Mi metodología combina la rigurosidad corporativa con la agilidad que exigen los negocios digitales modernos.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {HIGHLIGHTS.map((item, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '20px',
                                        padding: '16px 20px',
                                        background: 'rgba(30,41,59,0.3)',
                                        border: '1px solid rgba(148,163,184,0.06)',
                                        borderRadius: '10px',
                                        cursor: 'default',
                                        transition: 'all 0.25s',
                                    }}
                                    onMouseEnter={e => {
                                        (e.currentTarget as HTMLElement).style.background = 'rgba(30,41,59,0.7)';
                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(56,189,248,0.3)';
                                        (e.currentTarget as HTMLElement).style.transform = 'translateX(6px)';
                                    }}
                                    onMouseLeave={e => {
                                        (e.currentTarget as HTMLElement).style.background = 'rgba(30,41,59,0.3)';
                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148,163,184,0.06)';
                                        (e.currentTarget as HTMLElement).style.transform = 'translateX(0)';
                                    }}
                                >
                                    <CheckCircle size={20} color="var(--blue)" style={{ flexShrink: 0 }} />
                                    <div>
                                        <h4 style={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '13px', color: '#ffffff', marginBottom: '2px' }}>
                                            {item.title}
                                        </h4>
                                        <p style={{ fontSize: '12px', color: '#64748b', fontWeight: 600 }}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
