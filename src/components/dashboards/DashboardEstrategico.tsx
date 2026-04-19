import { Text, Card, makeStyles, tokens, Badge } from '@fluentui/react-components'
import { Risco } from '@/types/risco.types'
import { NivelRisco, CategoriaRisco, StatusRisco } from '@/types/enums'
import { MatrizRiscos } from '@/components/riscos/MatrizRiscos'

const useStyles = makeStyles({
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '24px' },
  card: { padding: '16px', textAlign: 'center' },
  numero: { fontSize: tokens.fontSizeBase700, fontWeight: tokens.fontWeightBold },
  secao: { marginBottom: '32px' },
})

interface Props { riscos: Risco[] }

export function DashboardEstrategico({ riscos }: Props) {
  const styles = useStyles()

  const ativos = riscos.filter((r) => r.status !== StatusRisco.Encerrado)
  const porNivel = Object.values(NivelRisco).map((nivel) => ({
    nivel,
    total: ativos.filter((r) => r.nivelInerente === nivel).length,
  }))
  const porCategoria = Object.values(CategoriaRisco).map((cat) => ({
    categoria: cat,
    total: ativos.filter((r) => r.categoria === cat).length,
  })).filter((c) => c.total > 0)

  const COR: Record<NivelRisco, string> = {
    [NivelRisco.Baixo]: '#2E7D32', [NivelRisco.Medio]: '#F9A825',
    [NivelRisco.Alto]: '#E65100', [NivelRisco.Critico]: '#B71C1C',
  }

  return (
    <div>
      <Text size={600} weight="semibold" block style={{ marginBottom: '16px' }}>Painel Estratégico — Institucional</Text>

      <div className={styles.secao}>
        <Text size={400} weight="semibold" block style={{ marginBottom: '12px' }}>Distribuição por Nível</Text>
        <div className={styles.grid}>
          {porNivel.map(({ nivel, total }) => (
            <Card key={nivel} className={styles.card}>
              <Text className={styles.numero} style={{ color: COR[nivel] }}>{total}</Text>
              <Badge color={nivel === NivelRisco.Critico ? 'danger' : nivel === NivelRisco.Alto ? 'severe' : nivel === NivelRisco.Medio ? 'warning' : 'success'}>{nivel}</Badge>
            </Card>
          ))}
        </div>
      </div>

      <div className={styles.secao}>
        <Text size={400} weight="semibold" block style={{ marginBottom: '12px' }}>Distribuição por Categoria</Text>
        <div className={styles.grid}>
          {porCategoria.map(({ categoria, total }) => (
            <Card key={categoria} className={styles.card}>
              <Text className={styles.numero}>{total}</Text>
              <Text size={200}>{categoria}</Text>
            </Card>
          ))}
        </div>
      </div>

      <div className={styles.secao}>
        <Text size={400} weight="semibold" block style={{ marginBottom: '12px' }}>Matriz Institucional de Riscos</Text>
        <MatrizRiscos riscos={ativos} />
      </div>
    </div>
  )
}
