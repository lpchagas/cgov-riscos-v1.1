import { makeStyles, Text, tokens } from '@fluentui/react-components'
import { Risco } from '@/types/risco.types'
import { NivelRisco } from '@/types/enums'
import { calcularNivelRisco } from '@/utils/calculoRisco'

const COR_NIVEL: Record<NivelRisco, string> = {
  [NivelRisco.Baixo]:   '#2E7D32',
  [NivelRisco.Medio]:   '#F9A825',
  [NivelRisco.Alto]:    '#E65100',
  [NivelRisco.Critico]: '#B71C1C',
}

const useStyles = makeStyles({
  grid: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', maxWidth: '600px' },
  celula: {
    height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center',
    borderRadius: tokens.borderRadiusMedium, cursor: 'pointer', position: 'relative',
  },
  badge: {
    position: 'absolute', top: '4px', right: '4px',
    background: 'rgba(0,0,0,0.4)', color: '#fff',
    borderRadius: '50%', width: '20px', height: '20px',
    fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  legenda: { display: 'flex', gap: '16px', marginTop: '12px', flexWrap: 'wrap' },
  legendaItem: { display: 'flex', alignItems: 'center', gap: '6px' },
  legendaCor: { width: '14px', height: '14px', borderRadius: '3px' },
})

interface Props {
  riscos: Risco[]
  onSelecionarCelula?: (probabilidade: number, impacto: number, riscos: Risco[]) => void
}

export function MatrizRiscos({ riscos, onSelecionarCelula }: Props) {
  const styles = useStyles()

  function riscosNaCelula(prob: number, imp: number) {
    return riscos.filter((r) => r.probabilidadeInerente === prob && r.impactoInerente === imp)
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: '4px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', paddingRight: '8px' }}>
          {[5, 4, 3, 2, 1].map((p) => (
            <Text key={p} size={200} style={{ textAlign: 'right' }}>{p}</Text>
          ))}
        </div>
        <div>
          <div className={styles.grid}>
            {[5, 4, 3, 2, 1].flatMap((prob) =>
              [1, 2, 3, 4, 5].map((imp) => {
                const nivel = calcularNivelRisco(prob, imp)
                const lista = riscosNaCelula(prob, imp)
                return (
                  <div
                    key={`${prob}-${imp}`}
                    className={styles.celula}
                    style={{ backgroundColor: COR_NIVEL[nivel] + '88' }}
                    onClick={() => onSelecionarCelula?.(prob, imp, lista)}
                    title={`P${prob} × I${imp} — ${nivel} (${lista.length} risco${lista.length !== 1 ? 's' : ''})`}
                  >
                    {lista.length > 0 && <span className={styles.badge}>{lista.length}</span>}
                  </div>
                )
              })
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', paddingTop: '4px' }}>
            {[1, 2, 3, 4, 5].map((i) => <Text key={i} size={200}>{i}</Text>)}
          </div>
        </div>
      </div>
      <div className={styles.legenda}>
        {Object.entries(COR_NIVEL).map(([nivel, cor]) => (
          <div key={nivel} className={styles.legendaItem}>
            <div className={styles.legendaCor} style={{ backgroundColor: cor }} />
            <Text size={200}>{nivel}</Text>
          </div>
        ))}
      </div>
      <Text size={100} style={{ display: 'block', marginTop: '4px', color: tokens.colorNeutralForeground3 }}>
        Eixo X: Impacto (1–5) | Eixo Y: Probabilidade (1–5)
      </Text>
    </div>
  )
}
