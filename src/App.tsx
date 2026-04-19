import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { FluentProvider, makeStyles, tokens, Button, Text } from '@fluentui/react-components'
import { app as teamsApp } from '@microsoft/teams-js'
import { temaClaro } from './theme'
import { AuthProvider } from './auth/AuthProvider'
import { configurarTokenProvider } from './services/graphClient'
import { useAuth } from './hooks/useAuth'
import { Home } from './pages/Home'
import { InventarioRiscos } from './pages/InventarioRiscos'
import { Tratamento } from './pages/Tratamento'
import { Monitoramento } from './pages/Monitoramento'
import { Relatorios } from './pages/Relatorios'
import { Administracao } from './pages/Administracao'
import { PerfilUsuario } from './types/enums'

const useStyles = makeStyles({
  layout: { display: 'flex', flexDirection: 'column', height: '100vh' },
  navbar: {
    display: 'flex', alignItems: 'center', gap: '4px', padding: '8px 16px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
    background: tokens.colorNeutralBackground1,
  },
  logo: { marginRight: '16px', color: tokens.colorBrandForeground1 },
  main: { flex: 1, overflow: 'auto' },
  navLink: {
    padding: '6px 12px', borderRadius: tokens.borderRadiusMedium,
    textDecoration: 'none', color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
    ':hover': { background: tokens.colorNeutralBackground2 },
  },
  navLinkAtivo: { color: tokens.colorBrandForeground1, fontWeight: tokens.fontWeightSemibold },
  usuario: { marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' },
})

function AppConteudo() {
  const styles = useStyles()
  const { usuario, carregando, login, logout, obterToken, autenticado } = useAuth()

  useEffect(() => {
    configurarTokenProvider(obterToken)
  }, [obterToken])

  useEffect(() => {
    teamsApp.initialize().catch(() => {})
  }, [])

  if (carregando) return <div style={{ padding: '48px', textAlign: 'center' }}>Iniciando sessão...</div>
  if (!autenticado) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '16px' }}>
        <Text size={700} weight="bold">Gestão de Riscos — ICMBio</Text>
        <Text>Faça login com sua conta institucional para continuar.</Text>
        <Button appearance="primary" onClick={login}>Entrar com conta ICMBio</Button>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <div className={styles.layout}>
        <nav className={styles.navbar}>
          <Text weight="bold" className={styles.logo}>ICMBio · Riscos</Text>
          <NavLink to="/" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkAtivo : ''}`}>Início</NavLink>
          <NavLink to="/inventario" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkAtivo : ''}`}>Inventário</NavLink>
          <NavLink to="/tratamento" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkAtivo : ''}`}>Tratamento</NavLink>
          <NavLink to="/monitoramento" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkAtivo : ''}`}>Monitoramento</NavLink>
          <NavLink to="/relatorios" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkAtivo : ''}`}>Relatórios</NavLink>
          {usuario?.perfil === PerfilUsuario.Administrador && (
            <NavLink to="/administracao" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkAtivo : ''}`}>Administração</NavLink>
          )}
          <div className={styles.usuario}>
            <Text size={200}>{usuario?.nome}</Text>
            <Button appearance="subtle" size="small" onClick={logout}>Sair</Button>
          </div>
        </nav>
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/inventario" element={<InventarioRiscos />} />
            <Route path="/tratamento" element={<Tratamento />} />
            <Route path="/monitoramento" element={<Monitoramento />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/administracao" element={<Administracao />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <FluentProvider theme={temaClaro}>
      <AuthProvider>
        <AppConteudo />
      </AuthProvider>
    </FluentProvider>
  )
}
