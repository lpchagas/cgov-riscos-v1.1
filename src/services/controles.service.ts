import { graphClient } from './graphClient'
import { Controle, ControleFormData } from '@/types/controle.types'

const LISTA = 'Controles'

interface SpItem { id: string; fields: Record<string, unknown>; createdDateTime: string; lastModifiedDateTime: string }

function mapear(item: SpItem): Controle {
  const f = item.fields
  return {
    id: Number(item.id),
    riscoId: Number(f['RiscoId']),
    riscoNome: f['RiscoNome'] as string | undefined,
    nome: f['Title'] as string,
    descricao: f['Descricao'] as string,
    tipo: f['Tipo'] as Controle['tipo'],
    responsavelEmail: f['ResponsavelEmail'] as string,
    responsavelNome: f['ResponsavelNome'] as string,
    periodicidade: f['Periodicidade'] as string,
    eficacia: f['Eficacia'] as Controle['eficacia'],
    dataUltimaAvaliacao: f['DataUltimaAvaliacao'] as string | undefined,
    observacoes: f['Observacoes'] as string | undefined,
    created: item.createdDateTime,
    modified: item.lastModifiedDateTime,
  }
}

export async function listarControlesPorRisco(riscoId: number): Promise<Controle[]> {
  const url = `${graphClient.listaUrl(LISTA)}?$filter=fields/RiscoId eq ${riscoId}&$expand=fields`
  const data = await graphClient.get<{ value: SpItem[] }>(url)
  return data.value.map(mapear)
}

export async function criarControle(dados: ControleFormData): Promise<Controle> {
  const body = { fields: { Title: dados.nome, RiscoId: dados.riscoId, RiscoNome: dados.riscoNome, Descricao: dados.descricao, Tipo: dados.tipo, ResponsavelEmail: dados.responsavelEmail, ResponsavelNome: dados.responsavelNome, Periodicidade: dados.periodicidade, Eficacia: dados.eficacia, DataUltimaAvaliacao: dados.dataUltimaAvaliacao, Observacoes: dados.observacoes } }
  const data = await graphClient.post<SpItem>(graphClient.listaUrl(LISTA), body)
  return mapear(data)
}

export async function atualizarControle(id: number, dados: Partial<ControleFormData>): Promise<void> {
  await graphClient.patch(`${graphClient.listaUrl(LISTA)}/${id}`, { fields: dados })
}

export async function excluirControle(id: number): Promise<void> {
  await graphClient.del(`${graphClient.listaUrl(LISTA)}/${id}`)
}
