
import type { ContributionBracket } from './types';

export const CONTRIBUTION_RATE = 0.313; // 31.3%
export const GENERAL_DEDUCTION_RATE = 0.07; // 7%
export const FLAT_RATE = 80; // €80

export const CONTRIBUTION_BRACKETS: ContributionBracket[] = [
  // Tramos Reducidos
  { tramo: '1 (Reducido)', rendimientoNetoMin: 0, rendimientoNetoMax: 670, baseMinima: 735.29, baseMaxima: 735.29 },
  { tramo: '2 (Reducido)', rendimientoNetoMin: 670.01, rendimientoNetoMax: 900, baseMinima: 751.63, baseMaxima: 900 },
  { tramo: '3 (Reducido)', rendimientoNetoMin: 900.01, rendimientoNetoMax: 1166.70, baseMinima: 751.63, baseMaxima: 1166.70 },
  // Tramos Generales
  { tramo: '1', rendimientoNetoMin: 1166.71, rendimientoNetoMax: 1300, baseMinima: 950.98, baseMaxima: 1300 },
  { tramo: '2', rendimientoNetoMin: 1300.01, rendimientoNetoMax: 1500, baseMinima: 960.78, baseMaxima: 1500 },
  { tramo: '3', rendimientoNetoMin: 1500.01, rendimientoNetoMax: 1700, baseMinima: 960.78, baseMaxima: 1700 },
  { tramo: '4', rendimientoNetoMin: 1700.01, rendimientoNetoMax: 1850, baseMinima: 1045.75, baseMaxima: 1850 },
  { tramo: '5', rendimientoNetoMin: 1850.01, rendimientoNetoMax: 2030, baseMinima: 1062.09, baseMaxima: 2030 },
  { tramo: '6', rendimientoNetoMin: 2030.01, rendimientoNetoMax: 2330, baseMinima: 1078.43, baseMaxima: 2330 },
  { tramo: '7', rendimientoNetoMin: 2330.01, rendimientoNetoMax: 2760, baseMinima: 1111.11, baseMaxima: 2760 },
  { tramo: '8', rendimientoNetoMin: 2760.01, rendimientoNetoMax: 3190, baseMinima: 1176.47, baseMaxima: 3190 },
  { tramo: '9', rendimientoNetoMin: 3190.01, rendimientoNetoMax: 3620, baseMinima: 1241.83, baseMaxima: 3620 },
  { tramo: '10', rendimientoNetoMin: 3620.01, rendimientoNetoMax: 4050, baseMinima: 1307.19, baseMaxima: 4050 },
  { tramo: '11', rendimientoNetoMin: 4050.01, rendimientoNetoMax: 6000, baseMinima: 1454.25, baseMaxima: 4720.50 },
  { tramo: '12', rendimientoNetoMin: 6000.01, rendimientoNetoMax: Infinity, baseMinima: 1732.03, baseMaxima: 4720.50 },
];
