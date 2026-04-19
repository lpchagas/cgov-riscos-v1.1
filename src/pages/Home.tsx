import { Text, makeStyles } from '@fluentui/react-components'
import { useAuth } from '@/hooks/useAuth'
import { useRiscos } from '@/hooks/useRiscos'
import { PerfilUsuario } from '@/types/enums'
import { DashboardOperacional } from '@/components/dashboards/DashboardOperacional'
import { DashboardTatico } from '@/components/dashboards/DashboardTatico'
import { DashboardEstrategico } from '@/components/dashboards/DashboardEstrategico'
import { Loading } from '@/components/common/Loading'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { useNavigate } from 'react-router-dom'

const useStyles = makeStyles({ container: { padding: '24px' } })

export function Home() {
  const styles = useStyles()
  const { usuario } = useAuth()
  const { riscos, carregando, erro, carregar } = useRiscos()
  const navigate = useNavigate()

  if (carregando) return <Loading mensagem="Carregando dados do painel..." />
  if (erro) return <ErrorMessage mensagem={erro} onTentarNovamente={carregar} />

  return (
    <div className={styles.container}>
      <Text size={700} weight="bold" block style={{ marginBottom: '8px' }}>
        Gestão de Riscos — ICMBio
      </Text>
      <Text size={300} block style={{ marginBottom: '24px' }}>
        Olá, {usuario?.nome}. Seu perfil: <strong>{usuario?.perfil}</strong>
      </Text>

      {(usuario?.perfil === PerfilUsuario.Diretor || usuario?.perfil === PerfilUsuario.Administrador) && (
        <DashboardEstrategico riscos={riscos} />
      )}

      {(usuario?.perfil === PerfilUsuario.LiderMacroprocesso) && (
        <DashboardTatico riscos={riscos} onAbrirRisco={(r) => navigate(`/inventario?id=${r.id}`)} />
      )}

      {(usuario?.perfil === PerfilUsuario.Gestor || usuario?.perfil === PerfilUsuario.Servidor) && (
        <DashboardOperacional riscos={riscos} />
      )}
    </div>
  )
}
