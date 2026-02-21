import { motion } from 'framer-motion';

export default function CompanyNode({ company, index, isSelected, onClick }) {
  const isActive = isSelected;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        position: 'relative',
        padding: '24px',
        borderRadius: 'var(--radius-lg)',
        background: isActive
          ? `linear-gradient(135deg, ${company.color}15, ${company.accentColor}10)`
          : 'var(--bg-card)',
        border: `1px solid ${isActive ? company.accentColor + '40' : 'var(--border-subtle)'}`,
        cursor: 'pointer',
        overflow: 'hidden',
        minHeight: '180px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Glow effect */}
      {isActive && (
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: `radial-gradient(circle at center, ${company.accentColor}08, transparent 60%)`,
          pointerEvents: 'none',
        }} />
      )}

      {/* Top section */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Color dot + ticker */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: `linear-gradient(135deg, ${company.color}, ${company.accentColor})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isActive ? `0 0 20px ${company.accentColor}40` : 'none',
            transition: 'box-shadow 0.4s ease',
          }}>
            <span style={{
              fontSize: '0.65rem',
              fontWeight: 700,
              color: '#fff',
              letterSpacing: '0.05em',
            }}>
              {company.name.charAt(0)}
            </span>
          </div>
          {company.ticker && (
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              fontFamily: "'JetBrains Mono', monospace",
              color: company.accentColor,
              background: `${company.accentColor}12`,
              padding: '4px 10px',
              borderRadius: '6px',
              letterSpacing: '0.05em',
            }}>
              {company.exchange ? `${company.ticker}` : 'PRIVATE'}
            </span>
          )}
          {!company.ticker && (
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              fontFamily: "'JetBrains Mono', monospace",
              color: 'var(--text-muted)',
              background: 'rgba(255,255,255,0.04)',
              padding: '4px 10px',
              borderRadius: '6px',
            }}>
              PRIVATE
            </span>
          )}
        </div>

        {/* Name */}
        <h3 style={{
          fontSize: '1.05rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.3,
          marginBottom: '6px',
        }}>
          {company.name}
        </h3>

        {/* Founded + HQ */}
        <p style={{
          fontSize: '0.78rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
        }}>
          Est. {company.founded} · {company.headquarters}
        </p>
      </div>

      {/* Bottom section - quick stats */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        gap: '12px',
        marginTop: '16px',
        flexWrap: 'wrap',
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}>
          <span style={{
            fontSize: '0.65rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>Brands</span>
          <span style={{
            fontSize: '1.1rem',
            fontWeight: 700,
            fontFamily: "'JetBrains Mono', monospace",
            color: company.accentColor,
          }}>
            {company.brands.length}
          </span>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}>
          <span style={{
            fontSize: '0.65rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>Market</span>
          <span style={{
            fontSize: '1.1rem',
            fontWeight: 700,
            fontFamily: "'JetBrains Mono', monospace",
            color: 'var(--text-primary)',
          }}>
            {company.marketSharePercent}%
          </span>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
        }}>
          <span style={{
            fontSize: '0.65rem',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>Val.</span>
          <span style={{
            fontSize: '1.1rem',
            fontWeight: 700,
            fontFamily: "'JetBrains Mono', monospace",
            color: 'var(--text-primary)',
          }}>
            {company.estimatedValuation}
          </span>
        </div>
      </div>

      {/* Brand preview pills */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4px',
        marginTop: '12px',
      }}>
        {company.brands.slice(0, 4).map((brand) => (
          <span
            key={brand.name}
            style={{
              fontSize: '0.65rem',
              padding: '3px 8px',
              borderRadius: '4px',
              background: 'rgba(255, 255, 255, 0.04)',
              color: 'var(--text-secondary)',
              whiteSpace: 'nowrap',
            }}
          >
            {brand.name}
          </span>
        ))}
        {company.brands.length > 4 && (
          <span style={{
            fontSize: '0.65rem',
            padding: '3px 8px',
            borderRadius: '4px',
            background: `${company.accentColor}12`,
            color: company.accentColor,
            whiteSpace: 'nowrap',
          }}>
            +{company.brands.length - 4} more
          </span>
        )}
      </div>
    </motion.div>
  );
}
