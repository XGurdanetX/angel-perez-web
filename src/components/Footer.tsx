'use client';

import React from 'react';

const NAV_LINKS = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Contacto', href: '#contacto' },
];

const SERVICES_LIST = ['Consultoría IT', 'Cloud Architecture', 'Cybersecurity', 'SQL Management'];
const LEGAL_LIST = ['Privacidad de Datos', 'Términos de Servicio', 'SLA & Soporte'];

const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: (el as HTMLElement).getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
};

const Footer = () => {
    return (
        <footer style={{
            background: '#020617',
            borderTop: '1px solid rgba(148,163,184,0.07)',
            padding: '80px 0 40px',
            position: 'relative',
        }}>
            {/* Gradiente superior */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.3), transparent)',
            }} />

            <div className="container">
                {/* Grid principal */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '48px',
                    marginBottom: '64px',
                }}>

                    {/* ── Marca ── */}
                    <div style={{ gridColumn: 'span 2', minWidth: '200px' }}>
                        <h2 style={{
                            fontWeight: 900, fontStyle: 'italic', textTransform: 'uppercase',
                            fontSize: '36px', color: '#ffffff', letterSpacing: '-0.04em',
                            marginBottom: '6px',
                        }}>
                            ANGEL PEREZ
                        </h2>
                        <span style={{
                            fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.35em',
                            color: 'var(--red)', fontWeight: 700, display: 'block', marginBottom: '20px',
                        }}>
                            Systems Engineer & Consultant
                        </span>
                        <p style={{ fontSize: '14px', color: '#475569', fontWeight: 500, lineHeight: 1.7, maxWidth: '320px' }}>
                            Designed for Mission Critical Environments.<br />
                            Based in Chile, working globally.
                        </p>

                        {/* Redes sociales */}
                        <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
                            {[
                                { label: 'LN', href: 'https://linkedin.com', title: 'LinkedIn' },
                                { label: 'GH', href: 'https://github.com', title: 'GitHub' },
                                { label: 'WA', href: 'https://wa.me/56959499345', title: 'WhatsApp' },
                            ].map(({ label, href, title }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={title}
                                    style={{
                                        width: '36px', height: '36px',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid rgba(148,163,184,0.1)',
                                        borderRadius: '8px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '10px', fontWeight: 900, color: '#64748b',
                                        textDecoration: 'none', transition: 'all 0.25s',
                                    }}
                                    onMouseEnter={e => {
                                        (e.currentTarget as HTMLElement).style.background = 'var(--blue)';
                                        (e.currentTarget as HTMLElement).style.color = '#000000';
                                        (e.currentTarget as HTMLElement).style.borderColor = 'var(--blue)';
                                    }}
                                    onMouseLeave={e => {
                                        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                                        (e.currentTarget as HTMLElement).style.color = '#64748b';
                                        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148,163,184,0.1)';
                                    }}
                                >
                                    {label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* ── Navegación ── */}
                    <div>
                        <h4 style={{
                            fontSize: '11px', fontWeight: 900, textTransform: 'uppercase',
                            letterSpacing: '0.2em', color: '#ffffff',
                            paddingBottom: '10px', marginBottom: '20px',
                            borderBottom: '2px solid var(--blue)',
                            display: 'inline-block',
                        }}>
                            Navegación
                        </h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {NAV_LINKS.map(({ label, href }) => (
                                <li key={href}>
                                    <a
                                        href={href}
                                        onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                                        style={{
                                            fontSize: '13px', fontWeight: 700, textTransform: 'uppercase',
                                            letterSpacing: '0.05em', color: '#64748b',
                                            textDecoration: 'none', transition: 'color 0.2s, padding-left 0.2s',
                                            display: 'block',
                                        }}
                                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; (e.currentTarget as HTMLElement).style.paddingLeft = '6px'; }}
                                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#64748b'; (e.currentTarget as HTMLElement).style.paddingLeft = '0'; }}
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── Servicios ── */}
                    <div>
                        <h4 style={{
                            fontSize: '11px', fontWeight: 900, textTransform: 'uppercase',
                            letterSpacing: '0.2em', color: '#ffffff',
                            paddingBottom: '10px', marginBottom: '20px',
                            borderBottom: '2px solid var(--blue)',
                            display: 'inline-block',
                        }}>
                            Ecosistema
                        </h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {SERVICES_LIST.map(s => (
                                <li key={s}>
                                    <a
                                        href="#servicios"
                                        onClick={(e) => { e.preventDefault(); scrollTo('#servicios'); }}
                                        style={{
                                            fontSize: '13px', fontWeight: 700, textTransform: 'uppercase',
                                            letterSpacing: '0.05em', color: '#64748b',
                                            textDecoration: 'none', transition: 'color 0.2s, padding-left 0.2s',
                                            display: 'block',
                                        }}
                                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; (e.currentTarget as HTMLElement).style.paddingLeft = '6px'; }}
                                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#64748b'; (e.currentTarget as HTMLElement).style.paddingLeft = '0'; }}
                                    >
                                        {s}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── Legal ── */}
                    <div>
                        <h4 style={{
                            fontSize: '11px', fontWeight: 900, textTransform: 'uppercase',
                            letterSpacing: '0.2em', color: '#ffffff',
                            paddingBottom: '10px', marginBottom: '20px',
                            borderBottom: '2px solid var(--red)',
                            display: 'inline-block',
                        }}>
                            Legal
                        </h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {LEGAL_LIST.map(l => (
                                <li key={l}>
                                    <a
                                        href="#"
                                        style={{
                                            fontSize: '13px', fontWeight: 700, textTransform: 'uppercase',
                                            letterSpacing: '0.05em', color: '#64748b',
                                            textDecoration: 'none', transition: 'color 0.2s, padding-left 0.2s',
                                            display: 'block',
                                        }}
                                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--red)'; (e.currentTarget as HTMLElement).style.paddingLeft = '6px'; }}
                                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#64748b'; (e.currentTarget as HTMLElement).style.paddingLeft = '0'; }}
                                    >
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* ── Copyright ── */}
                <div style={{
                    paddingTop: '32px',
                    borderTop: '1px solid rgba(148,163,184,0.06)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    flexWrap: 'wrap', gap: '16px',
                }}>
                    <p style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#334155' }}>
                        © 2026 Angel Perez — TODOS LOS DERECHOS RESERVADOS
                    </p>
                    <p style={{ fontSize: '11px', color: '#1e293b', fontWeight: 600 }}>
                        Built with Next.js · Framer Motion · TypeScript
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
