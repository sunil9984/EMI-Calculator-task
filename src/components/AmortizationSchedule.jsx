import React, { useState } from 'react';
import { Download, Calendar, Activity } from 'lucide-react';

export default function AmortizationSchedule({ schedule, formatCurrency, tenureType }) {
  const [viewType, setViewType] = useState('yearly'); // 'yearly' | 'monthly'

  
  const getYearlySchedule = () => {
    const yearly = [];
    let currentYear = 1;
    let yearPrincipal = 0;
    let yearInterest = 0;
    let yearPrepayment = 0;
    let yearPayment = 0;
    let startBalance = schedule[0]?.openingBalance || 0;

    schedule.forEach((month, idx) => {
      yearPrincipal += month.principalPaid;
      yearInterest += month.interestPaid;
      yearPrepayment += month.extraPayment;
      yearPayment += month.payment;

     
      if ((idx + 1) % 12 === 0 || idx === schedule.length - 1) {
        yearly.push({
          period: `Year ${currentYear}`,
          openingBalance: startBalance,
          payment: yearPayment,
          principalPaid: yearPrincipal,
          interestPaid: yearInterest,
          extraPayment: yearPrepayment,
          closingBalance: month.closingBalance,
        });

        currentYear += 1;
        yearPrincipal = 0;
        yearInterest = 0;
        yearPrepayment = 0;
        yearPayment = 0;
        startBalance = month.closingBalance;
      }
    });

    return yearly;
  };

  const displayedSchedule = viewType === 'yearly' ? getYearlySchedule() : schedule;

  const handleExportCSV = () => {
    if (!schedule.length) return;

    const data = viewType === 'yearly' ? getYearlySchedule() : schedule;
    const headers = [
      viewType === 'yearly' ? 'Year' : 'Month',
      'Opening Balance',
      'Regular Payment',
      'Principal Component',
      'Interest Component',
      'Extra Prepayments',
      'Closing Balance'
    ];

    const csvRows = [
      headers.join(','),
      ...data.map(row => [
        row.period,
        row.openingBalance.toFixed(2),
        row.payment.toFixed(2),
        row.principalPaid.toFixed(2),
        row.interestPaid.toFixed(2),
        row.extraPayment.toFixed(2),
        row.closingBalance.toFixed(2)
      ].join(','))
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `EMI_Amortization_${viewType}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass-card" style={{ marginTop: '2rem' }}>
      <div className="table-header-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={20} style={{ color: 'var(--primary)' }} />
          <h3 className="table-title">Payment Schedule</h3>
        </div>
        <div className="table-controls">
          <div className="toggle-group">
            <button
              className={`toggle-btn ${viewType === 'yearly' ? 'active' : ''}`}
              onClick={() => setViewType('yearly')}
            >
              Yearly
            </button>
            <button
              className={`toggle-btn ${viewType === 'monthly' ? 'active' : ''}`}
              onClick={() => setViewType('monthly')}
            >
              Monthly
            </button>
          </div>
          <button className="export-btn" onClick={handleExportCSV}>
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="amortization-table">
          <thead>
            <tr>
              <th>{viewType === 'yearly' ? 'Year' : 'Month'}</th>
              <th className="numeric-cell">Opening Balance</th>
              <th className="numeric-cell">Scheduled Payment</th>
              <th className="numeric-cell">Principal Component</th>
              <th className="numeric-cell">Interest Component</th>
              <th className="numeric-cell">Extra Prepayment</th>
              <th className="numeric-cell">Closing Balance</th>
            </tr>
          </thead>
          <tbody>
            {displayedSchedule.map((row, idx) => (
              <tr key={idx}>
                <td style={{ fontWeight: 600 }}>{row.period}</td>
                <td className="numeric-cell">{formatCurrency(row.openingBalance)}</td>
                <td className="numeric-cell">{formatCurrency(row.payment)}</td>
                <td className="numeric-cell" style={{ color: 'var(--primary)', fontWeight: 500 }}>
                  {formatCurrency(row.principalPaid)}
                </td>
                <td className="numeric-cell" style={{ color: 'var(--accent)' }}>
                  {formatCurrency(row.interestPaid)}
                </td>
                <td className="numeric-cell" style={{ color: row.extraPayment > 0 ? 'var(--success)' : 'inherit' }}>
                  {row.extraPayment > 0 ? formatCurrency(row.extraPayment) : '-'}
                </td>
                <td className="numeric-cell" style={{ fontWeight: 500 }}>
                  {formatCurrency(row.closingBalance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
