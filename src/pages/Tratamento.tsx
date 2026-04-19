import { Text, makeStyles } from '@fluentui/react-components'
import { Loading } from '@/components/common/Loading'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useRiscos } from '@/hooks/useRiscos'
import { StatusRisco } from '@/types/enums'

const useStyles = makeStyles({ container: { padding: '24px' } })

export function Tratamento() {
  const styles = useStyles()
  const { riscos, carregando, erro, carregar } = useRiscos({ status: StatusRisco.Ativo })

  if (carregando) return <Loading mensagem="Carregando planos de tratamento..." />
  if (erro) return <ErrorMessage mensagem={erro} onTentarNovamente={carregar} />

  return (
    <div className={styles.container}>
      <Text size={600} weight="semibold" block style={{ marginBottom: '16px' }}>Planos de Tratamento</Text>
      <Text size={300} block style={{ marginBottom: '24px' }}>
        {riscos.length} risco(s) ativo(s) com planos de tratamento em andamento.
      </Text>
      {/* TODO Fase 3: implementar ListaAcoes por risco */}
      <Text>Módulo de tratamento detalhado será implementado na Fase 3.</Text>
    </div>
  )
}
