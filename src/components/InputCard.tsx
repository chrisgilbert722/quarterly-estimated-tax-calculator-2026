import { QuarterlyTaxInput } from '../logic/quarterlyTaxCalculations';
interface Props { inputs: QuarterlyTaxInput; setInputs: (i: QuarterlyTaxInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const set = <K extends keyof QuarterlyTaxInput>(key: K, value: QuarterlyTaxInput[K]) => setInputs({ ...inputs, [key]: value });
    return (<div className="card"><div className="input-grid">
        <div className="input-group"><label>Expected Annual Income</label><select value={inputs.expectedIncome} onChange={e => set('expectedIncome', e.target.value as QuarterlyTaxInput['expectedIncome'])}><option value="low">$30K – $70K</option><option value="moderate">$70K – $130K</option><option value="high">$130K – $275K</option><option value="very_high">$275K – $500K+</option></select></div>
        <div className="input-group"><label>Withholding Level</label><select value={inputs.withholdingLevel} onChange={e => set('withholdingLevel', e.target.value as QuarterlyTaxInput['withholdingLevel'])}><option value="none">No Withholding</option><option value="low">Low (10%)</option><option value="moderate">Moderate (20%)</option><option value="high">High (30%)</option></select></div>
        <div className="input-group"><label>Filing Status</label><select value={inputs.filingStatus} onChange={e => set('filingStatus', e.target.value as QuarterlyTaxInput['filingStatus'])}><option value="single">Single</option><option value="married_joint">Married Filing Jointly</option><option value="married_separate">Married Filing Separately</option></select></div>
        <div className="input-group"><label>State Tax Tier</label><select value={inputs.stateTier} onChange={e => set('stateTier', e.target.value as QuarterlyTaxInput['stateTier'])}><option value="low">Low Tax State</option><option value="average">Average Tax State</option><option value="high">High Tax State</option></select></div>
    </div></div>);
}
