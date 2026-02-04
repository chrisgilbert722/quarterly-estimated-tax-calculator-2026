import { QuarterlyTaxResult, QuarterlyTaxInput } from '../logic/quarterlyTaxCalculations';
interface Props { result: QuarterlyTaxResult; inputs: QuarterlyTaxInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const incomeLabels: Record<string, string> = { low: '$30K – $70K', moderate: '$70K – $130K', high: '$130K – $275K', very_high: '$275K – $500K+' };
    const withholdingLabels: Record<string, string> = { none: 'None', low: 'Low (10%)', moderate: 'Moderate (20%)', high: 'High (30%)' };
    const filingLabels: Record<string, string> = { single: 'Single', married_joint: 'Married Filing Jointly', married_separate: 'Married Filing Separately' };
    const stateLabels: Record<string, string> = { low: 'Low Tax State', average: 'Average Tax State', high: 'High Tax State' };
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Expected Annual Income</td><td style={{ textAlign: 'right' }}>{incomeLabels[inputs.expectedIncome]}</td></tr>
        <tr><td>Withholding Level</td><td style={{ textAlign: 'right' }}>{withholdingLabels[inputs.withholdingLevel]}</td></tr>
        <tr><td>Filing Status</td><td style={{ textAlign: 'right' }}>{filingLabels[inputs.filingStatus]}</td></tr>
        <tr><td>State Tax Tier</td><td style={{ textAlign: 'right' }}>{stateLabels[inputs.stateTier]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Annual Tax Range</td><td style={{ textAlign: 'right' }}>{fmt(result.annualTaxLow)} – {fmt(result.annualTaxHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Quarterly Payment Range</td><td style={{ textAlign: 'right' }}>{fmt(result.quarterlyPaymentLow)} – {fmt(result.quarterlyPaymentHigh)}</td></tr>
        </tbody></table></div>);
}
