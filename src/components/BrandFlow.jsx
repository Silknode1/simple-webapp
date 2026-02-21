import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { beverageCompanies } from '../data/beverageData';

// Interactive radial/tree diagram showing parent companies and their brands
export default function BrandFlow({ onSelectCompany }) {
  const [hoveredCompany, setHoveredCompany] = useState(null);
  const [expandedCompany, setExpandedCompany] = useState(null);
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 900, height: 600 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({
          width: Math.min(rect.width, 1200),
          height: Math.max(500, Math.min(rect.width * 0.55, 700)),
        });
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const { width, height } = dimensions;
  const centerX = width / 2;
  const centerY = height / 2;

  // Position companies in an elliptical layout
  const companyPositions = beverageCompanies.map((company, i) => {
    const angle = (i / beverageCompanies.length) * Math.PI * 2 - Math.PI / 2;
    const radiusX = width * 0.35;
    const radiusY = height * 0.35;
    return {
      ...company,
      x: centerX + Math.cos(angle) * radiusX,
      y: centerY + Math.sin(angle) * radiusY,
      angle,
    };
  });

  const handleCompanyClick = useCallback((company) => {
    if (expandedCompany?.id === company.id) {
      setExpandedCompany(null);
    } else {
      setExpandedCompany(company);
    }
  }, [expandedCompany]);

  return (
    <section style={{
      position: 'relative',
      zIndex: 1,
      padding: '4rem 1rem',
      maxWidth: '1400px',
      margin: '0 auto',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '2rem' }}
      >
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          color: 'var(--neon-green)',
          display: 'block',
          marginBottom: '12px',
        }}>
          Brand Constellation
        </span>
        <h2 style={{
          fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          marginBottom: '12px',
        }}>
          The Ownership Network
        </h2>
        <p style={{
          fontSize: '1rem',
          color: 'var(--text-secondary)',
          maxWidth: '500px',
          margin: '0 auto',
        }}>
          Hover over a corporation to see its brand connections. Click to explore details.
        </p>
      </motion.div>

      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          borderRadius: 'var(--radius-xl)',
          background: 'rgba(10, 10, 15, 0.5)',
          border: '1px solid var(--border-subtle)',
          overflow: 'hidden',
        }}
      >
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ display: 'block', width: '100%', height: 'auto' }}
        >
          <defs>
            {companyPositions.map((company) => (
              <radialGradient key={`glow-${company.id}`} id={`glow-${company.id}`}>
                <stop offset="0%" stopColor={company.accentColor} stopOpacity="0.3" />
                <stop offset="100%" stopColor={company.accentColor} stopOpacity="0" />
              </radialGradient>
            ))}
          </defs>

          {/* Connection lines from center */}
          {companyPositions.map((company) => (
            <line
              key={`line-${company.id}`}
              x1={centerX}
              y1={centerY}
              x2={company.x}
              y2={company.y}
              stroke={hoveredCompany === company.id ? company.accentColor : 'rgba(255,255,255,0.04)'}
              strokeWidth={hoveredCompany === company.id ? 2 : 1}
              strokeDasharray={hoveredCompany === company.id ? 'none' : '4 4'}
              style={{ transition: 'all 0.4s ease' }}
            />
          ))}

          {/* Brand nodes when expanded/hovered */}
          {companyPositions.map((company) => {
            if (hoveredCompany !== company.id && expandedCompany?.id !== company.id) return null;
            const brandCount = Math.min(company.brands.length, 8);
            return company.brands.slice(0, brandCount).map((brand, bi) => {
              const brandAngle = company.angle + ((bi - brandCount / 2) * 0.15);
              const brandRadius = 70;
              const bx = company.x + Math.cos(brandAngle) * brandRadius;
              const by = company.y + Math.sin(brandAngle) * brandRadius;
              return (
                <g key={`brand-${company.id}-${bi}`}>
                  <line
                    x1={company.x}
                    y1={company.y}
                    x2={bx}
                    y2={by}
                    stroke={company.accentColor}
                    strokeWidth={1}
                    strokeOpacity={0.3}
                  />
                  <circle
                    cx={bx}
                    cy={by}
                    r={4}
                    fill={company.accentColor}
                    fillOpacity={0.6}
                  />
                  <text
                    x={bx}
                    y={by - 8}
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize={9}
                    fontFamily="Inter, sans-serif"
                  >
                    {brand.name}
                  </text>
                </g>
              );
            });
          })}

          {/* Center node */}
          <circle
            cx={centerX}
            cy={centerY}
            r={30}
            fill="rgba(0, 240, 255, 0.05)"
            stroke="rgba(0, 240, 255, 0.2)"
            strokeWidth={1}
          />
          <text
            x={centerX}
            y={centerY - 6}
            textAnchor="middle"
            fill="var(--neon-cyan)"
            fontSize={9}
            fontFamily="Inter, sans-serif"
            fontWeight={600}
          >
            BEVERAGE
          </text>
          <text
            x={centerX}
            y={centerY + 8}
            textAnchor="middle"
            fill="var(--neon-cyan)"
            fontSize={9}
            fontFamily="Inter, sans-serif"
            fontWeight={600}
          >
            INDUSTRY
          </text>

          {/* Company nodes */}
          {companyPositions.map((company, i) => {
            const isHovered = hoveredCompany === company.id;
            const isExpanded = expandedCompany?.id === company.id;
            const nodeRadius = isHovered || isExpanded ? 28 : 22;

            return (
              <g
                key={company.id}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredCompany(company.id)}
                onMouseLeave={() => setHoveredCompany(null)}
                onClick={() => {
                  handleCompanyClick(company);
                  onSelectCompany(company);
                }}
              >
                {/* Glow */}
                {(isHovered || isExpanded) && (
                  <circle
                    cx={company.x}
                    cy={company.y}
                    r={nodeRadius * 2.5}
                    fill={`url(#glow-${company.id})`}
                  />
                )}

                {/* Node circle */}
                <circle
                  cx={company.x}
                  cy={company.y}
                  r={nodeRadius}
                  fill={isHovered || isExpanded ? company.color : 'var(--bg-card)'}
                  stroke={company.accentColor}
                  strokeWidth={isHovered || isExpanded ? 2 : 1}
                  strokeOpacity={isHovered || isExpanded ? 0.8 : 0.3}
                  style={{ transition: 'all 0.3s ease' }}
                />

                {/* Company initial */}
                <text
                  x={company.x}
                  y={company.y + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#fff"
                  fontSize={isHovered || isExpanded ? 12 : 10}
                  fontWeight={700}
                  fontFamily="Inter, sans-serif"
                  style={{ transition: 'font-size 0.3s ease', pointerEvents: 'none' }}
                >
                  {company.name.split(' ').map(w => w[0]).join('').slice(0, 3)}
                </text>

                {/* Label */}
                <text
                  x={company.x}
                  y={company.y + nodeRadius + 16}
                  textAnchor="middle"
                  fill={isHovered || isExpanded ? 'var(--text-primary)' : 'var(--text-secondary)'}
                  fontSize={11}
                  fontWeight={isHovered || isExpanded ? 600 : 400}
                  fontFamily="Inter, sans-serif"
                  style={{ transition: 'all 0.3s ease', pointerEvents: 'none' }}
                >
                  {company.name.length > 18 ? company.name.slice(0, 16) + '…' : company.name}
                </text>

                {/* Market share label */}
                <text
                  x={company.x}
                  y={company.y + nodeRadius + 30}
                  textAnchor="middle"
                  fill={company.accentColor}
                  fontSize={10}
                  fontFamily="'JetBrains Mono', monospace"
                  fontWeight={500}
                  style={{ pointerEvents: 'none' }}
                >
                  {company.marketSharePercent}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
