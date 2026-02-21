import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer style={{
      position: 'relative',
      zIndex: 1,
      padding: '4rem 2rem 2rem',
      borderTop: '1px solid var(--border-subtle)',
      maxWidth: '1200px',
      margin: '4rem auto 0',
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '1rem',
      }}>
        <div>
          <div style={{
            fontSize: '1.1rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: '6px',
          }}>
            <span style={{
              background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-magenta))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              BeverageMap
            </span>
          </div>
          <p style={{
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            maxWidth: '300px',
            lineHeight: 1.5,
          }}>
            An interactive exploration of the non-alcoholic beverage industry ownership landscape.
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '24px',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
        }}>
          <span>Data for educational purposes</span>
          <span>·</span>
          <span>Figures are approximate</span>
        </div>
      </div>

      <div style={{
        marginTop: '2rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--border-subtle)',
        textAlign: 'center',
        fontSize: '0.72rem',
        color: 'var(--text-muted)',
      }}>
        Market data is estimated and sourced from public filings and industry reports. Not financial advice.
      </div>
    </footer>
  );
}
