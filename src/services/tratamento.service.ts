import { graphClient } from './graphClient'
import { AcaoTratamento, AcaoTratamentoFormData } from '@/types/tratamento.types'

const LISTA = 'AcoesTratamento'

interface SpItem { id: string; fields: Record<string, unknown>; createdDateTime: string; lastModifiedDateTime: string }

function mapear(item: SpItem): AcaoTratamento {
  const f = item.fields
  return {
    id: Number(item.id),
    riscoId: Number(f['RiscoId']),
    riscoNome: f['RiscoNome'] as string | undefined,
    descricao: f['Title'] as string,
    estrategia: f['Estrategia'] as AcaoTratamento['estrategia'],
    responsavelEmail: f['ResponsavelEmail'] as string,
    responsavelNome: f['ResponsavelNome'] as string,
    prazo: f['Prazo'] as string,
    status: f['Status'] as AcaoTratamento['status'],
    percentualConclusao: Number(f['PercentualConclusao'] ?? 0),
    observacoes: f['Observacoes'] as string | undefined,
    created: item.createdDateTime,
    modified: item.lastModifiedDateTime,
  }
}

export async function listarAcoesPorRisco(riscoId: number): Promise<AcaoTratamento[]> {
  const url = `${graphClient.listaUrl(LISTA)}?$filter=fields/RiscoId eq ${riscoId}&$expand=fields`
  const data = await graphClient.get<{ value: SpItem[] }>(url)
  return data.value.map(mapear)
}

export async function criarAcao(dados: AcaoTratamentoFormData): Promise<AcaoTratamento> {
  const body = { fields: { Title: dados.descricao, RiscoId: dados.riscoId, RiscoNome: dados.riscoNome, Estrategia: dados.estrategia, ResponsavelEmail: dados.responsavelEmail, ResponsavelNome: dados.responsavelNome, Prazo: dados.prazo, Status: dados.status, PercentualConclusao: dados.percentualConclusao, Observacoes: dados.observacoes } }
  const data = await graphClient.post<SpItem>(graphClient.listaUrl(LISTA), body)
  return mapear(data)
}

export async function atualizarAcao(id: number, dados: Partial<AcaoTratamentoFormData>): Promise<void> {
  await graphClient.patch(`${graphClient.listaUrl(LISTA)}/${id}`, { fields: dados })
}

export async function excluirAcao(id: number): Promise<void> {
  await graphClient.del(`${graphClient.listaUrl(LISTA)}/${id}`)
}
