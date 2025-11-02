import React from 'react';
import type { CalculationResult } from '../types';
import { InfoIcon } from './icons/InfoIcon';
import BarChart from './BarChart';

interface ResultCardProps {
  result: CalculationResult;
  formatCurrency: (value: number) => string;
}

const ResultDisplay: React.FC<{ label: string; value: string; isPrimary?: boolean }> = ({ label, value, isPrimary = false }) => (
  <div className={`flex justify-between items-center py-3 ${isPrimary ? '' : 'border-t border-gray-200'}`}>
    <span className="text-sm text-gray-600">{label}</span>
    <span className={`font-semibold ${isPrimary ? 'text-lg text-gray-800' : 'text-gray-800'}`}>{value}</span>
  </div>
);

const OptionCard: React.FC<{ title: string; subtitle: string; base: string; fee: string; isRecommended?: boolean }> = ({ title, subtitle, base, fee, isRecommended = false }) => (
    <div className={`rounded-lg p-4 flex flex-col ${isRecommended ? 'bg-blue-50 border border-blue-200 shadow-sm' : 'bg-gray-50 border border-gray-200'}`}>
        <div className="text-center mb-3">
            <h5 className={`font-bold text-lg ${isRecommended ? 'text-blue-800' : 'text-gray-800'}`}>{title}</h5>
            <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
        <div className="flex-grow space-y-2 text-sm">
            <div className="flex justify-between items-center bg-white p-2 rounded-md border border-gray-200">
                <span className="text-gray-600">Base Cotización</span>
                <span className="font-mono font-semibold text-gray-900">{base}</span>
            </div>
            <div className="flex justify-between items-center bg-white p-2 rounded-md border border-gray-200">
                <span className="text-gray-600">Cuota Mensual</span>
                <span className={`font-mono font-bold text-lg ${isRecommended ? 'text-blue-600' : 'text-gray-700'}`}>{fee}</span>
            </div>
        </div>
    </div>
);


const ResultCard: React.FC<ResultCardProps> = ({ result, formatCurrency }) => {
  const isTarifaPlana = result.tramo === 'Tarifa Plana Reducida';
  
  const chartData = !isTarifaPlana ? [
    { label: 'Rendimiento', value: result.rendimientoNeto, color: 'bg-green-400' },
    { label: 'Cuota Mínima', value: result.cuotaMensualMinima, color: 'bg-blue-500' },
    { label: 'Cuota Máxima', value: result.cuotaMensualMaxima, color: 'bg-indigo-500' },
  ] : [];

  return (
    <div className="mt-8 bg-white border border-gray-200 rounded-xl shadow-md animate-fade-in">
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 text-center mb-4">Resultado de la Simulación</h3>
        
        <div className="space-y-2 mb-6">
            <ResultDisplay 
                label="Rendimiento Neto Mensual" 
                value={formatCurrency(result.rendimientoNeto)} 
                isPrimary
            />
            <ResultDisplay
                label="Tramo de Cotización"
                value={result.tramo}
            />
        </div>

        {isTarifaPlana ? (
            <div className="bg-blue-50/50 p-5 rounded-lg border-t-2 border-dashed border-blue-200">
                <div className="flex justify-between items-center text-center">
                    <span className="text-md font-medium text-blue-800">Tu cuota mensual es:</span>
                    <span className="text-3xl font-bold text-blue-600">{formatCurrency(result.cuotaMensualMinima)}</span>
                </div>
            </div>
        ) : (
            <>
                <div className="text-center my-4">
                    <h4 className="font-semibold text-gray-700 text-lg">Desglose de Cotización para tu Tramo</h4>
                    <p className="text-sm text-gray-500">Puedes elegir entre la base mínima y la máxima.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <OptionCard 
                        title="Cotización Mínima"
                        subtitle="Obligatoria en tu tramo"
                        base={formatCurrency(result.baseCotizacionMinima!)}
                        fee={formatCurrency(result.cuotaMensualMinima)}
                        isRecommended
                    />
                     <OptionCard 
                        title="Cotización Máxima"
                        subtitle="Voluntaria en tu tramo"
                        base={formatCurrency(result.baseCotizacionMaxima!)}
                        fee={formatCurrency(result.cuotaMensualMaxima)}
                    />
                </div>
                <div className="mt-4 text-xs text-gray-600 bg-gray-100 p-3 rounded-lg flex items-start">
                    <InfoIcon className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-gray-500"/>
                    <span>
                        Cotizar por una base superior a la mínima es voluntario y mejora tus futuras prestaciones (jubilación, incapacidad, etc.).
                    </span>
                </div>
                <BarChart data={chartData} formatCurrency={formatCurrency} />
            </>
        )}
      </div>
    </div>
  );
};

export default ResultCard;