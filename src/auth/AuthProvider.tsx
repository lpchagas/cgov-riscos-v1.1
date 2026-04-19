import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { PublicClientApplication, AccountInfo } from '@azure/msal-browser'
import { MsalProvider, useMsal } from '@azure/msal-react'
import { msalConfig, loginRequest, graphTokenRequest } from './authConfig'
import { PerfilUsuario } from '@/types/enums'
import { Usuario } from '@/types/usuario.types'

export const msalInstance = new PublicClientApplication(msalConfig)

interface AuthContextValue {
  usuario: Usuario | null
  carregando: boolean
  erro: string | null
  login: () => Promise<void>
  logout: () => void
  obterToken: () => Promise<string>
}

const AuthContext = createContext<AuthContextValue | null>(null)

function AuthProviderInterno({ children }: { children: ReactNode }) {
  const { instance, accounts } = useMsal()
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    if (accounts.length > 0) {
      carregarPerfil(accounts[0])
    } else {
      setCarregando(false)
    }
  }, [accounts])

  async function carregarPerfil(account: AccountInfo) {
    try {
      setCarregando(true)
      const token = await obterTokenInterno(account)
      const perfil = await resolverPerfil(token)

      setUsuario({
        id: account.localAccountId,
        nome: account.name ?? '',
        email: account.username,
        perfil,
      })
    } catch (e) {
      setErro('Falha ao carregar perfil do usuário.')
    } finally {
      setCarregando(false)
    }
  }

  async function obterTokenInterno(account: AccountInfo): Promise<string> {
    const response = await instance.acquireTokenSilent({
      ...graphTokenRequest,
      account,
    })
    return response.accessToken
  }

  async function resolverPerfil(token: string): Promise<PerfilUsuario> {
    const headers = { Authorization: `Bearer ${token}` }
    const response = await fetch(
      'https://graph.microsoft.com/v1.0/me/memberOf?$select=displayName',
      { headers }
    )
    const data = await response.json() as { value: Array<{ displayName: string }> }
    const grupos = data.value.map((g) => g.displayName)

    if (grupos.includes('cgov-riscos-admins'))    return PerfilUsuario.Administrador
    if (grupos.includes('cgov-riscos-diretores'))  return PerfilUsuario.Diretor
    if (grupos.includes('cgov-riscos-lideres'))    return PerfilUsuario.LiderMacroprocesso
    if (grupos.includes('cgov-riscos-gestores'))   return PerfilUsuario.Gestor
    return PerfilUsuario.Servidor
  }

  async function login() {
    try {
      await instance.loginPopup(loginRequest)
    } catch (e) {
      setErro('Falha ao realizar login.')
    }
  }

  function logout() {
    instance.logoutPopup()
    setUsuario(null)
  }

  async function obterToken(): Promise<string> {
    if (!accounts[0]) throw new Error('Usuário não autenticado')
    return obterTokenInterno(accounts[0])
  }

  return (
    <AuthContext.Provider value={{ usuario, carregando, erro, login, logout, obterToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <MsalProvider instance={msalInstance}>
      <AuthProviderInterno>{children}</AuthProviderInterno>
    </MsalProvider>
  )
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthContext deve ser usado dentro de AuthProvider')
  return ctx
}
