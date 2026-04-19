import { Button, Text, makeStyles, tokens, Textarea, Field } from '@fluentui/react-components'
import { useState } from 'react'
import { Risco } from '@/types/risco.types'
import { FluxoEtapa, StatusRisco, PerfilUsuario } from '@/types/enums'
import { useAuth } from '@/hooks/useAuth'

const useStyles = makeStyles({
  container: { display: 'flex', flexDirection: 'column', gap: '16px' },
  acoes: { display: 'flex', gap: '8px' },
  etapa: {
    padding: '12px', borderRadius: tokens.borderRadiusMedium,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
  },
})

interface Props {
  risco: Risco
  onAprovar: (comentario: string) => Promise<void>
  onRejeitar: (comentario: string) => Promise<void>
  onEscalar: (comentario: string) => Promise<void>
}

export function FluxoAprovacao({ risco, onAprovar, onRejeitar, onEscalar }: Props) {
  const styles = useStyles()
  const { usuario, temPerfil } = useAuth()
  const [comentario, setComentario] = useState('')
  const [salvando, setSalvando] = useState(false)

  if (risco.status !== StatusRisco.AguardandoValidacao) return null

  const podeValidar =
    (risco.fluxoEtapa === FluxoEtapa.Gestor && temPerfil(PerfilUsuario.LiderMacroprocesso, PerfilUsuario.Administrador)) ||
    (risco.fluxoEtapa === FluxoEtapa.LiderMacroprocesso && temPerfil(PerfilUsuario.Diretor, PerfilUsuario.Administrador))

  if (!podeValidar || !usuario) return null

  async function executar(acao: (c: string) => Promise<void>) {
    setSalvando(true)
    try { await acao(comentario) } finally { setSalvando(false) }
  }

  return (
    <div className={styles.container}>
      <div className={styles.etapa}>
        <Text weight="semibold">Ação de validação — Etapa: {risco.fluxoEtapa}</Text>
      </div>
      <Field label="Comentário (opcional)">
        <Textarea value={comentario} onChange={(_, d) => setComentario(d.value)} rows={3} />
      </Field>
      <div className={styles.acoes}>
        <Button appearance="primary" disabled={salvando} onClick={() => executar(onAprovar)}>Aprovar</Button>
        <Button appearance="secondary" disabled={salvando} onClick={() => executar(onRejeitar)}>Rejeitar</Button>
        {risco.fluxoEtapa !== FluxoEtapa.Diretor && (
          <Button appearance="subtle" disabled={salvando} onClick={() => executar(onEscalar)}>Escalar</Button>
        )}
      </div>
    </div>
  )
}
