import { NivelRisco } from '@/types/enums'

export function calcularNivelRisco(probabilidade: number, impacto: number): NivelRisco {
  const score = probabilidade * impacto
  if (score >= 16) return NivelRisco.Critico
  if (score >= 9)  return NivelRisco.Alto
  if (score >= 4)  return NivelRisco.Medio
  return NivelRisco.Baixo
}

export function calcularScoreRisco(probabilidade: number, impacto: number): number {
  return probabilidade * impacto
}
