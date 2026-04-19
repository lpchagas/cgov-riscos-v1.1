import { Text, Button, makeStyles } from '@fluentui/react-components'
import { ArrowDownloadRegular } from '@fluentui/react-icons'
import { useRiscos } from '@/hooks/useRiscos'
import { Loading } from '@/components/common/Loading'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { exportarParaExcel } from '@/utils/exportacao'

const useStyles = makeStyles({
  container: { padding: '24px' },
  acoes: { display: 'flex', gap: '12px', marginTop: '24px' },
})

export function Relatorios() {
  const styles = useStyles()
  const { riscos, carregando, erro, carregar } = useRiscos()

  if (carregando) return <Loading mensagem="Carregando dados para relatórios..." />
  if (erro) return <ErrorMessage mensagem={erro} onTentarNovamente={carregar} />

  return (
    <div className={styles.container}>
      <Text size={600} weight="semibold" block style={{ marginBottom: '8px' }}>Relatórios</Text>
      <Text size={300} block style={{ marginBottom: '24px' }}>
        Exportação do inventário de riscos para análise e prestação de contas.
      </Text>

      <div className={styles.acoes}>
        <Button
          icon={<ArrowDownloadRegular />}
          appearance="primary"
          onClick={() => exportarParaExcel(riscos, `riscos-icmbio-${new Date().toISOString().split('T')[0]}`)}
        >
          Exportar para Excel
        </Button>
      </div>

      <Text size={200} block style={{ marginTop: '16px', color: '#666' }}>
        Exportação para PDF e relatórios gerenciais personalizados serão implementados na Fase 5.
      </Text>
    </div>
  )
}
