'use client';

import React from 'react';
import { motion } from 'framer-motion';

const SKILLS = [
    { category: 'Servidores', color: '#38bdf8', items: ['Windows Server', 'Linux', 'Active Directory', 'Hyper-V'] },
    { category: 'Cloud & DevOps', color: '#34d399', items: ['AWS EC2/S3', 'Docker', 'CI/CD', 'Terraform'] },
    { category: 'Redes & Seguridad', color: '#f472b6', items: ['Cisco/Mikrotik', 'VPN/Firewall', 'Zero Trust', 'VLAN'] },
    { category: 'Bases de Datos', color: '#fb923c', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Backup/Recovery'] },
];

const TechStack = () => {
    return (
        <section
            style={{ background: '#0f172a', padding: '100px 0', position: 'relative', overflow: 'hidden' }}
        >
            {/* Decoración de fondo */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(56,189,248,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(239,68,68,0.04) 0%, transparent 50%)',
                pointerEvents: 'none',
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                {/* Encabezado */}
                <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <span style={{
                        display: 'block', fontSize: '11px', fontWeight: 700,
                        textTransform: 'uppercase', letterSpacing: '0.3em',
                        color: 'var(--blue)', marginBottom: '16px',
                    }}>
                        Tecnologías Dominadas
                    </span>
                    <h2 style={{
                        fontWeight: 900, textTransform: 'uppercase',
                        fontSize: 'clamp(30px, 4vw, 48px)',
                        letterSpacing: '-0.04em', color: '#ffffff',
                    }}>
                        <span style={{
                            background: 'linear-gradient(135deg, #ffffff, #94a3b8)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>
                            STACK
                        </span>{' '}
                        <span style={{ color: 'var(--red)' }}>TECNOLÓGICO</span>
                    </h2>
                    <div style={{
                        width: '64px', height: '2px', margin: '20px auto 0',
                        background: 'linear-gradient(90deg, transparent, var(--blue), transparent)',
                    }} />
                </div>

                {/* Grid de skills */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '24px',
                }}>
                    {SKILLS.map((group, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            style={{
                                background: 'rgba(30,41,59,0.5)',
                                border: '1px solid rgba(148,163,184,0.07)',
                                borderRadius: '14px',
                                padding: '28px 24px',
                                backdropFilter: 'blur(8px)',
                                transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
                                cursor: 'default',
                            }}
                            whileHover={{
                                y: -4,
                                borderColor: `${group.color}40`,
                                boxShadow: `0 0 30px ${group.color}15`,
                            }}
                        >
                            {/* Categoría */}
                            <div style={{ marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.06)', position: 'relative' }}>
                                <h3 style={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '15px', color: '#ffffff', letterSpacing: '0.03em' }}>
                                    {group.category}
                                </h3>
                                <div style={{
                                    position: 'absolute', bottom: '-1px', left: 0,
                                    width: '40%', height: '2px',
                                    background: group.color,
                                }} />
                            </div>

                            {/* Items */}
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {group.items.map((item, j) => (
                                    <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600, color: '#94a3b8' }}>
                                        <span style={{
                                            width: '6px', height: '6px', borderRadius: '50%',
                                            background: group.color,
                                            boxShadow: `0 0 6px ${group.color}`,
                                            flexShrink: 0,
                                        }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
