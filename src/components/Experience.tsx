'use client';

import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCES = [
    {
        period: '2021 – 2025',
        role: 'Analista de Sistemas Senior',
        company: 'MUSBE SpA (Chile)',
        description: 'Liderazgo en administración de servidores híbridos, arquitectura AWS EC2 y gestión de bases de datos críticas.',
    },
    {
        period: '2017 – 2020',
        role: 'Analista de Infraestructura TI',
        company: 'Musbe SPA IT',
        description: 'Implementación de sistemas de continuidad operativa, respaldos automatizados y soluciones JIT para banca.',
    },
    {
        period: '2016 – 2017',
        role: 'Coordinador de Sistemas',
        company: 'Clínica Nueva Caracas',
        description: 'Gestión integral de infraestructura hospitalaria, seguridad electrónica y servidores corporativos.',
    },
    {
        period: '2008 – 2016',
        role: 'Soporte Senior & Proyectos',
        company: 'Bit-Net & Asociados',
        description: 'Diseño e implementación de soluciones a medida y auditorías de seguridad física y lógica.',
    },
];

const Experience = () => {
    return (
        <section id="experiencia" style={{ background: '#020617', padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
            {/* Línea decorativa superior */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.3), transparent)',
            }} />

            <div className="container">
                {/* Encabezado */}
                <div style={{ textAlign: 'center', marginBottom: '72px' }}>
                    <span style={{
                        display: 'block', fontSize: '11px', fontWeight: 700,
                        textTransform: 'uppercase', letterSpacing: '0.4em',
                        color: 'var(--blue)', marginBottom: '16px',
                    }}>
                        Carrera Profesional
                    </span>
                    <h2 style={{
                        fontWeight: 900, textTransform: 'uppercase',
                        fontSize: 'clamp(36px, 5vw, 60px)',
                        lineHeight: 1, letterSpacing: '-0.04em', color: '#ffffff',
                    }}>
                        TRAYECTORIA{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #ef4444, #f97316)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>
                            CONSOLIDADA
                        </span>
                    </h2>
                </div>

                {/* Timeline */}
                <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
                    {/* Línea central vertical */}
                    <div style={{
                        position: 'absolute',
                        left: '20px',
                        top: 0, bottom: 0,
                        width: '1px',
                        background: 'linear-gradient(to bottom, transparent, rgba(56,189,248,0.3), transparent)',
                    }} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
                        {EXPERIENCES.map((exp, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', paddingLeft: '20px' }}
                            >
                                {/* Dot */}
                                <div style={{
                                    position: 'absolute',
                                    left: '13px',
                                    width: '14px', height: '14px',
                                    borderRadius: '50%',
                                    background: '#020617',
                                    border: '2px solid var(--blue)',
                                    boxShadow: '0 0 10px rgba(56,189,248,0.6)',
                                    marginTop: '6px',
                                    flexShrink: 0,
                                }} />

                                {/* Contenido */}
                                <div style={{
                                    background: 'rgba(30,41,59,0.4)',
                                    border: '1px solid rgba(148,163,184,0.08)',
                                    borderRadius: '12px',
                                    padding: '24px 28px',
                                    flex: 1,
                                    transition: 'border-color 0.3s, background 0.3s',
                                }}
                                    onMouseEnter={e => {
                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(56,189,248,0.3)';
                                        (e.currentTarget as HTMLElement).style.background = 'rgba(30,41,59,0.7)';
                                    }}
                                    onMouseLeave={e => {
                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148,163,184,0.08)';
                                        (e.currentTarget as HTMLElement).style.background = 'rgba(30,41,59,0.4)';
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                                        <span style={{
                                            fontSize: '10px', fontWeight: 700, textTransform: 'uppercase',
                                            letterSpacing: '0.2em', color: 'var(--blue)',
                                        }}>
                                            {exp.company}
                                        </span>
                                        <span style={{
                                            fontSize: '12px', fontWeight: 700,
                                            color: 'rgba(148,163,184,0.5)',
                                            fontFamily: 'monospace', letterSpacing: '0.05em',
                                        }}>
                                            {exp.period}
                                        </span>
                                    </div>
                                    <h3 style={{
                                        fontWeight: 900, textTransform: 'uppercase',
                                        fontSize: '18px', color: '#ffffff',
                                        letterSpacing: '-0.01em', marginBottom: '10px',
                                    }}>
                                        {exp.role}
                                    </h3>
                                    <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7, fontWeight: 500 }}>
                                        {exp.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
