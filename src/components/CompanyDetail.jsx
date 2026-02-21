import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  AreaChart, Area,
} from 'recharts';
import { overallMarketShare } from '../data/beverageData';

const StatBox = ({ label, value, accent }) => (
  <div style={{
    padding: '16px',
    borderRadius: 'var(--radius-md)',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid var(--border-subtle)',
    flex: '1 1 140px',
    minWidth: '140px',
  }}>
    <div style={{
      fontSize: '0.7rem',
      color: 'var(--text-muted)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginBottom: '6px',
    }}>{label}</div>
    <div style={{
      fontSize: '1.15rem',
      fontWeight: 700,
      fontFamily: "'JetBrains Mono', monospace",
      color: accent || 'var(--text-primary)',
    }}>{value || '—'}</div>
  </div>
);

const SectionTitle = ({ children }) => (
  <h3 style={{
    fontSize: '0.8rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--text-secondary)',
    marginBottom: '16px',
    marginTop: '28px',
  }}>{children}</h3>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(22, 22, 30, 0.95)',
      border: '1px solid var(--border-active)',
      borderRadius: '8px',
      padding: '10px 14px',
      fontSize: '0.8rem',
    }}>
      <div style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || 'var(--text-primary)', fontWeight: 600 }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

export default function CompanyDetail({ company, onClose }) {
  if (!company) return null;

  const pieData = overallMarketShare.map((item) => ({
    ...item,
    fill: item.name.includes(company.name.split(' ')[0]) || item.name.includes(company.name.split(' ').pop())
      ? company.accentColor
      : item.color,
  }));

  // Highlight the selected company in market share
  const highlightedPie = overallMarketShare.map((item) => {
    const isMatch = item.name === company.name ||
      company.name.toLowerCase().includes(item.name.toLowerCase()) ||
      item.name.toLowerCase().includes(company.name.split(' ')[0].toLowerCase());
    return { ...item, opacity: isMatch ? 1 : 0.4 };
  });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: '960px',
            maxHeight: '90vh',
            overflowY: 'auto',
            borderRadius: 'var(--radius-xl)',
            background: 'var(--bg-secondary)',
            border: `1px solid ${company.accentColor}25`,
            boxShadow: `0 0 80px ${company.accentColor}10, 0 25px 50px rgba(0,0,0,0.5)`,
          }}
        >
          {/* Header */}
          <div style={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            padding: '24px 32px',
            background: 'rgba(17, 17, 24, 0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: `linear-gradient(135deg, ${company.color}, ${company.accentColor})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 20px ${company.accentColor}30`,
              }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                  {company.name.charAt(0)}
                </span>
              </div>
              <div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                  {company.name}
                </h2>
                <span style={{
                  fontSize: '0.8rem',
                  color: company.accentColor,
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  {company.isPublic ? `${company.exchange}: ${company.ticker}` : 'Privately Held'}
                  {' · '}Est. {company.founded}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                border: '1px solid var(--border-subtle)',
                background: 'transparent',
                color: 'var(--text-secondary)',
                fontSize: '1.2rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'inherit',
              }}
            >
              ✕
            </button>
          </div>

          {/* Content */}
          <div style={{ padding: '24px 32px 40px' }}>
            {/* Description */}
            <p style={{
              fontSize: '0.95rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              maxWidth: '700px',
            }}>
              {company.description}
            </p>

            {/* Key Stats Grid */}
            <SectionTitle>Financial Overview</SectionTitle>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
            }}>
              <StatBox label="Valuation / Market Cap" value={company.estimatedValuation} accent={company.accentColor} />
              <StatBox label="Annual Revenue" value={company.revenue} />
              <StatBox label="Market Share" value={`${company.marketSharePercent}%`} accent={company.accentColor} />
              <StatBox label="Employees" value={company.employees} />
              {company.isPublic && (
                <>
                  <StatBox label="IPO Year" value={company.ipoYear} />
                  <StatBox label="IPO Price / Share" value={company.ipoPrice ? `$${company.ipoPrice.toFixed(2)}` : '—'} />
                  <StatBox label="Current Price / Share" value={company.currentStockPrice ? `$${company.currentStockPrice.toFixed(2)}` : '—'} accent="var(--neon-green)" />
                  <StatBox
                    label="Growth Since IPO"
                    value={
                      company.ipoPrice && company.currentStockPrice
                        ? `${((company.currentStockPrice / company.ipoPrice - 1) * 100).toFixed(0)}%`
                        : '—'
                    }
                    accent="var(--neon-green)"
                  />
                </>
              )}
            </div>

            {/* Funding Rounds (for private companies) */}
            {company.fundingRounds.length > 0 && (
              <>
                <SectionTitle>Funding Rounds</SectionTitle>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {company.fundingRounds.map((round, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '14px 18px',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{round.round}</span>
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          marginLeft: '10px',
                        }}>
                          {round.year}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{
                          fontWeight: 700,
                          fontFamily: "'JetBrains Mono', monospace",
                          color: company.accentColor,
                          fontSize: '0.95rem',
                        }}>
                          {round.amount}
                        </span>
                        {round.investor && (
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                            {round.investor}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {/* Acquisitions */}
            {company.acquisitions.length > 0 && (
              <>
                <SectionTitle>Acquisitions</SectionTitle>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {company.acquisitions.map((acq, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '14px 18px',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{acq.name}</span>
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          marginLeft: '10px',
                        }}>
                          {acq.year}
                        </span>
                      </div>
                      <span style={{
                        fontWeight: 700,
                        fontFamily: "'JetBrains Mono', monospace",
                        color: 'var(--neon-orange)',
                        fontSize: '0.9rem',
                      }}>
                        {acq.amount}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {/* Charts Row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '20px',
              marginTop: '28px',
            }}>
              {/* Brand Growth Bar Chart */}
              <div style={{
                padding: '20px',
                borderRadius: 'var(--radius-lg)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-subtle)',
              }}>
                <h4 style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--text-secondary)',
                  marginBottom: '16px',
                }}>
                  Brands / Companies Over Time
                </h4>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={company.brandsOverTime}>
                    <defs>
                      <linearGradient id={`grad-${company.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={company.accentColor} stopOpacity={0.3} />
                        <stop offset="100%" stopColor={company.accentColor} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="year"
                      stroke="#55556a"
                      tick={{ fontSize: 11, fill: '#55556a' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      stroke="#55556a"
                      tick={{ fontSize: 11, fill: '#55556a' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="count"
                      name="Brands"
                      stroke={company.accentColor}
                      fill={`url(#grad-${company.id})`}
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Market Share Pie */}
              <div style={{
                padding: '20px',
                borderRadius: 'var(--radius-lg)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-subtle)',
              }}>
                <h4 style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--text-secondary)',
                  marginBottom: '16px',
                }}>
                  Non-Alcoholic Beverage Market Share
                </h4>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={highlightedPie}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                      animationBegin={200}
                      animationDuration={800}
                    >
                      {highlightedPie.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={entry.color}
                          opacity={entry.opacity}
                          stroke="transparent"
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{
                  textAlign: 'center',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  marginTop: '-8px',
                }}>
                  <span style={{ color: company.accentColor, fontWeight: 700 }}>
                    {company.marketSharePercent}%
                  </span> market share
                </div>
              </div>
            </div>

            {/* All Brands */}
            <SectionTitle>Brand Portfolio ({company.brands.length} brands)</SectionTitle>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '8px',
            }}>
              {company.brands.map((brand, i) => (
                <motion.div
                  key={brand.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i }}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{brand.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Since {brand.year}
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.65rem',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    background: `${company.accentColor}12`,
                    color: company.accentColor,
                    whiteSpace: 'nowrap',
                    fontWeight: 500,
                  }}>
                    {brand.category}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Key Facts */}
            <SectionTitle>Key Facts</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {company.keyFacts.map((fact, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(255, 255, 255, 0.015)',
                  }}
                >
                  <span style={{
                    color: company.accentColor,
                    fontSize: '0.9rem',
                    marginTop: '1px',
                  }}>
                    ›
                  </span>
                  <span style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}>
                    {fact}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
