import { Risco } from '@/types/risco.types'
import { formatarData } from './formatadores'

export function exportarParaExcel(riscos: Risco[], nomeArquivo: string): void {
  const cabecalho = [
    'ID', 'Nome', 'Categoria', 'Unidade', 'Macroprocesso', 'Risk Owner',
    'Prob. Inerente', 'Impacto Inerente', 'Nível Inerente',
    'Prob. Residual', 'Impacto Residual', 'Nível Residual',
    'Status', 'Data Identificação', 'Próxima Revisão',
  ]

  const linhas = riscos.map((r) => [
    r.id,
    r.nome,
    r.categoria,
    r.unidadeNome,
    r.macroprocessoNome,
    r.riskOwnerNome,
    r.probabilidadeInerente,
    r.impactoInerente,
    r.nivelInerente,
    r.probabilidadeResidual ?? '',
    r.impactoResidual ?? '',
    r.nivelResidual ?? '',
    r.status,
    formatarData(r.dataIdentificacao),
    r.proximaRevisao ? formatarData(r.proximaRevisao) : '',
  ])

  const csvConteudo = [cabecalho, ...linhas]
    .map((linha) => linha.map((cel) => `"${String(cel).replace(/"/g, '""')}"`).join(';'))
    .join('\n')

  const bom = '\uFEFF'
  const blob = new Blob([bom + csvConteudo], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${nomeArquivo}.csv`
  link.click()
  URL.revokeObjectURL(url)
}
