import { graphClient } from './graphClient'
import { OperacaoAuditoria, TipoEntidadeAuditoria } from '@/types/enums'

const LISTA = 'Auditoria'

export interface RegistroAuditoria {
  entidadeTipo: TipoEntidadeAuditoria
  entidadeId: number
  entidadeNome?: string
  usuarioEmail: string
  usuarioNome: string
  operacao: OperacaoAuditoria
  campoAlterado?: string
  valorAnterior?: unknown
  valorNovo?: unknown
}

export async function registrarAuditoria(registro: RegistroAuditoria): Promise<void> {
  const body = {
    fields: {
      Title: `${registro.operacao} — ${registro.entidadeTipo} #${registro.entidadeId}`,
      EntidadeTipo: registro.entidadeTipo,
      EntidadeId: registro.entidadeId,
      EntidadeNome: registro.entidadeNome ?? '',
      UsuarioEmail: registro.usuarioEmail,
      UsuarioNome: registro.usuarioNome,
      DataHora: new Date().toISOString(),
      Operacao: registro.operacao,
      CampoAlterado: registro.campoAlterado ?? '',
      ValorAnterior: registro.valorAnterior !== undefined ? JSON.stringify(registro.valorAnterior) : '',
      ValorNovo: registro.valorNovo !== undefined ? JSON.stringify(registro.valorNovo) : '',
    },
  }

  await graphClient.post(graphClient.listaUrl(LISTA), body)
}
