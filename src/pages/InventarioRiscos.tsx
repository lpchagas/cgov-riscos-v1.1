import { useState } from 'react'
import { Text, Drawer, DrawerBody, DrawerHeader, DrawerHeaderTitle, Button, makeStyles } from '@fluentui/react-components'
import { DismissRegular } from '@fluentui/react-icons'
import { useRiscos } from '@/hooks/useRiscos'
import { ListaRiscos } from '@/components/riscos/ListaRiscos'
import { FormRisco } from '@/components/riscos/FormRisco'
import { DetalheRisco } from '@/components/riscos/DetalheRisco'
import { FluxoAprovacao } from '@/components/aprovacao/FluxoAprovacao'
import { Paginacao } from '@/components/common/Paginacao'
import { Loading } from '@/components/common/Loading'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { usePaginacao } from '@/hooks/usePaginacao'
import { Risco } from '@/types/risco.types'
import { FluxoEtapa, OperacaoAuditoria, TipoEntidadeAuditoria } from '@/types/enums'
import { registrarAuditoria } from '@/services/auditoria.service'
import { useAuth } from '@/hooks/useAuth'

const useStyles = makeStyles({ container: { padding: '24px' } })

export function InventarioRiscos() {
  const styles = useStyles()
  const { usuario } = useAuth()
  const { pagina, tamanhoPagina, proximaPagina, paginaAnterior } = usePaginacao()
  const { riscos, total, carregando, erro, carregar, criar, atualizar } = useRiscos({}, pagina, tamanhoPagina)

  const [riscoSelecionado, setRiscoSelecionado] = useState<Risco | null>(null)
  const [modoDrawer, setModoDrawer] = useState<'detalhe' | 'form' | null>(null)
  const [salvando, setSalvando] = useState(false)

  function abrirNovo() { setRiscoSelecionado(null); setModoDrawer('form') }
  function abrirEdicao(r: Risco) { setRiscoSelecionado(r); setModoDrawer('form') }
  function abrirDetalhe(r: Risco) { setRiscoSelecionado(r); setModoDrawer('detalhe') }
  function fechar() { setModoDrawer(null); setRiscoSelecionado(null) }

  async function salvar(dados: Parameters<typeof criar>[0]) {
    setSalvando(true)
    try {
      if (riscoSelecionado) await atualizar(riscoSelecionado.id, dados)
      else await criar(dados)
      fechar()
    } finally {
      setSalvando(false)
    }
  }

  async function aprovar(comentario: string) {
    if (!riscoSelecionado || !usuario) return
    await atualizar(riscoSelecionado.id, { fluxoEtapa: FluxoEtapa.Homologado })
    await registrarAuditoria({ entidadeTipo: TipoEntidadeAuditoria.Risco, entidadeId: riscoSelecionado.id, entidadeNome: riscoSelecionado.nome, usuarioEmail: usuario.email, usuarioNome: usuario.nome, operacao: OperacaoAuditoria.Aprovar, valorNovo: comentario })
    fechar()
  }

  async function rejeitar(comentario: string) {
    if (!riscoSelecionado || !usuario) return
    await atualizar(riscoSelecionado.id, { fluxoEtapa: FluxoEtapa.Gestor })
    await registrarAuditoria({ entidadeTipo: TipoEntidadeAuditoria.Risco, entidadeId: riscoSelecionado.id, entidadeNome: riscoSelecionado.nome, usuarioEmail: usuario.email, usuarioNome: usuario.nome, operacao: OperacaoAuditoria.Rejeitar, valorNovo: comentario })
    fechar()
  }

  async function escalar(comentario: string) {
    if (!riscoSelecionado || !usuario) return
    await atualizar(riscoSelecionado.id, { fluxoEtapa: FluxoEtapa.Diretor })
    await registrarAuditoria({ entidadeTipo: TipoEntidadeAuditoria.Risco, entidadeId: riscoSelecionado.id, entidadeNome: riscoSelecionado.nome, usuarioEmail: usuario.email, usuarioNome: usuario.nome, operacao: OperacaoAuditoria.Escalar, valorNovo: comentario })
    fechar()
  }

  if (carregando) return <Loading mensagem="Carregando inventário de riscos..." />
  if (erro) return <ErrorMessage mensagem={erro} onTentarNovamente={carregar} />

  return (
    <div className={styles.container}>
      <Text size={600} weight="semibold" block style={{ marginBottom: '16px' }}>Inventário de Riscos</Text>

      <ListaRiscos riscos={riscos} onNovo={abrirNovo} onEditar={abrirEdicao} onDetalhar={abrirDetalhe} />
      <Paginacao pagina={pagina} total={total} tamanhoPagina={tamanhoPagina} onPaginaAnterior={paginaAnterior} onProximaPagina={proximaPagina} />

      <Drawer open={modoDrawer !== null} position="end" size="medium" onOpenChange={(_, { open }) => !open && fechar()}>
        <DrawerHeader>
          <DrawerHeaderTitle action={<Button appearance="subtle" icon={<DismissRegular />} onClick={fechar} />}>
            {modoDrawer === 'form' ? (riscoSelecionado ? 'Editar Risco' : 'Novo Risco') : riscoSelecionado?.nome ?? ''}
          </DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>
          {modoDrawer === 'form' && (
            <FormRisco dadosIniciais={riscoSelecionado ?? undefined} onSalvar={salvar} onCancelar={fechar} salvando={salvando} />
          )}
          {modoDrawer === 'detalhe' && riscoSelecionado && (
            <>
              <DetalheRisco risco={riscoSelecionado} />
              <FluxoAprovacao risco={riscoSelecionado} onAprovar={aprovar} onRejeitar={rejeitar} onEscalar={escalar} />
            </>
          )}
        </DrawerBody>
      </Drawer>
    </div>
  )
}
