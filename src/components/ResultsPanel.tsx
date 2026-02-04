import { QuarterlyTaxResult } from '../logic/quarterlyTaxCalculations';
interface Props { result: QuarterlyTaxResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Quarterly Payment Range</h2>
        <div className="hero-number">{fmt(result.quarterlyPaymentLow)} – {fmt(result.quarterlyPaymentHigh)}</div>
        <div className="hero-label">Informational estimate only — not tax advice or IRS guidance</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.annualTaxLow)}</div><div className="stat-label">Annual (Low Est.)</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.annualTaxHigh)}</div><div className="stat-label">Annual (High Est.)</div></div>
            <div className="secondary-stat"><div className="stat-value">{result.effectiveRateLow}% – {result.effectiveRateHigh}%</div><div className="stat-label">Effective Rate</div></div>
        </div></div>);
}
