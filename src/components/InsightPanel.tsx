import { TrendingUp, Sparkles, AlertCircle, ThumbsUp } from 'lucide-react';
import { ScenarioResult } from '../types';
import { formatCurrency, formatNumber } from '../utils/calculations';

interface Props {
  result: ScenarioResult;
  scenarioType: 'spend' | 'invest' | 'save';
  timePeriod: number;
}

export default function InsightPanel({ result, scenarioType, timePeriod }: Props) {
  const getRecommendation = () => {
    if (scenarioType === 'spend' && result.monthlySavings < 0) {
      return {
        type: 'warning',
        icon: AlertCircle,
        message: 'Taking this loan reduces your savings significantly. Consider investing the EMI amount instead for higher long-term growth.',
        color: 'from-orange-500/10 to-red-500/10 border-orange-500/50'
      };
    }

    if (scenarioType === 'invest') {
      return {
        type: 'success',
        icon: ThumbsUp,
        message: 'Excellent choice! Investing in SIP can provide better returns over time. Your wealth compounds annually at an estimated 12%.',
        color: 'from-teal-500/10 to-green-500/10 border-teal-500/50'
      };
    }

    if (scenarioType === 'save') {
      return {
        type: 'info',
        icon: Sparkles,
        message: 'Safe approach! Your savings are secure and growing steadily. Consider diversifying into investments for potentially higher returns.',
        color: 'from-blue-500/10 to-cyan-500/10 border-blue-500/50'
      };
    }

    return {
      type: 'info',
      icon: TrendingUp,
      message: 'Keep monitoring your financial goals and adjust your strategy as needed.',
      color: 'from-gray-500/10 to-gray-600/10 border-gray-500/50'
    };
  };

  const recommendation = getRecommendation();
  const Icon = recommendation.icon;

  const savingsComparedToBaseline =
    result.totalSavings - (result.baselineData[result.baselineData.length - 1]?.savings || 0);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-teal-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl p-6 border border-teal-500/30">
        <div className="flex items-start space-x-3 mb-3">
          <TrendingUp className="text-teal-400 mt-1" size={24} />
          <div>
            <h3 className="text-lg font-bold text-white">"Future You" Highlight</h3>
          </div>
        </div>
        <p className="text-gray-300 mb-2">
          At this rate, you will save{' '}
          <span className="text-teal-400 font-bold text-2xl">
            {formatCurrency(result.totalSavings)}
          </span>{' '}
          in {timePeriod} years.
        </p>
        {savingsComparedToBaseline !== 0 && (
          <p className="text-sm text-gray-400">
            {savingsComparedToBaseline > 0 ? 'Better' : 'Reduced'} by{' '}
            <span className="font-bold">
              {formatCurrency(Math.abs(savingsComparedToBaseline))}
            </span>{' '}
            compared to baseline.
          </p>
        )}
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-lg font-bold text-white mb-4">Simulation Logic Summary</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-400">Monthly Savings</p>
            <p className="text-2xl font-bold text-white">
              {formatCurrency(result.monthlySavings)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Calculated: Salary - Expenses{result.emi > 0 ? ' - EMI' : ''}
            </p>
          </div>

          <div className="h-px bg-gray-700"></div>

          <div>
            <p className="text-sm text-gray-400">Total Savings ({timePeriod} Years)</p>
            <p className="text-2xl font-bold text-teal-400">
              {formatCurrency(result.totalSavings)}
            </p>
          </div>

          {result.emi > 0 && (
            <>
              <div className="h-px bg-gray-700"></div>
              <div>
                <p className="text-sm text-gray-400">Total EMI Paid</p>
                <p className="text-2xl font-bold text-orange-400">
                  {formatCurrency(result.totalEMIPaid)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Monthly EMI: {formatCurrency(result.emi)}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <div
        className={`bg-gradient-to-r ${recommendation.color} backdrop-blur-sm rounded-2xl p-6 border`}
      >
        <div className="flex items-start space-x-3">
          <Icon className="text-teal-400 mt-1 flex-shrink-0" size={24} />
          <div>
            <h3 className="text-lg font-bold text-white mb-2">AI Insight Panel</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{recommendation.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
