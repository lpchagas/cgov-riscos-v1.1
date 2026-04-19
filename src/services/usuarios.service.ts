import { graphClient } from './graphClient'
import { UnidadeOrganizacional } from '@/types/usuario.types'

const LISTA_ESTRUTURA = 'EstruturaOrganizacional'

export async function listarUnidades(apenasAtivas = true): Promise<UnidadeOrganizacional[]> {
  const filtro = apenasAtivas ? '?$filter=fields/Ativo eq true&$expand=fields' : '?$expand=fields'
  const url = `${graphClient.listaUrl(LISTA_ESTRUTURA)}${filtro}`
  const data = await graphClient.get<{ value: Array<{ id: string; fields: Record<string, unknown> }> }>(url)
  return data.value.map((item) => ({
    id: Number(item.id),
    nome: item.fields['Title'] as string,
    sigla: item.fields['Sigla'] as string,
    tipo: item.fields['Tipo'] as string,
    parenteSigla: item.fields['ParenteSigla'] as string | undefined,
    parenteNome: item.fields['ParenteNome'] as string | undefined,
    responsavelNome: item.fields['ResponsavelNome'] as string | undefined,
    responsavelEmail: item.fields['ResponsavelEmail'] as string | undefined,
    macroprocessoNome: item.fields['MacroprocessoNome'] as string | undefined,
    uf: item.fields['UF'] as string | undefined,
    ativo: Boolean(item.fields['Ativo']),
  }))
}

export async function buscarUsuario(email: string): Promise<{ nome: string; email: string; foto?: string }> {
  const url = `https://graph.microsoft.com/v1.0/users/${email}?$select=displayName,mail,userPrincipalName`
  const data = await graphClient.get<{ displayName: string; mail?: string; userPrincipalName: string }>(url)
  return { nome: data.displayName, email: data.mail ?? data.userPrincipalName }
}
