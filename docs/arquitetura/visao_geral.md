# Visão Geral da Arquitetura

## Diagrama de Componentes

```
┌──────────────────────────────────────────────────────────┐
│               Microsoft Teams Client                     │
│          (Desktop / Web / Mobile)                        │
└──────────────────────┬───────────────────────────────────┘
                       │  Tab App (iframe HTTPS)
┌──────────────────────▼───────────────────────────────────┐
│     Frontend React + TypeScript + Fluent UI 2            │
│     Hospedagem: Azure Static Web Apps (gratuito)         │
│                                                          │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐   │
│  │  src/pages  │  │src/components│  │  src/services  │   │
│  │  (roteamento│  │(UI reutilizá-│  │(Graph API calls│   │
│  │  principal) │  │vel por módulo│  │via MSAL token) │   │
│  └─────────────┘  └──────────────┘  └───────┬────────┘   │
└──────────────────────────────────────────────┼───────────┘
                                               │  Microsoft Graph API (HTTPS)
┌──────────────────────────────────────────────▼───────────┐
│              Microsoft 365 Tenant ICMBio                 │
│                                                          │
│  ┌────────────────────────┐  ┌────────────────────── ┐   │
│  │   SharePoint Online    │  │  Microsoft Entra ID   │   │
│  │   /sites/gestaoderiscos│  │  (Autenticação SSO)   │   │
│  │                        │  │  Grupos de Segurança  │   │
│  │  - Lista: Riscos       │  │  (RBAC)               │   │
│  │  - Lista: Controles    │  └────────────────────── ┘   │
│  │  - Lista: Acoes        │                              │
│  │  - Lista: Avaliacoes   │  ┌────────────────────── ┐   │
│  │  - Lista: Comentarios  │  │   Power Automate      │   │
│  │  - Lista: Auditoria    │  │  (complementar —      │   │
│  │  - Lista: EstrutOrg    │  │  notificações simples)│   │
│  │  - Lista: Categorias   │  └────────────────────── ┘   │
│  └────────────────────────┘                              │
└──────────────────────────────────────────────────────────┘
```

## Fluxo de Autenticação

```
Usuário abre o app no Teams
        │
        ▼
teams-js: getAuthToken()
        │ (retorna token SSO do Teams)
        ▼
MSAL.js: acquireTokenSilent()
        │ (troca por token de acesso Graph API)
        ▼
Graph API com Bearer Token
        │
        ▼
SharePoint Lists / Entra ID Groups
```

## Camadas da Aplicação

| Camada | Localização | Responsabilidade |
|---|---|---|
| Apresentação | `src/pages/`, `src/components/` | Renderização da UI com Fluent UI 2 |
| Estado/Lógica | `src/hooks/` | Estado React, regras de negócio simples |
| Acesso a Dados | `src/services/` | Chamadas à Graph API, nunca nos componentes |
| Autenticação | `src/auth/` | Configuração MSAL, provider de contexto |
| Tipos | `src/types/` | Contratos TypeScript entre camadas |
| Utilitários | `src/utils/` | Funções puras sem efeitos colaterais |

## Controle de Acesso (RBAC)

O perfil do usuário é determinado verificando a qual grupo Entra ID ele pertence:

```
GroupMember.Read.All → verificar grupos do usuário logado
        │
        ├─ cgov-riscos-admins      → perfil: Administrador
        ├─ cgov-riscos-diretores   → perfil: Diretor
        ├─ cgov-riscos-lideres     → perfil: Líder de Macroprocesso
        ├─ cgov-riscos-gestores    → perfil: Gestor
        └─ (nenhum dos acima)      → perfil: Servidor (somente leitura)
```

A verificação é feita no hook `useAuth.ts` e o perfil é disponibilizado via contexto React para toda a aplicação.
