import React from 'react';
import DonutChart from './DonutChart';
import { DollarSign, Percent, Calendar } from 'lucide-react';

export default function EMICalculator({
  loanAmount,
  setLoanAmount,
  interestRate,
  setInterestRate,
  tenure,
  setTenure,
  tenureType,
  setTenureType,
  emi,
  totalInterest,
  totalPayment,
  formatCurrency,
  currencySymbol
}) {
  
  const adjustAmount = (value) => {
    setLoanAmount(Math.max(1000, Math.min(100000000, loanAmount + value)));
  };

  const adjustTenure = (value) => {
    const minVal = tenureType === 'years' ? 1 : 12;
    const maxVal = tenureType === 'years' ? 40 : 480;
    setTenure(Math.max(minVal, Math.min(maxVal, tenure + value)));
  };

  return (
    <div className="calculator-grid">
     
      <div className="glass-card">
        <div className="input-section">
         
          <div className="input-group">
            <div className="input-label-container">
              <span className="input-label">Loan Amount</span>
              <div className="numeric-input-wrapper">
                <span className="input-prefix">{currencySymbol}</span>
                <input
                  type="number"
                  className="numeric-input"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  min="1000"
                  max="100000000"
                />
              </div>
            </div>
            <div className="slider-container">
              <input
                type="range"
                className="range-slider"
                min="1000"
                max="10000000"
                step="5000"
                value={loanAmount > 10000000 ? 10000000 : loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((loanAmount > 10000000 ? 10000000 : loanAmount) / 10000000) * 100
                  }%, var(--slider-track) ${
                    ((loanAmount > 10000000 ? 10000000 : loanAmount) / 10000000) * 100
                  }%, var(--slider-track) 100%)`
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
              <button className="toggle-btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => adjustAmount(-50000)}>
                -50K
              </button>
              <button className="toggle-btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => adjustAmount(50000)}>
                +50K
              </button>
              <button className="toggle-btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => adjustAmount(-500000)}>
                -5L / 500K
              </button>
              <button className="toggle-btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => adjustAmount(500000)}>
                +5L / 500K
              </button>
            </div>
            <div className="slider-limits">
              <span>{formatCurrency(1000)}</span>
              <span>{formatCurrency(10000000)}+</span>
            </div>
          </div>

         
          <div className="input-group">
            <div className="input-label-container">
              <span className="input-label">Interest Rate (P.A.)</span>
              <div className="numeric-input-wrapper">
                <input
                  type="number"
                  className="numeric-input"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  min="1"
                  max="30"
                  step="0.05"
                />
                <span className="input-suffix">%</span>
              </div>
            </div>
            <div className="slider-container">
              <input
                type="range"
                className="range-slider"
                min="1"
                max="30"
                step="0.05"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((interestRate - 1) / 29) * 100
                  }%, var(--slider-track) ${((interestRate - 1) / 29) * 100}%, var(--slider-track) 100%)`
                }}
              />
            </div>
            <div className="slider-limits">
              <span>1%</span>
              <span>30%</span>
            </div>
          </div>

         
          <div className="input-group">
            <div className="input-label-container">
              <span className="input-label">Loan Tenure</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div className="toggle-group">
                  <button
                    className={`toggle-btn ${tenureType === 'years' ? 'active' : ''}`}
                    onClick={() => {
                      if (tenureType === 'months') {
                        setTenureType('years');
                        setTenure(Math.max(1, Math.round(tenure / 12)));
                      }
                    }}
                  >
                    Yr
                  </button>
                  <button
                    className={`toggle-btn ${tenureType === 'months' ? 'active' : ''}`}
                    onClick={() => {
                      if (tenureType === 'years') {
                        setTenureType('months');
                        setTenure(tenure * 12);
                      }
                    }}
                  >
                    Mo
                  </button>
                </div>
                <div className="numeric-input-wrapper" style={{ width: '100px' }}>
                  <input
                    type="number"
                    className="numeric-input"
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    min="1"
                    max={tenureType === 'years' ? 40 : 480}
                  />
                  <span className="input-suffix">{tenureType === 'years' ? 'Yr' : 'Mo'}</span>
                </div>
              </div>
            </div>
            <div className="slider-container">
              <input
                type="range"
                className="range-slider"
                min={tenureType === 'years' ? 1 : 12}
                max={tenureType === 'years' ? 30 : 360}
                step="1"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((tenure - (tenureType === 'years' ? 1 : 12)) /
                      ((tenureType === 'years' ? 30 : 360) - (tenureType === 'years' ? 1 : 12))) *
                    100
                  }%, var(--slider-track) ${
                    ((tenure - (tenureType === 'years' ? 1 : 12)) /
                      ((tenureType === 'years' ? 30 : 360) - (tenureType === 'years' ? 1 : 12))) *
                    100
                  }%, var(--slider-track) 100%)`
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
              <button className="toggle-btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => adjustTenure(-1)}>
                -1 {tenureType === 'years' ? 'Yr' : 'Mo'}
              </button>
              <button className="toggle-btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => adjustTenure(1)}>
                +1 {tenureType === 'years' ? 'Yr' : 'Mo'}
              </button>
              <button className="toggle-btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => adjustTenure(tenureType === 'years' ? -5 : -12)}>
                -5 Yr / 12 Mo
              </button>
              <button className="toggle-btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => adjustTenure(tenureType === 'years' ? 5 : 12)}>
                +5 Yr / 12 Mo
              </button>
            </div>
            <div className="slider-limits">
              <span>{tenureType === 'years' ? '1 Yr' : '12 Mo'}</span>
              <span>{tenureType === 'years' ? '30 Yr' : '360 Mo'}</span>
            </div>
          </div>
        </div>
      </div>

      
      <div className="glass-card results-section">
        <DonutChart principal={loanAmount} interest={totalInterest} formatCurrency={formatCurrency} />

        <div className="metric-cards-container">
          <div className="metric-card primary-border">
            <span className="metric-title">Monthly EMI</span>
            <span className="metric-value">{formatCurrency(emi)}</span>
          </div>
          <div className="metric-card accent-border">
            <span className="metric-title">Total Interest</span>
            <span className="metric-value">{formatCurrency(totalInterest)}</span>
          </div>
          <div className="metric-card secondary-border">
            <span className="metric-title">Total Payment</span>
            <span className="metric-value">{formatCurrency(totalPayment)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
