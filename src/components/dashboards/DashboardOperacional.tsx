import { Text, Card, makeStyles, tokens } from '@fluentui/react-components'
import { Risco } from '@/types/risco.types'
import { NivelRisco, StatusRisco } from '@/types/enums'
import { MatrizRiscos } from '@/components/riscos/MatrizRiscos'

const useStyles = makeStyles({
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '24px' },
  card: { padding: '16px', textAlign: 'center' },
  numero: { fontSize: tokens.fontSizeBase600, fontWeight: tokens.fontWeightBold },
})

interface Props { riscos: Risco[] }

export function DashboardOperacional({ riscos }: Props) {
  const styles = useStyles()
  const ativos = riscos.filter((r) => r.status === StatusRisco.Ativo || r.status === StatusRisco.EmMonitoramento)
  const criticos = ativos.filter((r) => r.nivelInerente === NivelRisco.Critico)
  const altos = ativos.filter((r) => r.nivelInerente === NivelRisco.Alto)
  const pendentes = riscos.filter((r) => r.status === StatusRisco.AguardandoValidacao)

  return (
    <div>
      <Text size={600} weight="semibold" block style={{ marginBottom: '16px' }}>Painel Operacional</Text>
      <div className={styles.grid}>
        <Card className={styles.card}><Text className={styles.numero}>{ativos.length}</Text><Text>Riscos Ativos</Text></Card>
        <Card className={styles.card}><Text className={styles.numero} style={{ color: '#B71C1C' }}>{criticos.length}</Text><Text>Críticos</Text></Card>
        <Card className={styles.card}><Text className={styles.numero} style={{ color: '#E65100' }}>{altos.length}</Text><Text>Altos</Text></Card>
        <Card className={styles.card}><Text className={styles.numero} style={{ color: '#F9A825' }}>{pendentes.length}</Text><Text>Aguardando Validação</Text></Card>
      </div>
      <Text size={400} weight="semibold" block style={{ marginBottom: '12px' }}>Matriz de Riscos</Text>
      <MatrizRiscos riscos={ativos} />
    </div>
  )
}
