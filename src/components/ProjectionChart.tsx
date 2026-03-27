import { SimulationPoint } from '../types';
import { formatCurrency } from '../utils/calculations';

interface Props {
  projectionData: SimulationPoint[];
  baselineData: SimulationPoint[];
  showComparison: boolean;
  scenarioName: string;
}

export default function ProjectionChart({
  projectionData,
  baselineData,
  showComparison,
  scenarioName
}: Props) {
  const allData = showComparison ? [...projectionData, ...baselineData] : projectionData;
  const maxValue = Math.max(...allData.map((d) => d.netWorth));
  const minValue = 0;
  const range = maxValue - minValue;

  const chartHeight = 300;
  const chartWidth = 800;
  const padding = { top: 20, right: 40, bottom: 50, left: 80 };

  const plotWidth = chartWidth - padding.left - padding.right;
  const plotHeight = chartHeight - padding.top - padding.bottom;

  const getX = (index: number) => {
    return padding.left + (index / (projectionData.length - 1)) * plotWidth;
  };

  const getY = (value: number) => {
    return padding.top + plotHeight - ((value - minValue) / range) * plotHeight;
  };

  const projectionPath = projectionData
    .map((point, index) => {
      const x = getX(index);
      const y = getY(point.netWorth);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const baselinePath = baselineData
    .map((point, index) => {
      const x = getX(index);
      const y = getY(point.netWorth);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const projectionArea = `${projectionPath} L ${getX(projectionData.length - 1)} ${padding.top + plotHeight} L ${padding.left} ${padding.top + plotHeight} Z`;

  const yAxisValues = Array.from({ length: 5 }, (_, i) => {
    return minValue + (range * i) / 4;
  });

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">
          Net Worth Projection ({projectionData.length} Years)
        </h2>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-orange-400"></div>
            <span className="text-gray-300">Savings Curve (Current Scenario: {scenarioName})</span>
          </div>
          {showComparison && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-0.5 border-t-2 border-dashed border-gray-400"></div>
              <span className="text-gray-300">Baseline (No Action)</span>
            </div>
          )}
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-auto"
          style={{ minHeight: '300px' }}
        >
          <defs>
            <linearGradient id="projectionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          <g className="grid-lines">
            {yAxisValues.map((value, i) => (
              <line
                key={i}
                x1={padding.left}
                y1={getY(value)}
                x2={chartWidth - padding.right}
                y2={getY(value)}
                stroke="#374151"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            ))}
          </g>

          <g className="y-axis">
            {yAxisValues.map((value, i) => (
              <text
                key={i}
                x={padding.left - 10}
                y={getY(value) + 5}
                textAnchor="end"
                fill="#9ca3af"
                fontSize="12"
              >
                {formatCurrency(value)}
              </text>
            ))}
          </g>

          <g className="x-axis">
            {projectionData.map((point, i) => (
              <g key={i}>
                <text
                  x={getX(i)}
                  y={chartHeight - padding.bottom + 30}
                  textAnchor="middle"
                  fill="#9ca3af"
                  fontSize="12"
                >
                  Year {point.year}
                </text>
              </g>
            ))}
          </g>

          <path d={projectionArea} fill="url(#projectionGradient)" />

          {showComparison && (
            <path
              d={baselinePath}
              fill="none"
              stroke="#9ca3af"
              strokeWidth="2"
              strokeDasharray="6 4"
              className="transition-all duration-500"
            />
          )}

          <path
            d={projectionPath}
            fill="none"
            stroke="#f97316"
            strokeWidth="3"
            className="transition-all duration-500"
          />

          {projectionData.map((point, i) => (
            <g key={i}>
              <circle
                cx={getX(i)}
                cy={getY(point.netWorth)}
                r="5"
                fill="#f97316"
                stroke="#1f2937"
                strokeWidth="2"
                className="hover:r-7 transition-all cursor-pointer"
              />
            </g>
          ))}

          {showComparison &&
            baselineData.map((point, i) => (
              <circle
                key={i}
                cx={getX(i)}
                cy={getY(point.netWorth)}
                r="4"
                fill="#6b7280"
                stroke="#1f2937"
                strokeWidth="2"
              />
            ))}
        </svg>
      </div>
    </div>
  );
}
