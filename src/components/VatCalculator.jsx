import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { calculateVat, formatUgx } from '../lib/taxCalculations.js';
import { ArrowUpRight } from 'lucide-react';

export default function VatCalculator() {
  const [amount, setAmount] = useState('100000');
  const [mode, setMode] = useState('exclusive');
  const [rate, setRate] = useState('18');
  const [error, setError] = useState('');
  let result = null;
  try {
    if (amount !== '') result = calculateVat(amount, mode, Number(rate) / 100);
  } catch (exception) {
    result = null;
  }

  const reset = () => { setAmount('100000'); setMode('exclusive'); setRate('18'); setError(''); };
  const calculate = (event) => {
    event.preventDefault();
    try { calculateVat(amount, mode, Number(rate) / 100); setError(''); }
    catch (exception) { setError(exception.message); }
  };

  return (
    <section className="calculator-panel" aria-labelledby="vat-calculator-title">
      <div className="calculator-title"><span className="calculator-symbol"><Calculator size={22} /></span><div><span className="eyebrow">Local demonstration</span><h2 id="vat-calculator-title">VAT illustration</h2></div></div>
      <form onSubmit={calculate} className="calculator-form">
        <label>Amount (UGX)<input type="number" min="0" step="1" inputMode="decimal" value={amount} onChange={(event) => { setAmount(event.target.value); setError(''); }} required /></label>
        <label>Calculation type<select value={mode} onChange={(event) => setMode(event.target.value)}><option value="exclusive">Add VAT to a net amount</option><option value="inclusive">Extract VAT from a VAT-inclusive amount</option></select></label>
        <label>Illustrative VAT rate (%)<input type="number" min="0" max="100" step="0.01" value={rate} onChange={(event) => setRate(event.target.value)} required /></label>
        <div className="calculator-actions"><button className="button button-primary" type="submit">Calculate locally</button><button className="text-button" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button></div>
      </form>
      {error && <p className="form-error" role="alert">{error}</p>}
      {result && !error && <div className="calculator-result" aria-live="polite"><div><span>Net amount</span><strong>{formatUgx(result.net)}</strong></div><div><span>VAT amount</span><strong>{formatUgx(result.vat)}</strong></div><div className="result-total"><span>Total amount</span><strong>{formatUgx(result.gross)}</strong></div></div>}
      <p className="calculator-disclaimer">Illustrative arithmetic only. The default 18% is the FY 2026/27 standard-rated VAT rate; zero-rated and exempt supplies are treated differently. This is not an official URA calculator or assessment, and it is not tax advice. <a href="https://ura.go.ug/wp-content/uploads/2026/11/VALUE-ADDED-TAX-FY-2026-27ENG-2.pdf" target="_blank" rel="noopener noreferrer">Read URA's FY 2026/27 VAT guide <ArrowUpRight size={13} aria-hidden="true" /></a></p>
    </section>
  );
}
