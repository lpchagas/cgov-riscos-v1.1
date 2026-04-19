import { Text, Card, makeStyles, tokens } from '@fluentui/react-components'
import { Risco } from '@/types/risco.types'
import { NivelRisco, StatusRisco } from '@/types/enums'
import { PainelPendencias } from '@/components/aprovacao/PainelPendencias'

const useStyles = makeStyles({
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' },
  card: { padding: '16px' },
  numero: { fontSize: tokens.fontSizeBase600, fontWeight: tokens.fontWeightBold },
})

interface Props {
  riscos: Risco[]
  onAbrirRisco: (risco: Risco) => void
}

export function DashboardTatico({ riscos, onAbrirRisco }: Props) {
  const styles = useStyles()

  const porUnidade = riscos.reduce<Record<string, number>>((acc, r) => {
    acc[r.unidadeNome] = (acc[r.unidadeNome] ?? 0) + 1
    return acc
  }, {})

  const criticosPorUnidade = riscos
    .filter((r) => r.nivelInerente === NivelRisco.Critico)
    .reduce<Record<string, number>>((acc, r) => {
      acc[r.unidadeNome] = (acc[r.unidadeNome] ?? 0) + 1
      return acc
    }, {})

  return (
    <div>
      <Text size={600} weight="semibold" block style={{ marginBottom: '16px' }}>Painel Tático — Macroprocesso</Text>
      <div className={styles.grid}>
        {Object.entries(porUnidade).map(([unidade, total]) => (
          <Card key={unidade} className={styles.card}>
            <Text weight="semibold" block>{unidade}</Text>
            <Text className={styles.numero}>{total}</Text>
            <Text size={200}>riscos totais</Text>
            {criticosPorUnidade[unidade] && (
              <Text size={200} style={{ color: '#B71C1C' }}>{criticosPorUnidade[unidade]} crítico(s)</Text>
            )}
          </Card>
        ))}
      </div>
      <Text size={400} weight="semibold" block style={{ marginBottom: '12px' }}>Pendências de Validação</Text>
      <PainelPendencias riscos={riscos} onAbrirRisco={onAbrirRisco} />
    </div>
  )
}
