import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { overallMarketShare } from '../data/beverageData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(22, 22, 30, 0.95)',
      border: '1px solid var(--border-active)',
      borderRadius: '8px',
      padding: '10px 14px',
      fontSize: '0.8rem',
    }}>
      <div style={{ fontWeight: 600, color: payload[0].payload.color }}>
        {payload[0].name}
      </div>
      <div style={{ color: 'var(--text-secondary)', marginTop: '2px' }}>
        {payload[0].value}% market share
      </div>
    </div>
  );
};

export default function MarketOverview() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div style={{
        textAlign: 'center',
        marginBottom: '3rem',
      }}>
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          color: 'var(--neon-magenta)',
          display: 'block',
          marginBottom: '12px',
        }}>
          Industry Snapshot
        </span>
        <h2 style={{
          fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
        }}>
          Global Non-Alcoholic Beverage Market
        </h2>
        <p style={{
          fontSize: '1rem',
          color: 'var(--text-secondary)',
          marginTop: '12px',
          maxWidth: '500px',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}>
          A $1.6 trillion industry dominated by a handful of mega-corporations
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        alignItems: 'center',
      }}>
        {/* Pie Chart */}
        <div style={{
          padding: '32px',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
        }}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={overallMarketShare}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={120}
                paddingAngle={2}
                dataKey="value"
                animationBegin={0}
                animationDuration={1200}
              >
                {overallMarketShare.map((entry, index) => (
                  <Cell key={index} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend list */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}>
          {overallMarketShare.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 16px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '3px',
                background: item.color,
                flexShrink: 0,
              }} />
              <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 500 }}>
                {item.name}
              </span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.85rem',
                fontWeight: 600,
                color: item.color,
              }}>
                {item.value}%
              </span>
              {/* Bar visualization */}
              <div style={{
                width: '80px',
                height: '4px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '2px',
                overflow: 'hidden',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(item.value / 20) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.05 }}
                  style={{
                    height: '100%',
                    background: item.color,
                    borderRadius: '2px',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
