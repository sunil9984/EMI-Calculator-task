import React, { useState } from 'react';

export default function DonutChart({ principal, interest, formatCurrency }) {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  const total = principal + interest;
  const principalPercentage = total > 0 ? (principal / total) * 100 : 50;
  const interestPercentage = total > 0 ? (interest / total) * 100 : 50;

  const radius = 70;
  const circumference = 2 * Math.PI * radius; // ~439.82297

  const principalStroke = (principalPercentage / 100) * circumference;
  const interestStroke = (interestPercentage / 100) * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className="chart-box" style={{ position: 'relative', width: '220px', height: '220px' }}>
        <svg width="220" height="220" viewBox="0 0 200 200" className="donut-svg">
         
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="transparent"
            strokeWidth="10"
            className="donut-ring"
          />

          
          {principal > 0 && (
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="transparent"
              stroke="var(--primary)"
              strokeWidth={hoveredSlice === 'principal' ? '14' : '10'}
              strokeDasharray={`${principalStroke} ${circumference}`}
              strokeDashoffset="0"
              className="donut-segment"
              onMouseEnter={() => setHoveredSlice('principal')}
              onMouseLeave={() => setHoveredSlice(null)}
              style={{ transformOrigin: 'center', transition: 'stroke-width 0.2s, stroke 0.2s' }}
            />
          )}

          
          {interest > 0 && (
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="transparent"
              stroke="var(--accent)"
              strokeWidth={hoveredSlice === 'interest' ? '14' : '10'}
              strokeDasharray={`${interestStroke} ${circumference}`}
              strokeDashoffset={`-${principalStroke}`}
              className="donut-segment"
              onMouseEnter={() => setHoveredSlice('interest')}
              onMouseLeave={() => setHoveredSlice(null)}
              style={{ transformOrigin: 'center', transition: 'stroke-width 0.2s, stroke 0.2s' }}
            />
          )}
        </svg>

       
        <div className="chart-center-text" style={{ width: '100%', height: '100%', top: 0, left: 0 }}>
          <span className="chart-center-label">
            {hoveredSlice === 'principal'
              ? 'Principal'
              : hoveredSlice === 'interest'
              ? 'Total Interest'
              : 'Total Payable'}
          </span>
          <span className="chart-center-val">
            {hoveredSlice === 'principal'
              ? formatCurrency(principal)
              : hoveredSlice === 'interest'
              ? formatCurrency(interest)
              : formatCurrency(total)}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem', fontWeight: 600 }}>
            {hoveredSlice === 'principal'
              ? `${principalPercentage.toFixed(1)}%`
              : hoveredSlice === 'interest'
              ? `${interestPercentage.toFixed(1)}%`
              : '100%'}
          </span>
        </div>
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--primary)' }}></div>
          <span>Principal ({principalPercentage.toFixed(0)}%)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ backgroundColor: 'var(--accent)' }}></div>
          <span>Interest ({interestPercentage.toFixed(0)}%)</span>
        </div>
      </div>
    </div>
  );
}
