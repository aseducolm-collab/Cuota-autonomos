import React from 'react';

interface BarChartData {
  label: string;
  value: number;
  color: string;
}

interface BarChartProps {
  data: BarChartData[];
  formatCurrency: (value: number) => string;
}

const BarChart: React.FC<BarChartProps> = ({ data, formatCurrency }) => {
  if (data.length === 0) return null;
  
  const maxValue = Math.max(...data.map(item => item.value), 1); // Avoid division by zero

  return (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <h4 className="text-center font-semibold text-gray-700 mb-4">Visualización Comparativa</h4>
      <div className="flex justify-around items-end h-48 space-x-2 md:space-x-4 px-2">
        {data.map((item) => (
          <div key={item.label} className="flex flex-col items-center justify-end flex-1 h-full w-1/3">
            <div 
              className="relative w-full flex items-center justify-center"
              style={{ height: `${(item.value / maxValue) * 90}%` }} // Use 90% to leave space for the label
            >
              <div
                className={`w-full rounded-t-md transition-all duration-700 ease-out transform-gpu ${item.color}`}
                style={{ height: '100%' }}
                title={`${item.label}: ${formatCurrency(item.value)}`}
              >
              </div>
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-800 bg-white/50 backdrop-blur-sm px-1 rounded whitespace-nowrap">
                {formatCurrency(item.value)}
              </span>
            </div>
            <span className="mt-2 text-[10px] sm:text-xs text-center text-gray-600 font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BarChart;
