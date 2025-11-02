
import React, { useState, useMemo } from 'react';
import { CONTRIBUTION_BRACKETS, GENERAL_DEDUCTION_RATE, CONTRIBUTION_RATE, FLAT_RATE } from './constants';
import type { ContributionBracket, CalculationResult, EditableItem } from './types';
import Input from './components/Input';
import ResultCard from './components/ResultCard';
import InstructionsModal from './components/InstructionsModal';
import { CalculatorIcon } from './components/icons/CalculatorIcon';
import { InfoIcon } from './components/icons/InfoIcon';
import { TrashIcon } from './components/icons/TrashIcon';
import { PlusCircleIcon } from './components/icons/PlusCircleIcon';
import { QuestionMarkCircleIcon } from './components/icons/QuestionMarkCircleIcon';

const App: React.FC = () => {
  const [incomeItems, setIncomeItems] = useState<EditableItem[]>([
    { id: Date.now(), description: 'Facturación principal', amount: '' }
  ]);
  
  const [expenseItems, setExpenseItems] = useState<EditableItem[]>([
    { id: 1, description: 'Alquiler oficina/coworking', amount: '' },
    { id: 2, description: 'Suministros (luz, agua, internet)', amount: '' },
    { id: 3, description: 'Software y herramientas', amount: '' },
    { id: 4, description: 'Asesoría / Gestoría', amount: '' },
    { id: 5, description: 'Seguro de Salud', amount: '' },
    { id: 6, description: 'Otros gastos deducibles', amount: '' },
  ]);

  const [isTarifaPlana, setIsTarifaPlana] = useState<boolean>(false);
  const [resultado, setResultado] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showInstructions, setShowInstructions] = useState<boolean>(false);

  const formatCurrency = (value: number) => {
    return value.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
  };
  
  // --- Handlers for dynamic items ---
  const handleItemChange = (id: number, amount: string, setItems: React.Dispatch<React.SetStateAction<EditableItem[]>>) => {
    setItems(prevItems =>
      prevItems.map(item => (item.id === id ? { ...item, amount } : item))
    );
  };
  
  const addIncomeItem = () => {
    setIncomeItems([...incomeItems, { id: Date.now(), description: `Otra fuente de ingresos`, amount: '' }]);
  };

  const removeIncomeItem = (id: number) => {
    setIncomeItems(incomeItems.filter(item => item.id !== id));
  };

  const totalIngresos = useMemo(() => {
    return incomeItems.reduce((acc, item) => acc + (parseFloat(item.amount) || 0), 0);
  }, [incomeItems]);

  const totalGastos = useMemo(() => {
    return expenseItems.reduce((acc, item) => acc + (parseFloat(item.amount) || 0), 0);
  }, [expenseItems]);


  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResultado(null);

    const ingresosNum = totalIngresos;
    const gastosNum = totalGastos;

    if (ingresosNum <= 0) {
      setError('Por favor, introduce al menos una fuente de ingresos.');
      return;
    }
    
    if (gastosNum > ingresosNum) {
        setError('Los gastos no pueden ser mayores que los ingresos.');
        return;
    }

    if (isTarifaPlana) {
      setResultado({
        rendimientoNeto: ingresosNum - gastosNum,
        tramo: 'Tarifa Plana Reducida',
        baseCotizacionMinima: null,
        baseCotizacionMaxima: null,
        cuotaMensualMinima: FLAT_RATE,
        cuotaMensualMaxima: FLAT_RATE,
      });
      return;
    }

    const rendimientoNeto = ingresosNum - gastosNum;
    
    const rendimientoParaCalculo = rendimientoNeto * (1 - GENERAL_DEDUCTION_RATE);

    let bracket: ContributionBracket | undefined = CONTRIBUTION_BRACKETS.find(
      b => rendimientoParaCalculo >= b.rendimientoNetoMin && rendimientoParaCalculo <= b.rendimientoNetoMax
    );
    
    if (!bracket) {
      if(rendimientoParaCalculo < CONTRIBUTION_BRACKETS[0].rendimientoNetoMin) {
        bracket = CONTRIBUTION_BRACKETS[0];
      } else {
        bracket = CONTRIBUTION_BRACKETS[CONTRIBUTION_BRACKETS.length - 1];
      }
    }
    
    if(bracket) {
        const baseCotizacionMinima = bracket.baseMinima;
        const cuotaMensualMinima = baseCotizacionMinima * CONTRIBUTION_RATE;
        const baseCotizacionMaxima = bracket.baseMaxima;
        const cuotaMensualMaxima = baseCotizacionMaxima * CONTRIBUTION_RATE;

        setResultado({
            rendimientoNeto,
            tramo: `Tramo ${bracket.tramo}`,
            baseCotizacionMinima,
            baseCotizacionMaxima,
            cuotaMensualMinima,
            cuotaMensualMaxima,
        });
    } else {
        setError("No se pudo determinar el tramo de cotización. Revisa los valores introducidos.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 flex flex-col items-center justify-center p-4 font-sans">
      <main className="w-full max-w-2xl mx-auto">
        <div className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl p-6 md:p-10">
          <div className="text-center mb-8">
            <CalculatorIcon className="h-16 w-16 mx-auto text-blue-600 mb-4" />
             <div className="flex justify-center items-center gap-2">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Calculadora de Cuota de Autónomos 2024</h1>
                <button 
                    onClick={() => setShowInstructions(true)} 
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                    aria-label="Mostrar instrucciones"
                >
                    <QuestionMarkCircleIcon className="h-7 w-7" />
                </button>
            </div>
            <p className="text-gray-600 mt-2">Introduce un desglose de tus ingresos y gastos para una estimación precisa.</p>
          </div>

          <form onSubmit={handleCalculate} className="space-y-6">
             {/* --- INGRESOS --- */}
            <fieldset className="border border-gray-300 rounded-lg p-4">
              <legend className="text-lg font-semibold text-gray-800 px-2">Fuentes de Ingresos</legend>
              <div className="space-y-3">
                {incomeItems.map((item, index) => (
                  <div key={item.id} className="flex items-center gap-2">
                    <div className="flex-grow">
                        <Input
                            id={`income-${item.id}`}
                            label={index === 0 ? "Descripción de Ingresos" : ""}
                            type="text"
                            value={item.description}
                            onChange={(e) => {
                                const newDescription = e.target.value;
                                setIncomeItems(prev => prev.map(i => i.id === item.id ? {...i, description: newDescription} : i));
                            }}
                            aria-label="Descripción del ingreso"
                        />
                    </div>
                    <div className="w-40">
                       <Input
                          id={`income-amount-${item.id}`}
                          label={index === 0 ? "Importe" : ""}
                          type="number"
                          value={item.amount}
                          onChange={(e) => handleItemChange(item.id, e.target.value, setIncomeItems)}
                          placeholder="2500"
                          aria-label="Importe del ingreso"
                        />
                    </div>
                    <button 
                      type="button" 
                      onClick={() => removeIncomeItem(item.id)} 
                      className={`mt-${index === 0 ? '6' : '0'} text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50`}
                      disabled={incomeItems.length === 1}
                      aria-label="Eliminar ingreso"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" onClick={addIncomeItem} className="mt-4 flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                <PlusCircleIcon className="h-5 w-5 mr-1" />
                Añadir otra fuente de ingresos
              </button>
              <div className="mt-4 p-2 bg-blue-50/80 rounded-md text-right">
                <span className="text-sm font-medium text-gray-600">Total Ingresos: </span>
                <span className="font-bold text-gray-800">{formatCurrency(totalIngresos)}</span>
              </div>
            </fieldset>

            {/* --- GASTOS --- */}
             <fieldset className="border border-gray-300 rounded-lg p-4">
              <legend className="text-lg font-semibold text-gray-800 px-2">Gastos Mensuales Deducibles</legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {expenseItems.map(item => (
                  <Input
                    key={item.id}
                    id={`expense-${item.id}`}
                    label={item.description}
                    type="number"
                    value={item.amount}
                    onChange={(e) => handleItemChange(item.id, e.target.value, setExpenseItems)}
                    placeholder="0"
                  />
                ))}
              </div>
               <div className="mt-4 p-2 bg-blue-50/80 rounded-md text-right">
                <span className="text-sm font-medium text-gray-600">Total Gastos: </span>
                <span className="font-bold text-gray-800">{formatCurrency(totalGastos)}</span>
              </div>
            </fieldset>

            <div className="flex items-center justify-center bg-blue-50 border border-blue-200 rounded-lg p-4">
              <input
                id="tarifa-plana"
                type="checkbox"
                checked={isTarifaPlana}
                onChange={(e) => setIsTarifaPlana(e.target.checked)}
                className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="tarifa-plana" className="ml-3 text-sm font-medium text-gray-700">
                ¿Eres nuevo autónomo y te acoges a la <span className="font-bold">Tarifa Plana de {formatCurrency(FLAT_RATE)}</span>?
              </label>
            </div>
            
            {error && <p className="text-red-600 text-sm text-center">{error}</p>}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300 transform hover:scale-105"
            >
              Calcular Cuota
            </button>
          </form>

          {resultado && <ResultCard result={resultado} formatCurrency={formatCurrency} />}
        </div>
        <footer className="text-center mt-8 text-gray-500 text-xs">
          <div className="flex items-center justify-center bg-gray-200/60 rounded-lg p-3 max-w-md mx-auto">
            <InfoIcon className="h-5 w-5 mr-2 flex-shrink-0"/>
            <p>
                Esta calculadora ofrece una estimación con fines informativos.
                El cálculo se basa en la base mínima de cotización de tu tramo. Consulta siempre a un asesor profesional.
            </p>
          </div>
        </footer>
      </main>
      <InstructionsModal isOpen={showInstructions} onClose={() => setShowInstructions(false)} />
    </div>
  );
};

export default App;
