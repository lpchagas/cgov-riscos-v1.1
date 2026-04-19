import { calcularNivelRisco } from '../../../src/utils/calculoRisco'
import { NivelRisco } from '../../../src/types/enums'

describe('calcularNivelRisco', () => {
  it('retorna Baixo para score menor que 4 (1x1, 1x2, 2x1)', () => {
    expect(calcularNivelRisco(1, 1)).toBe(NivelRisco.Baixo)
    expect(calcularNivelRisco(1, 2)).toBe(NivelRisco.Baixo)
    expect(calcularNivelRisco(2, 1)).toBe(NivelRisco.Baixo)
  })

  it('retorna Médio para score entre 4 e 8 (2x2, 2x4)', () => {
    expect(calcularNivelRisco(2, 2)).toBe(NivelRisco.Medio)
    expect(calcularNivelRisco(2, 4)).toBe(NivelRisco.Medio)
  })

  it('retorna Alto para score entre 9 e 15 (3x3, 3x5)', () => {
    expect(calcularNivelRisco(3, 3)).toBe(NivelRisco.Alto)
    expect(calcularNivelRisco(3, 5)).toBe(NivelRisco.Alto)
  })

  it('retorna Crítico para score 16 ou mais (4x4, 5x5)', () => {
    expect(calcularNivelRisco(4, 4)).toBe(NivelRisco.Critico)
    expect(calcularNivelRisco(5, 5)).toBe(NivelRisco.Critico)
  })
})
