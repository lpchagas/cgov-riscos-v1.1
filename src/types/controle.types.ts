import { TipoControle, EficaciaControle } from './enums'

export interface Controle {
  id: number
  riscoId: number
  riscoNome?: string
  nome: string
  descricao: string
  tipo: TipoControle
  responsavelEmail: string
  responsavelNome: string
  periodicidade: string
  eficacia: EficaciaControle
  dataUltimaAvaliacao?: string
  observacoes?: string
  created: string
  modified: string
}

export type ControleFormData = Omit<Controle, 'id' | 'created' | 'modified'>
