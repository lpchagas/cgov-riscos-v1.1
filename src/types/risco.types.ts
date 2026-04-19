import {
  CategoriaRisco,
  NivelRisco,
  StatusRisco,
  FluxoEtapa,
  FrequenciaRevisao,
} from './enums'

export interface Risco {
  id: number
  nome: string
  descricao: string
  categoria: CategoriaRisco
  causas: string
  consequencias: string
  unidadeId: number
  unidadeNome: string
  macroprocessoNome: string
  riskOwnerEmail: string
  riskOwnerNome: string
  dataIdentificacao: string
  probabilidadeInerente: number
  impactoInerente: number
  nivelInerente: NivelRisco
  probabilidadeResidual?: number
  impactoResidual?: number
  nivelResidual?: NivelRisco
  status: StatusRisco
  fluxoEtapa?: FluxoEtapa
  historicoOcorrencias?: string
  normativoRelacionado?: string
  proximaRevisao?: string
  frequenciaRevisao?: FrequenciaRevisao
  observacoes?: string
  criadoPorEmail?: string
  modificadoPorEmail?: string
  created: string
  modified: string
}

export type RiscoFormData = Omit<
  Risco,
  'id' | 'nivelInerente' | 'nivelResidual' | 'created' | 'modified' | 'criadoPorEmail' | 'modificadoPorEmail'
>

export interface FiltrosRisco {
  status?: StatusRisco
  categoria?: CategoriaRisco
  nivelInerente?: NivelRisco
  unidadeId?: number
  macroprocessoNome?: string
  riskOwnerEmail?: string
}
