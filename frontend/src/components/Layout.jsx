import React from 'react';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <div className="glow-container">
        <div className="glow-circle glow-1"></div>
        <div className="glow-circle glow-2"></div>
      </div>
      
      <header className="main-header container" style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 className="logo-text" style={{ fontSize: '3.5rem', fontWeight: 700, letterSpacing: '-1px' }}>
          AI<span style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Services</span>Hub
        </h1>
        <p className="subtitle" style={{ color: 'var(--text-dim)', fontSize: '1.2rem', maxWidth: '600px', margin: '10px auto', fontWeight: 300 }}>
          Experience the next generation of artificial intelligence through our integrated services.
        </p>
      </header>

      <main>{children}</main>

      <footer className="main-footer container" style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid var(--card-border)', color: 'var(--text-dim)', textAlign: 'center', fontSize: '0.9rem' }}>
        <p>&copy; 2026 AI Services Hub. Powered by Transformers.</p>
      </footer>
    </div>
  );
};

export default Layout;
