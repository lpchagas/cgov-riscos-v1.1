import { EstrategiaTratamento, StatusAcao } from './enums'

export interface AcaoTratamento {
  id: number
  riscoId: number
  riscoNome?: string
  descricao: string
  estrategia: EstrategiaTratamento
  responsavelEmail: string
  responsavelNome: string
  prazo: string
  status: StatusAcao
  percentualConclusao: number
  observacoes?: string
  created: string
  modified: string
}

export type AcaoTratamentoFormData = Omit<AcaoTratamento, 'id' | 'created' | 'modified'>
