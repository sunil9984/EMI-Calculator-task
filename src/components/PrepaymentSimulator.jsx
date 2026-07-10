import React, { useState } from 'react';
import { Plus, Trash2, ShieldAlert, Sparkles, TrendingDown, Hourglass } from 'lucide-react';

export default function PrepaymentSimulator({
  loanAmount,
  interestRate,
  tenure,
  tenureType,
  extraMonthlyPayment,
  setExtraMonthlyPayment,
  extraYearlyPayment,
  setExtraYearlyPayment,
  oneTimePrepayments,
  setOneTimePrepayments,
  originalTotalInterest,
  originalTotalPayment,
  newTotalInterest,
  newTotalPayment,
  newTenureMonths,
  savedInterest,
  savedMonths,
  formatCurrency,
  currencySymbol
}) {
  const [otMonth, setOtMonth] = useState('');
  const [otAmount, setOtAmount] = useState('');

  const originalTenureMonths = tenureType === 'years' ? tenure * 12 : tenure;

  const handleAddOneTime = (e) => {
    e.preventDefault();
    const month = parseInt(otMonth);
    const amount = parseFloat(otAmount);

    if (isNaN(month) || isNaN(amount) || month < 1 || month > originalTenureMonths || amount <= 0) {
      alert(`Please enter a valid month (1 to ${originalTenureMonths}) and a positive amount.`);
      return;
    }

    setOneTimePrepayments([
      ...oneTimePrepayments,
      { id: Date.now(), month, amount }
    ].sort((a, b) => a.month - b.month));

    setOtMonth('');
    setOtAmount('');
  };

  const handleRemoveOneTime = (id) => {
    setOneTimePrepayments(oneTimePrepayments.filter(item => item.id !== id));
  };

  // Convert months to years + months format for display
  const formatMonthsToYears = (totalMonths) => {
    const years = Math.floor(totalMonths / 12);
    const months = Math.round(totalMonths % 12);
    if (years === 0) return `${months} Mo`;
    if (months === 0) return `${years} Yr`;
    return `${years} Yr ${months} Mo`;
  };

  return (
    <div className="simulator-layout">
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '-0.5rem' }}>
          <Sparkles size={20} style={{ color: 'var(--primary)' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Add Extra Payments</h3>
        </div>
        <div className="input-group">
          <div className="input-label-container">
            <span className="input-label">Extra Monthly Payment</span>
            <div className="numeric-input-wrapper">
              <span className="input-prefix">{currencySymbol}</span>
              <input
                type="number"
                className="numeric-input"
                value={extraMonthlyPayment || ''}
                onChange={(e) => setExtraMonthlyPayment(Number(e.target.value))}
                placeholder="0"
                min="0"
              />
            </div>
          </div>
          <div className="slider-container">
            <input
              type="range"
              className="range-slider"
              min="0"
              max={Math.round(loanAmount * 0.05)}
              step="500"
              value={extraMonthlyPayment}
              onChange={(e) => setExtraMonthlyPayment(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                  (extraMonthlyPayment / (loanAmount * 0.05)) * 100
                }%, var(--slider-track) ${(extraMonthlyPayment / (loanAmount * 0.05)) * 100}%, var(--slider-track) 100%)`
              }}
            />
          </div>
          <div className="slider-limits">
            <span>0</span>
            <span>{formatCurrency(Math.round(loanAmount * 0.05))} (5% of loan)</span>
          </div>
        </div>

        <div className="input-group">
          <div className="input-label-container">
            <span className="input-label">Extra Yearly Payment</span>
            <div className="numeric-input-wrapper">
              <span className="input-prefix">{currencySymbol}</span>
              <input
                type="number"
                className="numeric-input"
                value={extraYearlyPayment || ''}
                onChange={(e) => setExtraYearlyPayment(Number(e.target.value))}
                placeholder="0"
                min="0"
              />
            </div>
          </div>
          <div className="slider-container">
            <input
              type="range"
              className="range-slider"
              min="0"
              max={Math.round(loanAmount * 0.2)}
              step="5000"
              value={extraYearlyPayment}
              onChange={(e) => setExtraYearlyPayment(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                  (extraYearlyPayment / (loanAmount * 0.2)) * 100
                }%, var(--slider-track) ${(extraYearlyPayment / (loanAmount * 0.2)) * 100}%, var(--slider-track) 100%)`
              }}
            />
          </div>
          <div className="slider-limits">
            <span>0</span>
            <span>{formatCurrency(Math.round(loanAmount * 0.2))} (20% of loan)</span>
          </div>
        </div>

        {/* Add One-time Prepayment */}
        <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1.25rem' }}>
          <span className="input-label" style={{ display: 'block', marginBottom: '0.75rem' }}>
            One-time Prepayment
          </span>
          <form onSubmit={handleAddOneTime} style={{ display: 'flex', gap: '0.75rem' }}>
            <div className="numeric-input-wrapper" style={{ flex: 1, padding: '0.4rem 0.75rem' }}>
              <input
                type="number"
                className="numeric-input"
                value={otMonth}
                onChange={(e) => setOtMonth(e.target.value)}
                placeholder="Month #"
                min="1"
                max={originalTenureMonths}
                style={{ textAlign: 'left' }}
                required
              />
            </div>
            <div className="numeric-input-wrapper" style={{ flex: 1.5, padding: '0.4rem 0.75rem' }}>
              <span className="input-prefix">{currencySymbol}</span>
              <input
                type="number"
                className="numeric-input"
                value={otAmount}
                onChange={(e) => setOtAmount(e.target.value)}
                placeholder="Amount"
                min="1"
                required
              />
            </div>
            <button type="submit" className="btn-primary" style={{ padding: '0.5rem 0.75rem', borderRadius: '8px' }}>
              <Plus size={16} />
              Add
            </button>
          </form>
          {oneTimePrepayments.length > 0 && (
            <div className="prepayment-list">
              {oneTimePrepayments.map((item) => (
                <div className="prepayment-item" key={item.id}>
                  <div className="prepayment-item-details">
                    <span className="prepayment-item-title">{formatCurrency(item.amount)}</span>
                    <span className="prepayment-item-subtitle">Paid in Month {item.month}</span>
                  </div>
                  <button onClick={() => handleRemoveOneTime(item.id)} className="delete-btn">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="glass-card results-section simulation-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingDown size={20} style={{ color: 'var(--success)' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Simulation Summary</h3>
          </div>

          <div className="metric-cards-container">
            <div className="metric-card success-border">
              <span className="metric-title" style={{ color: 'var(--success)' }}>Total Interest Saved</span>
              <span className="metric-value" style={{ color: 'var(--success)' }}>{formatCurrency(savedInterest)}</span>
            </div>
            <div className="metric-card success-border">
              <span className="metric-title" style={{ color: 'var(--success)' }}>Tenure Reduced By</span>
              <span className="metric-value" style={{ color: 'var(--success)' }}>
                {savedMonths > 0 ? formatMonthsToYears(savedMonths) : '0 Mo'}
              </span>
            </div>
          </div>

          {savedMonths > 0 ? (
            <div
              style={{
                background: 'var(--success-light)',
                border: '1px solid rgba(52, 211, 153, 0.2)',
                borderRadius: 'var(--radius-sm)',
                padding: '1.25rem',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                lineHeight: '1.5',
                display: 'flex',
                gap: '0.75rem'
              }}
            >
              <div style={{ color: 'var(--success)', marginTop: '0.2rem' }}>
                <Sparkles size={18} />
              </div>
              <div>
                <strong>Incredible savings!</strong> By making these prepayments, your loan will be fully paid off in{' '}
                <span style={{ color: 'var(--success)', fontWeight: 700 }}>
                  {formatMonthsToYears(newTenureMonths)}
                </span>{' '}
                instead of the scheduled {formatMonthsToYears(originalTenureMonths)}. You will save a total of{' '}
                <span style={{ color: 'var(--success)', fontWeight: 700 }}>
                  {formatCurrency(savedInterest)}
                </span>{' '}
                in interest payments.
              </div>
            </div>
          ) : (
            <div
              style={{
                background: 'rgba(0,0,0,0.02)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '1.25rem',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                textAlign: 'center'
              }}
            >
              <Hourglass size={24} style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }} />
              <p>Enter an extra monthly/yearly payment or add a one-time prepayment to see how much interest and tenure you can save.</p>
            </div>
          )}
        </div>
        <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Detailed Savings Breakdown</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Original Interest</span>
              <span style={{ fontSize: '1rem', fontWeight: 600 }}>{formatCurrency(originalTotalInterest)}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>New Interest</span>
              <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--success)' }}>{formatCurrency(newTotalInterest)}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Original Total Paid</span>
              <span style={{ fontSize: '1rem', fontWeight: 600 }}>{formatCurrency(originalTotalPayment)}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>New Total Paid</span>
              <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--success)' }}>{formatCurrency(newTotalPayment)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
