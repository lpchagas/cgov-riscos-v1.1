import { Text, Badge, Button, makeStyles } from '@fluentui/react-components'
import { Risco } from '@/types/risco.types'
import { StatusRisco } from '@/types/enums'
import { formatarData } from '@/utils/formatadores'

const useStyles = makeStyles({
  lista: { display: 'flex', flexDirection: 'column', gap: '8px' },
  item: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px' },
  info: { display: 'flex', flexDirection: 'column', gap: '4px' },
})

interface Props {
  riscos: Risco[]
  onAbrirRisco: (risco: Risco) => void
}

export function PainelPendencias({ riscos, onAbrirRisco }: Props) {
  const styles = useStyles()
  const pendentes = riscos.filter((r) => r.status === StatusRisco.AguardandoValidacao)

  if (pendentes.length === 0) {
    return <Text>Nenhuma pendência de validação.</Text>
  }

  return (
    <div className={styles.lista}>
      {pendentes.map((r) => (
        <div key={r.id} className={styles.item}>
          <div className={styles.info}>
            <Text weight="semibold">{r.nome}</Text>
            <Text size={200}>{r.unidadeNome} · Etapa: {r.fluxoEtapa}</Text>
            <Text size={200}>Identificado em {formatarData(r.dataIdentificacao)}</Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Badge color="warning">{r.nivelInerente}</Badge>
            <Button size="small" onClick={() => onAbrirRisco(r)}>Avaliar</Button>
          </div>
        </div>
      ))}
    </div>
  )
}
