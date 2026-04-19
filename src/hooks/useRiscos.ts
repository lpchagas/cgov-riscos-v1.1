import { useState, useEffect, useCallback } from 'react'
import { Risco, FiltrosRisco } from '@/types/risco.types'
import { listarRiscos, criarRisco, atualizarRisco, inativarRisco } from '@/services/riscos.service'
import { registrarAuditoria } from '@/services/auditoria.service'
import { OperacaoAuditoria, TipoEntidadeAuditoria } from '@/types/enums'
import { useAuth } from './useAuth'

export function useRiscos(filtros: FiltrosRisco = {}, pagina = 1, tamanhoPagina = 50) {
  const { usuario } = useAuth()
  const [riscos, setRiscos] = useState<Risco[]>([])
  const [total, setTotal] = useState(0)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  const carregar = useCallback(async () => {
    setCarregando(true)
    setErro(null)
    try {
      const resultado = await listarRiscos(filtros, pagina, tamanhoPagina)
      setRiscos(resultado.itens)
      setTotal(resultado.total)
    } catch {
      setErro('Não foi possível carregar os riscos. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }, [JSON.stringify(filtros), pagina, tamanhoPagina])

  useEffect(() => { carregar() }, [carregar])

  async function criar(dados: Parameters<typeof criarRisco>[0]) {
    if (!usuario) throw new Error('Usuário não autenticado')
    const novo = await criarRisco(dados, usuario.email)
    await registrarAuditoria({
      entidadeTipo: TipoEntidadeAuditoria.Risco,
      entidadeId: novo.id,
      entidadeNome: novo.nome,
      usuarioEmail: usuario.email,
      usuarioNome: usuario.nome,
      operacao: OperacaoAuditoria.Criar,
    })
    await carregar()
    return novo
  }

  async function atualizar(id: number, dados: Parameters<typeof atualizarRisco>[1]) {
    if (!usuario) throw new Error('Usuário não autenticado')
    await atualizarRisco(id, dados, usuario.email)
    await registrarAuditoria({
      entidadeTipo: TipoEntidadeAuditoria.Risco,
      entidadeId: id,
      usuarioEmail: usuario.email,
      usuarioNome: usuario.nome,
      operacao: OperacaoAuditoria.Editar,
    })
    await carregar()
  }

  async function inativar(id: number) {
    if (!usuario) throw new Error('Usuário não autenticado')
    await inativarRisco(id, usuario.email)
    await registrarAuditoria({
      entidadeTipo: TipoEntidadeAuditoria.Risco,
      entidadeId: id,
      usuarioEmail: usuario.email,
      usuarioNome: usuario.nome,
      operacao: OperacaoAuditoria.Excluir,
    })
    await carregar()
  }

  return { riscos, total, carregando, erro, carregar, criar, atualizar, inativar }
}
