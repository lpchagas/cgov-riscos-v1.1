import { useAuthContext } from '@/auth/AuthProvider'
import { PerfilUsuario } from '@/types/enums'

export function useAuth() {
  const { usuario, carregando, erro, login, logout, obterToken } = useAuthContext()

  const temPerfil = (...perfis: PerfilUsuario[]): boolean => {
    if (!usuario) return false
    return perfis.includes(usuario.perfil)
  }

  const podeEditar = temPerfil(
    PerfilUsuario.Administrador,
    PerfilUsuario.Diretor,
    PerfilUsuario.LiderMacroprocesso,
    PerfilUsuario.Gestor
  )

  const podeAprovar = temPerfil(
    PerfilUsuario.Administrador,
    PerfilUsuario.Diretor,
    PerfilUsuario.LiderMacroprocesso
  )

  const podeVerAuditoria = temPerfil(
    PerfilUsuario.Administrador,
    PerfilUsuario.Diretor,
    PerfilUsuario.LiderMacroprocesso
  )

  const ehAdmin = temPerfil(PerfilUsuario.Administrador)

  return {
    usuario,
    carregando,
    erro,
    login,
    logout,
    obterToken,
    temPerfil,
    podeEditar,
    podeAprovar,
    podeVerAuditoria,
    ehAdmin,
    autenticado: !!usuario,
  }
}
