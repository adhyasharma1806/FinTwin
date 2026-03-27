import { CreditCard, TrendingUp, Landmark } from 'lucide-react';
import { ScenarioType } from '../types';

interface Props {
  scenario: ScenarioType;
  isSelected: boolean;
  onClick: () => void;
}

const iconMap = {
  spend: CreditCard,
  invest: TrendingUp,
  save: Landmark
};

const colorMap = {
  spend: 'from-orange-500/20 to-red-500/20 border-orange-500/50 hover:border-orange-400',
  invest: 'from-teal-500/20 to-green-500/20 border-teal-500/50 hover:border-teal-400',
  save: 'from-blue-500/20 to-cyan-500/20 border-blue-500/50 hover:border-blue-400'
};

const iconBgMap = {
  spend: 'bg-orange-500/20 text-orange-400',
  invest: 'bg-teal-500/20 text-teal-400',
  save: 'bg-blue-500/20 text-blue-400'
};

export default function ScenarioCard({ scenario, isSelected, onClick }: Props) {
  const Icon = iconMap[scenario.type];

  return (
    <button
      onClick={onClick}
      className={`relative flex items-center space-x-4 p-5 rounded-xl border-2 transition-all duration-300 ${
        isSelected
          ? `bg-gradient-to-r ${colorMap[scenario.type]} scale-105 shadow-lg`
          : `bg-gray-800/30 border-gray-700 hover:border-gray-600 hover:scale-102`
      }`}
    >
      <div className={`w-12 h-12 rounded-lg ${iconBgMap[scenario.type]} flex items-center justify-center`}>
        <Icon size={24} />
      </div>
      <div className="text-left">
        <h3 className="text-white font-bold text-lg">{scenario.name}</h3>
        <p className="text-gray-400 text-sm">{scenario.description}</p>
      </div>
      {isSelected && (
        <div className="absolute top-2 right-2 w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
      )}
    </button>
  );
}
