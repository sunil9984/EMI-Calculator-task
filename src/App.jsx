import React, { useState } from 'react';
import EMICalculator from './components/EMICalculator';
import PrepaymentSimulator from './components/PrepaymentSimulator';
import ComparisonTool from './components/ComparisonTool';
import AmortizationSchedule from './components/AmortizationSchedule';
import ThemeToggle from './components/ThemeToggle';
import { Calculator, Sparkles, ArrowLeftRight, Coins } from 'lucide-react';
import './App.css';

const CURRENCIES = [
  { code: 'USD', symbol: '$', locale: 'en-US' },
  { code: 'INR', symbol: '₹', locale: 'en-IN' },
  { code: 'EUR', symbol: '€', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', locale: 'en-GB' },
];

export default function App() {
  const [loanAmount, setLoanAmount] = useState(1000000); 
  const [interestRate, setInterestRate] = useState(8.5); 
  const [tenure, setTenure] = useState(15); 
  const [tenureType, setTenureType] = useState('years'); 
  const [activeTab, setActiveTab] = useState('calculator'); 
  const [currency, setCurrency] = useState(CURRENCIES[1]);

  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState(0);
  const [extraYearlyPayment, setExtraYearlyPayment] = useState(0);
  const [oneTimePrepayments, setOneTimePrepayments] = useState([]);

  const totalMonths = tenureType === 'years' ? tenure * 12 : tenure;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currency.code,
      maximumFractionDigits: 0
    }).format(val);
  };
  const getAmortizationSchedule = (principal, annualRate, months, extraMonthly, extraYearly, oneTimeList) => {
    const list = [];
    let balance = principal;
    const r = annualRate / 12 / 100;
    let emiVal = 0;
    if (r === 0) {
      emiVal = months > 0 ? principal / months : 0;
    } else if (months > 0) {
      emiVal = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    }

    for (let m = 1; m <= months; m++) {
      if (balance <= 0.01) break;

      const interestPaid = balance * r;
      const scheduledPayment = Math.min(balance + interestPaid, emiVal);
      const principalPaid = scheduledPayment - interestPaid;

      let extra = extraMonthly;
      if (m % 12 === 0) {
        extra += extraYearly;
      }
      oneTimeList.forEach((ot) => {
        if (ot.month === m) {
          extra += ot.amount;
        }
      });


      extra = Math.min(extra, balance - principalPaid);
      const totalPrincipalPaid = principalPaid + extra;
      const closingBalance = Math.max(0, balance - totalPrincipalPaid);

      list.push({
        period: `Month ${m}`,
        openingBalance: balance,
        payment: scheduledPayment,
        principalPaid: principalPaid,
        interestPaid: interestPaid,
        extraPayment: extra,
        closingBalance: closingBalance,
      });

      balance = closingBalance;
    }

    return list;
  };


  const regularSchedule = getAmortizationSchedule(loanAmount, interestRate, totalMonths, 0, 0, []);
  const regularEmi = regularSchedule[0]?.payment || 0;
  const regularTotalInterest = regularSchedule.reduce((acc, curr) => acc + curr.interestPaid, 0);
  const regularTotalPayment = loanAmount + regularTotalInterest;


  const simulatedSchedule = getAmortizationSchedule(
    loanAmount,
    interestRate,
    totalMonths,
    extraMonthlyPayment,
    extraYearlyPayment,
    oneTimePrepayments
  );
  const newTotalInterest = simulatedSchedule.reduce((acc, curr) => acc + curr.interestPaid, 0);
  const newTotalPayment = simulatedSchedule.reduce((acc, curr) => acc + curr.payment + curr.extraPayment, 0);
  const newTenureMonths = simulatedSchedule.length;
  const savedInterest = Math.max(0, regularTotalInterest - newTotalInterest);
  const savedMonths = Math.max(0, totalMonths - newTenureMonths);


  const activeSchedule = activeTab === 'simulator' ? simulatedSchedule : regularSchedule;

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-section">
          <div className="logo-icon">
            <Calculator size={22} />
          </div>
          <span className="logo-title">PLAN-EMI</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
         
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Coins size={16} style={{ color: 'var(--text-secondary)' }} />
            <select
              value={currency.code}
              onChange={(e) => {
                const selected = CURRENCIES.find((c) => c.code === e.target.value);
                if (selected) setCurrency(selected);
              }}
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--card-border)',
                color: 'var(--text-primary)',
                padding: '0.4rem 0.8rem',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>
          </div>

          <ThemeToggle />
        </div>
      </header>

      
      <nav style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="nav-pills">
          <button
            className={`nav-btn ${activeTab === 'calculator' ? 'active' : ''}`}
            onClick={() => setActiveTab('calculator')}
          >
            <Calculator size={16} />
            EMI Calculator
          </button>
          <button
            className={`nav-btn ${activeTab === 'simulator' ? 'active' : ''}`}
            onClick={() => setActiveTab('simulator')}
          >
            <Sparkles size={16} />
            Prepayment Planner
          </button>
          <button
            className={`nav-btn ${activeTab === 'compare' ? 'active' : ''}`}
            onClick={() => setActiveTab('compare')}
          >
            <ArrowLeftRight size={16} />
            Loan Comparison
          </button>
        </div>
      </nav>

   
      <main>
        {activeTab === 'calculator' && (
          <EMICalculator
            loanAmount={loanAmount}
            setLoanAmount={setLoanAmount}
            interestRate={interestRate}
            setInterestRate={setInterestRate}
            tenure={tenure}
            setTenure={setTenure}
            tenureType={tenureType}
            setTenureType={setTenureType}
            emi={regularEmi}
            totalInterest={regularTotalInterest}
            totalPayment={regularTotalPayment}
            formatCurrency={formatCurrency}
            currencySymbol={currency.symbol}
          />
        )}

        {activeTab === 'simulator' && (
          <PrepaymentSimulator
            loanAmount={loanAmount}
            interestRate={interestRate}
            tenure={tenure}
            tenureType={tenureType}
            extraMonthlyPayment={extraMonthlyPayment}
            setExtraMonthlyPayment={setExtraMonthlyPayment}
            extraYearlyPayment={extraYearlyPayment}
            setExtraYearlyPayment={setExtraYearlyPayment}
            oneTimePrepayments={oneTimePrepayments}
            setOneTimePrepayments={setOneTimePrepayments}
            originalTotalInterest={regularTotalInterest}
            originalTotalPayment={regularTotalPayment}
            newTotalInterest={newTotalInterest}
            newTotalPayment={newTotalPayment}
            newTenureMonths={newTenureMonths}
            savedInterest={savedInterest}
            savedMonths={savedMonths}
            formatCurrency={formatCurrency}
            currencySymbol={currency.symbol}
          />
        )}

        {activeTab === 'compare' && (
          <ComparisonTool
            defaultAmount={loanAmount}
            defaultRate={interestRate}
            defaultTenure={tenure}
            defaultTenureType={tenureType}
            formatCurrency={formatCurrency}
            currencySymbol={currency.symbol}
          />
        )}

       
        {activeTab !== 'compare' && (
          <AmortizationSchedule
            schedule={activeSchedule}
            formatCurrency={formatCurrency}
            tenureType={tenureType}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} EMI-PLAN Calculator. All calculations are illustrative.</p>
      </footer>
    </div>
  );
}
