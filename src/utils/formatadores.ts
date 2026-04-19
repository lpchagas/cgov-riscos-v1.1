const LOCALE = 'pt-BR'

export function formatarData(isoString: string): string {
  if (!isoString) return '—'
  return new Date(isoString).toLocaleDateString(LOCALE)
}

export function formatarDataHora(isoString: string): string {
  if (!isoString) return '—'
  return new Date(isoString).toLocaleString(LOCALE)
}

export function formatarPercentual(valor: number): string {
  return `${valor}%`
}

export function truncar(texto: string, limite = 80): string {
  if (texto.length <= limite) return texto
  return texto.slice(0, limite) + '…'
}
