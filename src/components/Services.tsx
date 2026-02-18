'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Server, Network, Shield, Cloud, Database, Cpu, ShoppingCart } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';

const SERVICES = [
    {
        id: 'srv-1',
        title: 'Consultoría TI Senior',
        description: 'Diagnóstico técnico integral para optimizar procesos y reducir costos operativos.',
        price: 350,
        icon: <Cpu size={28} color="#38bdf8" />,
    },
    {
        id: 'srv-2',
        title: 'Cloud Architect AWS',
        description: 'Diseño e implementación de arquitecturas escalables en la nube con alta disponibilidad.',
        price: 850,
        icon: <Cloud size={28} color="#38bdf8" />,
    },
    {
        id: 'srv-3',
        title: 'Admin. Server Pro',
        description: 'Gestión experta de servidores Linux y Windows, asegurando estabilidad 24/7.',
        price: 500,
        icon: <Server size={28} color="#38bdf8" />,
    },
    {
        id: 'srv-4',
        title: 'Auditoría Ciberseguridad',
        description: 'Análisis de vulnerabilidades y fortalecimiento de perímetros empresariales.',
        price: 1200,
        icon: <Shield size={28} color="#38bdf8" />,
    },
    {
        id: 'srv-5',
        title: 'Redes Corporativas',
        description: 'Diseño de redes L2/L3 con protocolos avanzados y seguridad integrada.',
        price: 650,
        icon: <Network size={28} color="#38bdf8" />,
    },
    {
        id: 'srv-6',
        title: 'Gestión SQL Server',
        description: 'Optimización de motores de base de datos para alta transaccionalidad.',
        price: 450,
        icon: <Database size={28} color="#38bdf8" />,
    },
];

const Services = () => {
    const { addToCart } = useCart();

    return (
        <section
            id="servicios"
            style={{ background: '#020617', padding: '100px 0', position: 'relative', overflow: 'hidden' }}
        >
            {/* Glow decorativo */}
            <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '500px', height: '500px',
                background: 'rgba(56,189,248,0.04)',
                borderRadius: '50%', filter: 'blur(100px)',
                pointerEvents: 'none',
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                {/* Encabezado */}
                <div style={{ textAlign: 'center', marginBottom: '72px' }}>
                    <span style={{
                        display: 'block', fontSize: '11px', fontWeight: 700,
                        textTransform: 'uppercase', letterSpacing: '0.4em',
                        color: 'var(--red)', marginBottom: '16px',
                    }}>
                        Nivel Corporativo
                    </span>
                    <h2 style={{
                        fontWeight: 900, textTransform: 'uppercase',
                        fontSize: 'clamp(32px, 5vw, 52px)',
                        lineHeight: 1, letterSpacing: '-0.04em', color: '#ffffff',
                        marginBottom: '20px',
                    }}>
                        SOLUCIONES{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #38bdf8, #67e8f9)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>
                            A MEDIDA
                        </span>
                    </h2>
                    <p style={{ fontSize: '16px', color: '#94a3b8', fontWeight: 500, maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
                        Seleccionamos lo mejor de nuestra experiencia para ofrecer servicios de élite a un precio competitivo.
                    </p>
                </div>

                {/* Grid de servicios */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '24px',
                }}>
                    {SERVICES.map((service, i) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            style={{
                                background: '#0f172a',
                                border: '1px solid rgba(148,163,184,0.07)',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative',
                                transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
                            }}
                            whileHover={{
                                y: -8,
                                borderColor: 'rgba(56,189,248,0.35)',
                                boxShadow: '0 20px 40px rgba(56,189,248,0.08)',
                            }}
                        >
                            {/* Línea inferior animada (siempre visible al hover via framer) */}
                            <div style={{
                                position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
                                background: 'linear-gradient(90deg, transparent, #38bdf8, transparent)',
                                opacity: 0,
                            }} />

                            {/* Contenido */}
                            <div style={{ padding: '32px 28px 0', flex: 1 }}>
                                {/* Ícono */}
                                <div style={{
                                    width: '52px', height: '52px',
                                    background: 'rgba(56,189,248,0.08)',
                                    border: '1px solid rgba(56,189,248,0.15)',
                                    borderRadius: '12px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: '20px',
                                }}>
                                    {service.icon}
                                </div>

                                <h3 style={{
                                    fontWeight: 900, textTransform: 'uppercase',
                                    fontSize: '18px', color: '#ffffff',
                                    letterSpacing: '-0.01em', marginBottom: '12px',
                                }}>
                                    {service.title}
                                </h3>
                                <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.7, fontWeight: 500, marginBottom: '24px' }}>
                                    {service.description}
                                </p>
                            </div>

                            {/* Footer de la card */}
                            <div style={{
                                padding: '16px 28px 24px',
                                borderTop: '1px solid rgba(255,255,255,0.04)',
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            }}>
                                <div>
                                    <span style={{ display: 'block', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#334155', marginBottom: '4px' }}>
                                        Inversión
                                    </span>
                                    <span style={{ fontSize: '26px', fontWeight: 900, color: '#ffffff' }}>
                                        ${service.price.toLocaleString()}
                                        <span style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}> USD</span>
                                    </span>
                                </div>

                                <button
                                    onClick={() => addToCart(service)}
                                    title="Agregar al carrito"
                                    style={{
                                        width: '42px', height: '42px', borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.06)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        cursor: 'pointer', color: '#94a3b8',
                                        transition: 'all 0.25s',
                                    }}
                                    onMouseEnter={e => {
                                        (e.currentTarget as HTMLElement).style.background = 'var(--red)';
                                        (e.currentTarget as HTMLElement).style.color = '#ffffff';
                                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--red)';
                                        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px rgba(239,68,68,0.4)';
                                        (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)';
                                    }}
                                    onMouseLeave={e => {
                                        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)';
                                        (e.currentTarget as HTMLElement).style.color = '#94a3b8';
                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)';
                                        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                                        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                                    }}
                                >
                                    <ShoppingCart size={17} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
