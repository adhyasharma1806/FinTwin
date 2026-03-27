import { FinancialInputs, SimulationPoint, ScenarioResult } from '../types';

export function calculateEMI(
  principal: number,
  annualRate: number,
  years: number
): number {
  if (principal <= 0) return 0;

  const monthlyRate = annualRate / 12 / 100;
  const numberOfPayments = years * 12;

  if (monthlyRate === 0) return principal / numberOfPayments;

  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  return emi;
}

export function calculateScenarioProjection(
  inputs: FinancialInputs,
  scenarioType: 'spend' | 'invest' | 'save'
): ScenarioResult {
  const { monthlySalary, monthlyExpenses, loanAmount, interestRate, timePeriodYears } = inputs;

  const emi = calculateEMI(loanAmount, interestRate, timePeriodYears);
  const baselineMonthlySavings = monthlySalary - monthlyExpenses;

  let effectiveMonthlySavings = baselineMonthlySavings;
  let investmentReturn = 0;

  switch (scenarioType) {
    case 'spend':
      effectiveMonthlySavings = baselineMonthlySavings - emi;
      break;
    case 'invest':
      investmentReturn = 0.12;
      break;
    case 'save':
      investmentReturn = 0.04;
      break;
  }

  const projectionData: SimulationPoint[] = [];
  const baselineData: SimulationPoint[] = [];

  let currentSavings = 0;
  let baselineSavings = 0;

  for (let year = 1; year <= timePeriodYears; year++) {
    if (scenarioType === 'invest' || scenarioType === 'save') {
      currentSavings = currentSavings * (1 + investmentReturn) + effectiveMonthlySavings * 12;
    } else {
      currentSavings += effectiveMonthlySavings * 12;
    }

    baselineSavings = baselineSavings * 1.04 + baselineMonthlySavings * 12;

    projectionData.push({
      year,
      netWorth: Math.max(0, currentSavings),
      savings: Math.max(0, currentSavings)
    });

    baselineData.push({
      year,
      netWorth: baselineSavings,
      savings: baselineSavings
    });
  }

  const totalSavings = projectionData[projectionData.length - 1]?.savings || 0;
  const totalEMIPaid = emi * timePeriodYears * 12;

  return {
    monthlySavings: effectiveMonthlySavings,
    totalSavings: Math.round(totalSavings),
    totalEMIPaid: Math.round(totalEMIPaid),
    emi: Math.round(emi),
    projectionData,
    baselineData
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(Math.round(num));
}
