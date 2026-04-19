import { Text, makeStyles } from '@fluentui/react-components'
import { useAuth } from '@/hooks/useAuth'
import { PerfilUsuario } from '@/types/enums'

const useStyles = makeStyles({ container: { padding: '24px' } })

export function Administracao() {
  const styles = useStyles()
  const { usuario } = useAuth()

  if (usuario?.perfil !== PerfilUsuario.Administrador) {
    return (
      <div className={styles.container}>
        <Text>Acesso restrito a administradores do sistema.</Text>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <Text size={600} weight="semibold" block style={{ marginBottom: '16px' }}>Administração do Sistema</Text>
      <Text size={300} block>
        Módulo de administração — gestão de estrutura organizacional, categorias e configurações.
        Implementação completa prevista para a Fase 6.
      </Text>
    </div>
  )
}
