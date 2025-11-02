
export interface ContributionBracket {
  tramo: string;
  rendimientoNetoMin: number;
  rendimientoNetoMax: number;
  baseMinima: number;
  baseMaxima: number;
}

export interface CalculationResult {
  rendimientoNeto: number;
  tramo: string;
  baseCotizacionMinima: number | null;
  baseCotizacionMaxima: number | null;
  cuotaMensualMinima: number;
  cuotaMensualMaxima: number;
}

export interface EditableItem {
  id: number;
  description: string;
  amount: string;
}
