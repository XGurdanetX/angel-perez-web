'use client';

import React from 'react';
import { ShoppingCart, Menu, X, Calendar } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Contacto', href: '#contacto' },
];

const Navbar = () => {
    const { cart, setIsOpen } = useCart();
    const [menuOpen, setMenuOpen] = React.useState(false);

    // Cierra el menú al hacer scroll
    React.useEffect(() => {
        const handleScroll = () => { if (menuOpen) setMenuOpen(false); };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [menuOpen]);

    const handleNavClick = (href: string) => {
        setMenuOpen(false);
        // Scroll suave con offset del header
        const target = document.querySelector(href);
        if (target) {
            const top = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <nav className="header-stx">
            <div className="container flex items-center justify-between" style={{ height: '100%' }}>

                {/* ── Logo ── */}
                <a href="#inicio" onClick={(e) => { e.preventDefault(); handleNavClick('#inicio'); }}
                    style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, cursor: 'pointer', textDecoration: 'none' }}>
                    <span style={{ fontSize: '22px', fontWeight: 900, color: '#ffffff', textTransform: 'uppercase', fontStyle: 'italic', letterSpacing: '-0.03em' }}>
                        ANGEL PEREZ
                    </span>
                    <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '0.25em' }}>
                        Systems Engineer
                    </span>
                </a>

                {/* ── Desktop links ── */}
                <div className="hide-mobile flex items-center gap-8">
                    {NAV_LINKS.map(({ label, href }) => (
                        <a
                            key={href}
                            href={href}
                            className="nav-link"
                            onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                        >
                            {label}
                        </a>
                    ))}

                    <button className="btn-reserve" onClick={() => handleNavClick('#contacto')}>
                        <Calendar size={14} /> Reservar Cita
                    </button>

                    {/* Carrito */}
                    <button
                        onClick={() => setIsOpen(true)}
                        style={{ position: 'relative', padding: '8px', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--blue)' }}
                    >
                        <ShoppingCart size={20} />
                        {cart.length > 0 && (
                            <span style={{
                                position: 'absolute', top: '-2px', right: '-2px',
                                background: 'var(--red)', color: '#fff',
                                fontSize: '10px', fontWeight: 700,
                                width: '18px', height: '18px', borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                {cart.length}
                            </span>
                        )}
                    </button>
                </div>

                {/* ── Mobile toggle ── */}
                <div className="show-mobile">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        style={{ background: 'transparent', border: 'none', color: '#ffffff', cursor: 'pointer', padding: '8px' }}
                    >
                        {menuOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>
            </div>

            {/* ── Mobile dropdown ── */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: 'absolute', top: '80px', left: 0, right: 0,
                            background: '#0f172a',
                            borderBottom: '1px solid rgba(148,163,184,0.1)',
                            padding: '24px',
                            display: 'flex', flexDirection: 'column', gap: '4px',
                            zIndex: 999,
                        }}
                    >
                        {NAV_LINKS.map(({ label, href }) => (
                            <a
                                key={href}
                                href={href}
                                onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                                style={{
                                    display: 'block', padding: '14px 16px',
                                    fontWeight: 700, fontSize: '14px', textTransform: 'uppercase',
                                    letterSpacing: '0.08em', color: '#94a3b8',
                                    borderBottom: '1px solid rgba(148,163,184,0.05)',
                                    transition: 'color 0.2s',
                                }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
                            >
                                {label}
                            </a>
                        ))}
                        <button
                            className="btn-reserve"
                            style={{ marginTop: '16px', justifyContent: 'center' }}
                            onClick={() => handleNavClick('#contacto')}
                        >
                            <Calendar size={14} /> Reservar Cita
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
