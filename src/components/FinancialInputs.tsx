import { useState, useEffect } from 'react';
import { IndianRupee } from 'lucide-react';
import { FinancialInputs as FinancialInputsType } from '../types';
import { calculateEMI, formatNumber } from '../utils/calculations';

interface Props {
  inputs: FinancialInputsType;
  onChange: (inputs: FinancialInputsType) => void;
}

export default function FinancialInputs({ inputs, onChange }: Props) {
  const [emi, setEmi] = useState(0);
  const [totalExpenses, setTotalExpenses] = useState(0);

  useEffect(() => {
    const calculatedEMI = calculateEMI(
      inputs.loanAmount,
      inputs.interestRate,
      inputs.timePeriodYears
    );
    setEmi(calculatedEMI);
    setTotalExpenses(inputs.monthlyExpenses + calculatedEMI);
  }, [inputs]);

  const handleInputChange = (field: keyof FinancialInputsType, value: number) => {
    onChange({ ...inputs, [field]: value });
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 h-fit">
      <h2 className="text-xl font-bold text-white mb-6">1. Financial Inputs</h2>

      <div className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm text-gray-300 font-medium">Monthly Salary</label>
          <div className="relative">
            <input
              type="text"
              value={formatNumber(inputs.monthlySalary)}
              onChange={(e) => {
                const value = parseFloat(e.target.value.replace(/,/g, '')) || 0;
                handleInputChange('monthlySalary', value);
              }}
              className="w-full bg-gray-900/50 border border-teal-500/30 rounded-lg px-4 py-3 text-white pr-8 focus:outline-none focus:border-teal-500 transition-colors"
            />
            <IndianRupee size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-300 font-medium">Monthly Expenses</label>
          <div className="relative">
            <input
              type="text"
              value={formatNumber(inputs.monthlyExpenses)}
              onChange={(e) => {
                const value = parseFloat(e.target.value.replace(/,/g, '')) || 0;
                handleInputChange('monthlyExpenses', value);
              }}
              className="w-full bg-gray-900/50 border border-teal-500/30 rounded-lg px-4 py-3 text-white pr-8 focus:outline-none focus:border-teal-500 transition-colors"
            />
            <IndianRupee size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-300 font-medium">
            Loan Amount <span className="text-gray-500">(Optional)</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={formatNumber(inputs.loanAmount)}
              onChange={(e) => {
                const value = parseFloat(e.target.value.replace(/,/g, '')) || 0;
                handleInputChange('loanAmount', value);
              }}
              className="w-full bg-gray-900/50 border border-teal-500/30 rounded-lg px-4 py-3 text-white pr-8 focus:outline-none focus:border-teal-500 transition-colors"
            />
            <IndianRupee size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-300 font-medium">Interest Rate</label>
            <span className="text-teal-400 font-bold">{inputs.interestRate}%</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            step="0.5"
            value={inputs.interestRate}
            onChange={(e) => handleInputChange('interestRate', parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #14b8a6 0%, #14b8a6 ${(inputs.interestRate / 20) * 100}%, #374151 ${(inputs.interestRate / 20) * 100}%, #374151 100%)`
            }}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-300 font-medium">Time Period</label>
          <select
            value={inputs.timePeriodYears}
            onChange={(e) => handleInputChange('timePeriodYears', parseInt(e.target.value))}
            className="w-full bg-gray-900/50 border border-teal-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors cursor-pointer"
          >
            <option value={1}>1 Year</option>
            <option value={2}>2 Years</option>
            <option value={3}>3 Years</option>
            <option value={5}>5 Years</option>
            <option value={10}>10 Years</option>
            <option value={15}>15 Years</option>
            <option value={20}>20 Years</option>
          </select>
        </div>

        {inputs.loanAmount > 0 && (
          <div className="mt-6 p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-lg">
            <p className="text-orange-400 text-sm">
              EMI is <span className="font-bold">{formatNumber(emi)}</span>. Total Expenses:{' '}
              <span className="font-bold">{formatNumber(totalExpenses)}</span>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
