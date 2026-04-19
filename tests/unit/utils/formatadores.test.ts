import { formatarData, truncar, formatarPercentual } from '../../../src/utils/formatadores'

describe('formatarData', () => {
  it('retorna traço para string vazia', () => {
    expect(formatarData('')).toBe('—')
  })

  it('formata data ISO no padrão brasileiro', () => {
    expect(formatarData('2026-04-18')).toMatch(/18\/04\/2026/)
  })
})

describe('truncar', () => {
  it('não trunca texto dentro do limite', () => {
    expect(truncar('texto curto', 80)).toBe('texto curto')
  })

  it('trunca e adiciona reticências além do limite', () => {
    const longo = 'a'.repeat(90)
    const resultado = truncar(longo, 80)
    expect(resultado).toHaveLength(81)
    expect(resultado.endsWith('…')).toBe(true)
  })
})

describe('formatarPercentual', () => {
  it('formata número como percentual', () => {
    expect(formatarPercentual(75)).toBe('75%')
  })
})
