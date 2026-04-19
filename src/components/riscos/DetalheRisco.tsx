import { Text, Badge, Divider, makeStyles, tokens } from '@fluentui/react-components'
import { Risco } from '@/types/risco.types'
import { NivelRisco } from '@/types/enums'
import { formatarData } from '@/utils/formatadores'

const COR_NIVEL: Record<NivelRisco, 'success' | 'warning' | 'severe' | 'danger'> = {
  [NivelRisco.Baixo]: 'success', [NivelRisco.Medio]: 'warning',
  [NivelRisco.Alto]: 'severe', [NivelRisco.Critico]: 'danger',
}

const useStyles = makeStyles({
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', padding: '8px 0' },
  campo: { display: 'flex', flexDirection: 'column', gap: '4px' },
  label: { color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase200 },
})

interface Props { risco: Risco }

export function DetalheRisco({ risco }: Props) {
  const styles = useStyles()
  return (
    <div>
      <div className={styles.grid}>
        <div className={styles.campo}>
          <Text className={styles.label}>Categoria</Text>
          <Text>{risco.categoria}</Text>
        </div>
        <div className={styles.campo}>
          <Text className={styles.label}>Status</Text>
          <Text>{risco.status}</Text>
        </div>
        <div className={styles.campo}>
          <Text className={styles.label}>Unidade</Text>
          <Text>{risco.unidadeNome}</Text>
        </div>
        <div className={styles.campo}>
          <Text className={styles.label}>Risk Owner</Text>
          <Text>{risco.riskOwnerNome}</Text>
        </div>
        <div className={styles.campo}>
          <Text className={styles.label}>Nível de Risco Inerente</Text>
          <Badge color={COR_NIVEL[risco.nivelInerente]}>{risco.nivelInerente}</Badge>
        </div>
        {risco.nivelResidual && (
          <div className={styles.campo}>
            <Text className={styles.label}>Nível de Risco Residual</Text>
            <Badge color={COR_NIVEL[risco.nivelResidual]}>{risco.nivelResidual}</Badge>
          </div>
        )}
      </div>
      <Divider />
      <div style={{ padding: '8px 0' }}>
        <Text className={styles.label} block>Causas</Text>
        <Text>{risco.causas}</Text>
      </div>
      <div style={{ padding: '8px 0' }}>
        <Text className={styles.label} block>Consequências</Text>
        <Text>{risco.consequencias}</Text>
      </div>
      {risco.proximaRevisao && (
        <div style={{ padding: '8px 0' }}>
          <Text className={styles.label} block>Próxima Revisão</Text>
          <Text>{formatarData(risco.proximaRevisao)}</Text>
        </div>
      )}
    </div>
  )
}
