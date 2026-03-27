export interface FinancialInputs {
  monthlySalary: number;
  monthlyExpenses: number;
  loanAmount: number;
  interestRate: number;
  timePeriodYears: number;
}

export interface ScenarioType {
  id: string;
  name: string;
  description: string;
  type: 'spend' | 'invest' | 'save';
  icon: string;
}

export interface SimulationPoint {
  year: number;
  netWorth: number;
  savings: number;
}

export interface ScenarioResult {
  monthlySavings: number;
  totalSavings: number;
  totalEMIPaid: number;
  emi: number;
  projectionData: SimulationPoint[];
  baselineData: SimulationPoint[];
}
