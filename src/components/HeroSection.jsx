import { motion } from 'framer-motion';

export default function HeroSection({ onExplore }) {
  return (
    <section style={{
      position: 'relative',
      zIndex: 1,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center',
    }}>
      {/* Decorative ring */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          border: '1px solid rgba(0, 240, 255, 0.08)',
          animation: 'rotate-slow 60s linear infinite',
        }}
      />
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: 'easeOut', delay: 0.2 }}
        style={{
          position: 'absolute',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          border: '1px solid rgba(255, 0, 229, 0.05)',
          animation: 'rotate-slow 90s linear infinite reverse',
        }}
      />

      {/* Tag */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 20px',
          borderRadius: '100px',
          background: 'rgba(0, 240, 255, 0.06)',
          border: '1px solid rgba(0, 240, 255, 0.15)',
          marginBottom: '2rem',
          fontSize: '0.85rem',
          color: 'var(--neon-cyan)',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}
      >
        <span style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: 'var(--neon-cyan)',
          boxShadow: '0 0 10px var(--neon-cyan)',
        }} />
        Interactive Beverage Explorer
      </motion.div>

      {/* Main heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          maxWidth: '800px',
          marginBottom: '1.5rem',
        }}
      >
        <span style={{ color: 'var(--text-primary)' }}>Who Owns Your </span>
        <span style={{
          background: 'linear-gradient(135deg, #00f0ff, #ff00e5, #00ff88)',
          backgroundSize: '200% 200%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          animation: 'gradient-shift 4s ease infinite',
        }}>
          Favorite Drink?
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        style={{
          fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          lineHeight: 1.6,
          marginBottom: '3rem',
        }}
      >
        Explore the corporations behind every soda, sparkling water, energy drink, and sports beverage.
        Tap any company to reveal its full ownership network, financials, and market position.
      </motion.p>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0, 240, 255, 0.3)' }}
        whileTap={{ scale: 0.97 }}
        onClick={onExplore}
        style={{
          padding: '16px 48px',
          fontSize: '1rem',
          fontWeight: 600,
          letterSpacing: '0.02em',
          color: '#0a0a0f',
          background: 'linear-gradient(135deg, var(--neon-cyan), #00ccdd)',
          border: 'none',
          borderRadius: 'var(--radius-xl)',
          cursor: 'pointer',
          boxShadow: '0 0 20px rgba(0, 240, 255, 0.2)',
          fontFamily: 'inherit',
        }}
      >
        Explore the Map
      </motion.button>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '20px',
            height: '30px',
            border: '2px solid var(--text-muted)',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px',
          }}
        >
          <div style={{
            width: '3px',
            height: '6px',
            background: 'var(--text-muted)',
            borderRadius: '2px',
          }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
