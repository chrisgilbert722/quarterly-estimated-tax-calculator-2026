export interface QuarterlyTaxInput {
    expectedIncome: 'low' | 'moderate' | 'high' | 'very_high';
    withholdingLevel: 'none' | 'low' | 'moderate' | 'high';
    filingStatus: 'single' | 'married_joint' | 'married_separate';
    stateTier: 'low' | 'average' | 'high';
}

export interface QuarterlyTaxResult {
    quarterlyPaymentLow: number;
    quarterlyPaymentHigh: number;
    annualTaxLow: number;
    annualTaxHigh: number;
    effectiveRateLow: number;
    effectiveRateHigh: number;
    avgQuarterlyPayment: number;
}

export function calculateQuarterlyTax(input: QuarterlyTaxInput): QuarterlyTaxResult {
    const incomeMap: Record<string, number> = { low: 50000, moderate: 100000, high: 200000, very_high: 400000 };
    const withholdingMap: Record<string, number> = { none: 0, low: 0.10, moderate: 0.20, high: 0.30 };
    const filingAdj: Record<string, number> = { single: 1.0, married_joint: 0.85, married_separate: 1.05 };
    const stateRateMap: Record<string, [number, number]> = { low: [0.0, 2.0], average: [3.0, 5.5], high: [6.0, 10.0] };

    const income = incomeMap[input.expectedIncome] ?? 100000;
    const withholdingPct = withholdingMap[input.withholdingLevel] ?? 0;
    const filing = filingAdj[input.filingStatus] ?? 1.0;
    const [stateRateLow, stateRateHigh] = stateRateMap[input.stateTier] ?? [3.0, 5.5];

    const federalRateLow = 15;
    const federalRateHigh = 28;

    const totalRateLow = federalRateLow + stateRateLow;
    const totalRateHigh = federalRateHigh + stateRateHigh;

    const grossTaxLow = Math.round(income * filing * 0.85 * totalRateLow / 100);
    const grossTaxHigh = Math.round(income * filing * totalRateHigh / 100);

    const withholding = Math.round(income * withholdingPct);

    const annualTaxLow = Math.max(grossTaxLow - withholding, 0);
    const annualTaxHigh = Math.max(grossTaxHigh - withholding, 0);

    const quarterlyPaymentLow = Math.round(annualTaxLow / 4);
    const quarterlyPaymentHigh = Math.round(annualTaxHigh / 4);

    const effectiveRateLow = Math.round((annualTaxLow / income) * 1000) / 10;
    const effectiveRateHigh = Math.round((annualTaxHigh / income) * 1000) / 10;

    const avgQuarterlyPayment = Math.round((quarterlyPaymentLow + quarterlyPaymentHigh) / 2);

    return { quarterlyPaymentLow, quarterlyPaymentHigh, annualTaxLow, annualTaxHigh, effectiveRateLow, effectiveRateHigh, avgQuarterlyPayment };
}
