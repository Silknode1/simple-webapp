import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import VideoBackground from './components/VideoBackground';
import HeroSection from './components/HeroSection';
import MarketOverview from './components/MarketOverview';
import BrandFlow from './components/BrandFlow';
import ExplorerGrid from './components/ExplorerGrid';
import CompanyDetail from './components/CompanyDetail';
import Footer from './components/Footer';

export default function App() {
  const [detailCompany, setDetailCompany] = useState(null);
  const explorerRef = useRef(null);

  const scrollToExplorer = useCallback(() => {
    explorerRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleSelectFromFlow = useCallback((company) => {
    setDetailCompany(company);
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Animated canvas background */}
      <VideoBackground />

      {/* Navigation bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(10, 10, 15, 0.7)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{
          fontSize: '1.1rem',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-magenta))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#fff' }}>B</span>
          </div>
          <span style={{
            background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-magenta))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            BeverageMap
          </span>
        </div>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <button
            onClick={() => {
              const el = document.getElementById('market-overview');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
              padding: '6px 0',
            }}
          >
            Market
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('constellation');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
              padding: '6px 0',
            }}
          >
            Network
          </button>
          <button
            onClick={scrollToExplorer}
            style={{
              padding: '8px 20px',
              borderRadius: '100px',
              border: '1px solid var(--neon-cyan)',
              background: 'rgba(0, 240, 255, 0.06)',
              color: 'var(--neon-cyan)',
              fontSize: '0.82rem',
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Explore
          </button>
        </div>
      </motion.nav>

      {/* Hero */}
      <HeroSection onExplore={scrollToExplorer} />

      {/* Market Overview */}
      <div id="market-overview">
        <MarketOverview />
      </div>

      {/* Brand constellation diagram */}
      <div id="constellation">
        <BrandFlow onSelectCompany={handleSelectFromFlow} />
      </div>

      {/* Explorer Grid */}
      <div ref={explorerRef}>
        <ExplorerGrid />
      </div>

      {/* Footer */}
      <Footer />

      {/* Detail modal from constellation */}
      {detailCompany && (
        <CompanyDetail
          company={detailCompany}
          onClose={() => setDetailCompany(null)}
        />
      )}
    </div>
  );
}
