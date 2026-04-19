import { PerfilUsuario } from './enums'

export interface Usuario {
  id: string
  nome: string
  email: string
  perfil: PerfilUsuario
  unidadeId?: number
  unidadeNome?: string
  foto?: string
}

export interface UnidadeOrganizacional {
  id: number
  nome: string
  sigla: string
  tipo: string
  parenteSigla?: string
  parenteNome?: string
  responsavelNome?: string
  responsavelEmail?: string
  macroprocessoNome?: string
  uf?: string
  ativo: boolean
}

export interface ResultadoPaginado<T> {
  itens: T[]
  total: number
  pagina: number
  tamanhoPagina: number
  proximaPagina?: string
}
