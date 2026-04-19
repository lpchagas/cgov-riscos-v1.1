import { graphClient } from './graphClient'
import { TipoAvaliacao } from '@/types/enums'

const LISTA = 'Avaliacoes'

export interface Avaliacao {
  id: number
  riscoId: number
  riscoNome?: string
  dataAvaliacao: string
  avaliadorEmail: string
  avaliadorNome: string
  probabilidadeAnterior?: number
  impactoAnterior?: number
  probabilidadeNova: number
  impactaNova: number
  justificativa: string
  tipoAvaliacao: TipoAvaliacao
  created: string
}

interface SpItem { id: string; fields: Record<string, unknown>; createdDateTime: string }

function mapear(item: SpItem): Avaliacao {
  const f = item.fields
  return {
    id: Number(item.id),
    riscoId: Number(f['RiscoId']),
    riscoNome: f['RiscoNome'] as string | undefined,
    dataAvaliacao: f['DataAvaliacao'] as string,
    avaliadorEmail: f['AvaliadorEmail'] as string,
    avaliadorNome: f['AvaliadorNome'] as string,
    probabilidadeAnterior: f['ProbabilidadeAnterior'] ? Number(f['ProbabilidadeAnterior']) : undefined,
    impactoAnterior: f['ImpactoAnterior'] ? Number(f['ImpactoAnterior']) : undefined,
    probabilidadeNova: Number(f['ProbabilidadeNova']),
    impactaNova: Number(f['ImpactoNova']),
    justificativa: f['Justificativa'] as string,
    tipoAvaliacao: f['TipoAvaliacao'] as TipoAvaliacao,
    created: item.createdDateTime,
  }
}

export async function listarAvaliacoesPorRisco(riscoId: number): Promise<Avaliacao[]> {
  const url = `${graphClient.listaUrl(LISTA)}?$filter=fields/RiscoId eq ${riscoId}&$expand=fields&$orderby=fields/DataAvaliacao desc`
  const data = await graphClient.get<{ value: SpItem[] }>(url)
  return data.value.map(mapear)
}

export async function registrarAvaliacao(dados: Omit<Avaliacao, 'id' | 'created'>): Promise<Avaliacao> {
  const body = {
    fields: {
      Title: `Avaliação ${new Date(dados.dataAvaliacao).toLocaleDateString('pt-BR')} — Risco #${dados.riscoId}`,
      RiscoId: dados.riscoId,
      RiscoNome: dados.riscoNome,
      DataAvaliacao: dados.dataAvaliacao,
      AvaliadorEmail: dados.avaliadorEmail,
      AvaliadorNome: dados.avaliadorNome,
      ProbabilidadeAnterior: dados.probabilidadeAnterior,
      ImpactoAnterior: dados.impactoAnterior,
      ProbabilidadeNova: dados.probabilidadeNova,
      ImpactoNova: dados.impactaNova,
      Justificativa: dados.justificativa,
      TipoAvaliacao: dados.tipoAvaliacao,
    },
  }
  const data = await graphClient.post<SpItem>(graphClient.listaUrl(LISTA), body)
  return mapear(data)
}
