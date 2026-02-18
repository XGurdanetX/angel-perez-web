'use client';

import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Services from '@/components/Services';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Cart from '@/components/Cart';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main style={{ background: '#020617', color: '#f1f5f9', overflowX: 'hidden', minHeight: '100vh' }}>
      {/* Navbar fijo — ocupa var(--header-h) = 80px */}
      <Navbar />
      {/* Cart drawer (overlay) */}
      <Cart />

      {/* Compensación del header fijo */}
      <div style={{ paddingTop: '80px' }}>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Franja de cita corporativa */}
        <div style={{
          background: '#1e293b',
          borderTop: '1px solid rgba(148,163,184,0.1)',
          borderBottom: '1px solid rgba(148,163,184,0.1)',
          padding: '64px 0',
          textAlign: 'center',
          position: 'relative',
          zIndex: 20,
        }}>
          <div className="container">
            <p style={{
              fontSize: 'clamp(18px, 2.5vw, 28px)',
              fontWeight: 900,
              fontStyle: 'italic',
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              color: '#cbd5e1',
              maxWidth: '900px',
              margin: '0 auto',
              lineHeight: 1.4,
            }}>
              "Transformamos la complejidad tecnológica en{' '}
              <span style={{
                color: '#020617',
                background: '#ffffff',
                padding: '2px 12px',
                borderRadius: '4px',
                display: 'inline-block',
                transform: 'rotate(-1.5deg)',
                boxShadow: '0 0 20px rgba(255,255,255,0.3)',
              }}>
                ventaja competitiva
              </span>{' '}
              para tu negocio."
            </p>
          </div>
        </div>

        {/* 3. Servicios */}
        <Services />

        {/* 4. Sobre mí */}
        <About />

        {/* 5. Stack tecnológico */}
        <TechStack />

        {/* 6. Experiencia */}
        <Experience />

        {/* 7. Contacto */}
        <Contact />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
