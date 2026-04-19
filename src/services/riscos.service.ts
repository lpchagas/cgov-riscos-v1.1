import { graphClient } from './graphClient'
import { Risco, RiscoFormData, FiltrosRisco } from '@/types/risco.types'
import { NivelRisco } from '@/types/enums'
import { calcularNivelRisco } from '@/utils/calculoRisco'
import { ResultadoPaginado } from '@/types/usuario.types'

const LISTA = 'Riscos'
const CAMPOS = 'id,Title,Descricao,Categoria,Causas,Consequencias,UnidadeId,UnidadeNome,' +
  'MacroprocessoNome,RiskOwnerEmail,RiskOwnerNome,DataIdentificacao,' +
  'ProbabilidadeInerente,ImpactoInerente,NivelInerente,' +
  'ProbabilidadeResidual,ImpactoResidual,NivelResidual,' +
  'Status,FluxoEtapa,ProximaRevisao,FrequenciaRevisao,' +
  'HistoricoOcorrencias,NormativoRelacionado,Observacoes,' +
  'CriadoPorEmail,ModificadoPorEmail,Created,Modified'

interface SpItem {
  id: string
  fields: Record<string, unknown>
  createdDateTime: string
  lastModifiedDateTime: string
}

function mapearSpParaRisco(item: SpItem): Risco {
  const f = item.fields
  return {
    id: Number(item.id),
    nome: f['Title'] as string,
    descricao: f['Descricao'] as string,
    categoria: f['Categoria'] as Risco['categoria'],
    causas: f['Causas'] as string,
    consequencias: f['Consequencias'] as string,
    unidadeId: Number(f['UnidadeId']),
    unidadeNome: f['UnidadeNome'] as string,
    macroprocessoNome: f['MacroprocessoNome'] as string,
    riskOwnerEmail: f['RiskOwnerEmail'] as string,
    riskOwnerNome: f['RiskOwnerNome'] as string,
    dataIdentificacao: f['DataIdentificacao'] as string,
    probabilidadeInerente: Number(f['ProbabilidadeInerente']),
    impactoInerente: Number(f['ImpactoInerente']),
    nivelInerente: (f['NivelInerente'] as NivelRisco) ?? calcularNivelRisco(Number(f['ProbabilidadeInerente']), Number(f['ImpactoInerente'])),
    probabilidadeResidual: f['ProbabilidadeResidual'] ? Number(f['ProbabilidadeResidual']) : undefined,
    impactoResidual: f['ImpactoResidual'] ? Number(f['ImpactoResidual']) : undefined,
    nivelResidual: f['NivelResidual'] as NivelRisco | undefined,
    status: f['Status'] as Risco['status'],
    fluxoEtapa: f['FluxoEtapa'] as Risco['fluxoEtapa'],
    historicoOcorrencias: f['HistoricoOcorrencias'] as string | undefined,
    normativoRelacionado: f['NormativoRelacionado'] as string | undefined,
    proximaRevisao: f['ProximaRevisao'] as string | undefined,
    frequenciaRevisao: f['FrequenciaRevisao'] as Risco['frequenciaRevisao'],
    observacoes: f['Observacoes'] as string | undefined,
    criadoPorEmail: f['CriadoPorEmail'] as string | undefined,
    modificadoPorEmail: f['ModificadoPorEmail'] as string | undefined,
    created: item.createdDateTime,
    modified: item.lastModifiedDateTime,
  }
}

function mapearFiltrosParaOdata(filtros: FiltrosRisco): string {
  const partes: string[] = []
  if (filtros.status)           partes.push(`fields/Status eq '${filtros.status}'`)
  if (filtros.categoria)        partes.push(`fields/Categoria eq '${filtros.categoria}'`)
  if (filtros.nivelInerente)    partes.push(`fields/NivelInerente eq '${filtros.nivelInerente}'`)
  if (filtros.unidadeId)        partes.push(`fields/UnidadeId eq ${filtros.unidadeId}`)
  if (filtros.macroprocessoNome) partes.push(`fields/MacroprocessoNome eq '${filtros.macroprocessoNome}'`)
  if (filtros.riskOwnerEmail)   partes.push(`fields/RiskOwnerEmail eq '${filtros.riskOwnerEmail}'`)
  return partes.length > 0 ? `$filter=${partes.join(' and ')}&` : ''
}

export async function listarRiscos(
  filtros: FiltrosRisco = {},
  pagina = 1,
  tamanhoPagina = 50
): Promise<ResultadoPaginado<Risco>> {
  const skip = (pagina - 1) * tamanhoPagina
  const filtroOdata = mapearFiltrosParaOdata(filtros)
  const url = `${graphClient.listaUrl(LISTA)}?${filtroOdata}$expand=fields($select=${CAMPOS})&$top=${tamanhoPagina}&$skip=${skip}`

  const data = await graphClient.get<{ value: SpItem[]; '@odata.count'?: number }>(url)
  return {
    itens: data.value.map(mapearSpParaRisco),
    total: data['@odata.count'] ?? data.value.length,
    pagina,
    tamanhoPagina,
  }
}

export async function obterRisco(id: number): Promise<Risco> {
  const url = `${graphClient.listaUrl(LISTA)}/${id}?$expand=fields($select=${CAMPOS})`
  const data = await graphClient.get<SpItem>(url)
  return mapearSpParaRisco(data)
}

export async function criarRisco(dados: RiscoFormData, emailCriador: string): Promise<Risco> {
  const nivelInerente = calcularNivelRisco(dados.probabilidadeInerente, dados.impactoInerente)
  const nivelResidual = dados.probabilidadeResidual && dados.impactoResidual
    ? calcularNivelRisco(dados.probabilidadeResidual, dados.impactoResidual)
    : undefined

  const body = {
    fields: {
      Title: dados.nome,
      Descricao: dados.descricao,
      Categoria: dados.categoria,
      Causas: dados.causas,
      Consequencias: dados.consequencias,
      UnidadeId: dados.unidadeId,
      UnidadeNome: dados.unidadeNome,
      MacroprocessoNome: dados.macroprocessoNome,
      RiskOwnerEmail: dados.riskOwnerEmail,
      RiskOwnerNome: dados.riskOwnerNome,
      DataIdentificacao: dados.dataIdentificacao,
      ProbabilidadeInerente: dados.probabilidadeInerente,
      ImpactoInerente: dados.impactoInerente,
      NivelInerente: nivelInerente,
      ProbabilidadeResidual: dados.probabilidadeResidual,
      ImpactoResidual: dados.impactoResidual,
      NivelResidual: nivelResidual,
      Status: dados.status,
      FluxoEtapa: dados.fluxoEtapa,
      ProximaRevisao: dados.proximaRevisao,
      FrequenciaRevisao: dados.frequenciaRevisao,
      HistoricoOcorrencias: dados.historicoOcorrencias,
      NormativoRelacionado: dados.normativoRelacionado,
      Observacoes: dados.observacoes,
      CriadoPorEmail: emailCriador,
      ModificadoPorEmail: emailCriador,
    },
  }

  const data = await graphClient.post<SpItem>(graphClient.listaUrl(LISTA), body)
  return mapearSpParaRisco(data)
}

export async function atualizarRisco(
  id: number,
  dados: Partial<RiscoFormData>,
  emailModificador: string
): Promise<void> {
  const fields: Record<string, unknown> = { ...dados, ModificadoPorEmail: emailModificador }

  if (dados.probabilidadeInerente !== undefined && dados.impactoInerente !== undefined) {
    fields['NivelInerente'] = calcularNivelRisco(dados.probabilidadeInerente, dados.impactoInerente)
  }
  if (dados.probabilidadeResidual !== undefined && dados.impactoResidual !== undefined) {
    fields['NivelResidual'] = calcularNivelRisco(dados.probabilidadeResidual, dados.impactoResidual)
  }

  await graphClient.patch(`${graphClient.listaUrl(LISTA)}/${id}`, { fields })
}

export async function inativarRisco(id: number, emailModificador: string): Promise<void> {
  await atualizarRisco(id, { status: 'Encerrado' as Risco['status'] }, emailModificador)
}
