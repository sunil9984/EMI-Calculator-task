import React, { useState, useEffect } from 'react';
import { ArrowLeftRight, Check, AlertCircle, TrendingDown } from 'lucide-react';

export default function ComparisonTool({
  defaultAmount,
  defaultRate,
  defaultTenure,
  defaultTenureType,
  formatCurrency,
  currencySymbol
}) {
  const [loan1, setLoan1] = useState({
    amount: defaultAmount,
    rate: defaultRate,
    tenure: defaultTenure,
    tenureType: defaultTenureType
  });

  const [loan2, setLoan2] = useState({
    amount: defaultAmount,
    rate: defaultRate + 1, // default slightly higher
    tenure: defaultTenure,
    tenureType: defaultTenureType
  });

  
  const calculateLoan = (loan) => {
    const P = loan.amount;
    const R = loan.rate;
    const N = loan.tenureType === 'years' ? loan.tenure * 12 : loan.tenure;

    if (P <= 0 || R < 0 || N <= 0) {
      return { emi: 0, interest: 0, payment: 0 };
    }

    const r = R / 12 / 100;
    let emiVal = 0;

    if (r === 0) {
      emiVal = P / N;
    } else {
      emiVal = (P * r * Math.pow(1 + r, N)) / (Math.pow(1 + r, N) - 1);
    }

    const paymentVal = emiVal * N;
    const interestVal = Math.max(0, paymentVal - P);

    return {
      emi: emiVal,
      interest: interestVal,
      payment: paymentVal
    };
  };

  const loan1Results = calculateLoan(loan1);
  const loan2Results = calculateLoan(loan2);

  const getDifference = (val1, val2) => {
    const diff = val1 - val2;
    const absDiff = Math.abs(diff);
    const pct = val1 > 0 ? (absDiff / val1) * 100 : 0;
    return {
      diff,
      absDiff,
      pct,
      isBetter: diff > 0 // if val1 > val2, val2 is better (lower cost)
    };
  };

  const emiDiff = getDifference(loan1Results.emi, loan2Results.emi);
  const interestDiff = getDifference(loan1Results.interest, loan2Results.interest);
  const paymentDiff = getDifference(loan1Results.payment, loan2Results.payment);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="comparison-grid">
       
        <div className="glass-card">
          <div className="comparison-card-header">
            <span className="comparison-card-title">Loan Option 1</span>
            {loan1Results.payment < loan2Results.payment && (
              <span className="diff-badge better" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <Check size={12} /> Cheaper Overall
              </span>
            )}
          </div>

          <div className="input-section" style={{ gap: '1.25rem' }}>
            <div className="input-group">
              <div className="input-label-container">
                <span className="input-label">Loan Amount</span>
                <div className="numeric-input-wrapper">
                  <span className="input-prefix">{currencySymbol}</span>
                  <input
                    type="number"
                    className="numeric-input"
                    value={loan1.amount}
                    onChange={(e) => setLoan1({ ...loan1, amount: Number(e.target.value) })}
                    min="1000"
                  />
                </div>
              </div>
              <input
                type="range"
                className="range-slider"
                min="1000"
                max="10000000"
                step="5000"
                value={loan1.amount > 10000000 ? 10000000 : loan1.amount}
                onChange={(e) => setLoan1({ ...loan1, amount: Number(e.target.value) })}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((loan1.amount > 10000000 ? 10000000 : loan1.amount) / 10000000) * 100
                  }%, var(--slider-track) ${
                    ((loan1.amount > 10000000 ? 10000000 : loan1.amount) / 10000000) * 100
                  }%, var(--slider-track) 100%)`
                }}
              />
            </div>

            <div className="input-group">
              <div className="input-label-container">
                <span className="input-label">Interest Rate</span>
                <div className="numeric-input-wrapper">
                  <input
                    type="number"
                    className="numeric-input"
                    value={loan1.rate}
                    onChange={(e) => setLoan1({ ...loan1, rate: Number(e.target.value) })}
                    min="1"
                    max="30"
                    step="0.05"
                  />
                  <span className="input-suffix">%</span>
                </div>
              </div>
              <input
                type="range"
                className="range-slider"
                min="1"
                max="30"
                step="0.05"
                value={loan1.rate}
                onChange={(e) => setLoan1({ ...loan1, rate: Number(e.target.value) })}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((loan1.rate - 1) / 29) * 100
                  }%, var(--slider-track) ${((loan1.rate - 1) / 29) * 100}%, var(--slider-track) 100%)`
                }}
              />
            </div>

            <div className="input-group">
              <div className="input-label-container">
                <span className="input-label">Tenure</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="toggle-group">
                    <button
                      className={`toggle-btn ${loan1.tenureType === 'years' ? 'active' : ''}`}
                      onClick={() => setLoan1({ ...loan1, tenureType: 'years', tenure: Math.max(1, Math.round(loan1.tenure / 12)) })}
                    >
                      Yr
                    </button>
                    <button
                      className={`toggle-btn ${loan1.tenureType === 'months' ? 'active' : ''}`}
                      onClick={() => setLoan1({ ...loan1, tenureType: 'months', tenure: loan1.tenure * 12 })}
                    >
                      Mo
                    </button>
                  </div>
                  <div className="numeric-input-wrapper" style={{ width: '90px' }}>
                    <input
                      type="number"
                      className="numeric-input"
                      value={loan1.tenure}
                      onChange={(e) => setLoan1({ ...loan1, tenure: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
              <input
                type="range"
                className="range-slider"
                min={loan1.tenureType === 'years' ? 1 : 12}
                max={loan1.tenureType === 'years' ? 30 : 360}
                value={loan1.tenure}
                onChange={(e) => setLoan1({ ...loan1, tenure: Number(e.target.value) })}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((loan1.tenure - (loan1.tenureType === 'years' ? 1 : 12)) /
                      ((loan1.tenureType === 'years' ? 30 : 360) - (loan1.tenureType === 'years' ? 1 : 12))) *
                    100
                  }%, var(--slider-track) ${
                    ((loan1.tenure - (loan1.tenureType === 'years' ? 1 : 12)) /
                      ((loan1.tenureType === 'years' ? 30 : 360) - (loan1.tenureType === 'years' ? 1 : 12))) *
                    100
                  }%, var(--slider-track) 100%)`
                }}
              />
            </div>
          </div>
        </div>

        
        <div className="glass-card">
          <div className="comparison-card-header">
            <span className="comparison-card-title">Loan Option 2</span>
            {loan2Results.payment < loan1Results.payment && (
              <span className="diff-badge better" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <Check size={12} /> Cheaper Overall
              </span>
            )}
          </div>

          <div className="input-section" style={{ gap: '1.25rem' }}>
            <div className="input-group">
              <div className="input-label-container">
                <span className="input-label">Loan Amount</span>
                <div className="numeric-input-wrapper">
                  <span className="input-prefix">{currencySymbol}</span>
                  <input
                    type="number"
                    className="numeric-input"
                    value={loan2.amount}
                    onChange={(e) => setLoan2({ ...loan2, amount: Number(e.target.value) })}
                    min="1000"
                  />
                </div>
              </div>
              <input
                type="range"
                className="range-slider"
                min="1000"
                max="10000000"
                step="5000"
                value={loan2.amount > 10000000 ? 10000000 : loan2.amount}
                onChange={(e) => setLoan2({ ...loan2, amount: Number(e.target.value) })}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((loan2.amount > 10000000 ? 10000000 : loan2.amount) / 10000000) * 100
                  }%, var(--slider-track) ${
                    ((loan2.amount > 10000000 ? 10000000 : loan2.amount) / 10000000) * 100
                  }%, var(--slider-track) 100%)`
                }}
              />
            </div>

            <div className="input-group">
              <div className="input-label-container">
                <span className="input-label">Interest Rate</span>
                <div className="numeric-input-wrapper">
                  <input
                    type="number"
                    className="numeric-input"
                    value={loan2.rate}
                    onChange={(e) => setLoan2({ ...loan2, rate: Number(e.target.value) })}
                    min="1"
                    max="30"
                    step="0.05"
                  />
                  <span className="input-suffix">%</span>
                </div>
              </div>
              <input
                type="range"
                className="range-slider"
                min="1"
                max="30"
                step="0.05"
                value={loan2.rate}
                onChange={(e) => setLoan2({ ...loan2, rate: Number(e.target.value) })}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((loan2.rate - 1) / 29) * 100
                  }%, var(--slider-track) ${((loan2.rate - 1) / 29) * 100}%, var(--slider-track) 100%)`
                }}
              />
            </div>

            <div className="input-group">
              <div className="input-label-container">
                <span className="input-label">Tenure</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="toggle-group">
                    <button
                      className={`toggle-btn ${loan2.tenureType === 'years' ? 'active' : ''}`}
                      onClick={() => setLoan2({ ...loan2, tenureType: 'years', tenure: Math.max(1, Math.round(loan2.tenure / 12)) })}
                    >
                      Yr
                    </button>
                    <button
                      className={`toggle-btn ${loan2.tenureType === 'months' ? 'active' : ''}`}
                      onClick={() => setLoan2({ ...loan2, tenureType: 'months', tenure: loan2.tenure * 12 })}
                    >
                      Mo
                    </button>
                  </div>
                  <div className="numeric-input-wrapper" style={{ width: '90px' }}>
                    <input
                      type="number"
                      className="numeric-input"
                      value={loan2.tenure}
                      onChange={(e) => setLoan2({ ...loan2, tenure: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
              <input
                type="range"
                className="range-slider"
                min={loan2.tenureType === 'years' ? 1 : 12}
                max={loan2.tenureType === 'years' ? 30 : 360}
                value={loan2.tenure}
                onChange={(e) => setLoan2({ ...loan2, tenure: Number(e.target.value) })}
                style={{
                  background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                    ((loan2.tenure - (loan2.tenureType === 'years' ? 1 : 12)) /
                      ((loan2.tenureType === 'years' ? 30 : 360) - (loan2.tenureType === 'years' ? 1 : 12))) *
                    100
                  }%, var(--slider-track) ${
                    ((loan2.tenure - (loan2.tenureType === 'years' ? 1 : 12)) /
                      ((loan2.tenureType === 'years' ? 30 : 360) - (loan2.tenureType === 'years' ? 1 : 12))) *
                    100
                  }%, var(--slider-track) 100%)`
                }}
              />
            </div>
          </div>
        </div>
      </div>

      
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeftRight size={20} style={{ color: 'var(--primary)' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Comparison Results</h3>
        </div>

        <div className="table-wrapper">
          <table className="amortization-table">
            <thead>
              <tr>
                <th>Parameters</th>
                <th className="numeric-cell">Option 1</th>
                <th className="numeric-cell">Option 2</th>
                <th className="numeric-cell">Difference</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>Monthly EMI</td>
                <td className="numeric-cell">{formatCurrency(loan1Results.emi)}</td>
                <td className="numeric-cell">{formatCurrency(loan2Results.emi)}</td>
                <td className="numeric-cell">
                  {emiDiff.diff === 0 ? (
                    <span style={{ color: 'var(--text-muted)' }}>Identical</span>
                  ) : (
                    <span className={emiDiff.isBetter ? 'better' : 'worse'} style={{ color: emiDiff.isBetter ? 'var(--success)' : 'var(--accent)', fontWeight: 600 }}>
                      {emiDiff.isBetter ? '-' : '+'}{formatCurrency(emiDiff.absDiff)} ({emiDiff.pct.toFixed(1)}%)
                    </span>
                  )}
                  <div className={`diff-text ${emiDiff.isBetter ? 'better' : 'worse'}`}>
                    {emiDiff.diff === 0 ? '' : emiDiff.isBetter ? 'Option 2 is cheaper' : 'Option 1 is cheaper'}
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Total Interest</td>
                <td className="numeric-cell">{formatCurrency(loan1Results.interest)}</td>
                <td className="numeric-cell">{formatCurrency(loan2Results.interest)}</td>
                <td className="numeric-cell">
                  {interestDiff.diff === 0 ? (
                    <span style={{ color: 'var(--text-muted)' }}>Identical</span>
                  ) : (
                    <span className={interestDiff.isBetter ? 'better' : 'worse'} style={{ color: interestDiff.isBetter ? 'var(--success)' : 'var(--accent)', fontWeight: 600 }}>
                      {interestDiff.isBetter ? '-' : '+'}{formatCurrency(interestDiff.absDiff)} ({interestDiff.pct.toFixed(1)}%)
                    </span>
                  )}
                  <div className={`diff-text ${interestDiff.isBetter ? 'better' : 'worse'}`}>
                    {interestDiff.diff === 0 ? '' : interestDiff.isBetter ? 'Option 2 is cheaper' : 'Option 1 is cheaper'}
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>Total Payment</td>
                <td className="numeric-cell">{formatCurrency(loan1Results.payment)}</td>
                <td className="numeric-cell">{formatCurrency(loan2Results.payment)}</td>
                <td className="numeric-cell">
                  {paymentDiff.diff === 0 ? (
                    <span style={{ color: 'var(--text-muted)' }}>Identical</span>
                  ) : (
                    <span className={paymentDiff.isBetter ? 'better' : 'worse'} style={{ color: paymentDiff.isBetter ? 'var(--success)' : 'var(--accent)', fontWeight: 600 }}>
                      {paymentDiff.isBetter ? '-' : '+'}{formatCurrency(paymentDiff.absDiff)} ({paymentDiff.pct.toFixed(1)}%)
                    </span>
                  )}
                  <div className={`diff-text ${paymentDiff.isBetter ? 'better' : 'worse'}`}>
                    {paymentDiff.diff === 0 ? '' : paymentDiff.isBetter ? 'Option 2 is cheaper' : 'Option 1 is cheaper'}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

       
        {loan1Results.payment !== loan2Results.payment && (
          <div
            style={{
              background: 'var(--primary-light)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--radius-sm)',
              padding: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              fontSize: '0.95rem'
            }}
          >
            <TrendingDown size={18} style={{ color: 'var(--primary)' }} />
            <span>
              <strong>Verdict:</strong>{' '}
              {loan1Results.payment < loan2Results.payment ? (
                <>
                  <strong>Option 1</strong> is the more economical choice. It saves you{' '}
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    {formatCurrency(paymentDiff.absDiff)}
                  </span>{' '}
                  ({paymentDiff.pct.toFixed(1)}%) in total payments compared to Option 2.
                </>
              ) : (
                <>
                  <strong>Option 2</strong> is the more economical choice. It saves you{' '}
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>
                    {formatCurrency(paymentDiff.absDiff)}
                  </span>{' '}
                  ({paymentDiff.pct.toFixed(1)}%) in total payments compared to Option 1.
                </>
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
