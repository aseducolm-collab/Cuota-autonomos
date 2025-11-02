
import React from 'react';
import { XMarkIcon } from './icons/XMarkIcon';

interface InstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InstructionsModal: React.FC<InstructionsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in-fast"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 relative transform transition-all duration-300 scale-95 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors"
          aria-label="Cerrar instrucciones"
        >
          <XMarkIcon className="h-7 w-7" />
        </button>

        <h2 className="text-2xl font-bold text-gray-800 mb-4">¿Cómo funciona esta calculadora?</h2>
        <p className="text-gray-600 mb-6">
          Esta herramienta te ayuda a estimar la cuota de autónomos que te corresponde pagar según el sistema de cotización por ingresos reales.
        </p>

        <div className="space-y-5 text-sm">
          <div>
            <h3 className="font-semibold text-lg text-gray-700 mb-2">1. Introduce tus Ingresos</h3>
            <p className="text-gray-600">
              Añade todas tus fuentes de ingresos mensuales. Puedes añadir varias líneas si tienes diferentes clientes o tipos de facturación. Introduce los importes brutos (antes de impuestos).
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-700 mb-2">2. Detalla tus Gastos Deducibles</h3>
            <p className="text-gray-600">
              Rellena los campos con los gastos mensuales que están directamente relacionados con tu actividad profesional. Estos gastos se restarán de tus ingresos para calcular tu rendimiento neto.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-700 mb-2">3. Rendimiento Neto y Deducción</h3>
            <p className="text-gray-600">
              La calculadora restará tus gastos totales de tus ingresos totales para obtener el <span className="font-semibold">Rendimiento Neto</span>. A este resultado, la Seguridad Social aplica una <span className="font-semibold">deducción por gastos genéricos del 7%</span> para determinar la base sobre la que se calcula tu tramo.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-gray-700 mb-2">4. Tarifa Plana</h3>
            <p className="text-gray-600">
              Si eres un nuevo autónomo, es posible que puedas acogerte a la Tarifa Plana. Marca esta opción si cumples los requisitos para ver la cuota fija reducida.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-gray-200 text-center">
            <button
                onClick={onClose}
                className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
            >
                Entendido
            </button>
        </div>
      </div>
    </div>
  );
};

export default InstructionsModal;
