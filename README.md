# cgov-riscos v1.1 — Teams Tab App + PowerShell

> **Status:** Arquivado. Substituído por [cgov-riscos-v1.2](https://github.com/lpchagas/cgov-riscos-v1.2) (Power Platform).

Sistema de Gerenciamento de Riscos Organizacionais do ICMBio — versão 1.1.
Desenvolvido como aplicativo de aba (Tab App) no Microsoft Teams com React + TypeScript,
dados em Listas SharePoint e provisionamento automatizado via PowerShell + PnP.PowerShell.

## Sumário

- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Pré-requisitos](#pré-requisitos)
- [Configuração Inicial](#configuração-inicial)
- [Criação das Listas SharePoint](#criação-das-listas-sharepoint)
- [Desenvolvimento](#desenvolvimento)
- [Publicação no Teams](#publicação-no-teams)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Documentação](#documentação)

## Visão Geral

| Aspecto | Detalhe |
|---|---|
| **Plataforma** | Microsoft Teams Tab App |
| **Frontend** | React 18 + TypeScript + Fluent UI v2 |
| **Autenticação** | Microsoft Entra ID — SSO via MSAL.js |
| **Dados** | 13 Listas SharePoint Online |
| **Provisionamento** | PowerShell 7 + PnP.PowerShell |
| **Hospedagem** | Azure Static Web Apps |
| **CI/CD** | GitHub Actions |

## Arquitetura

```
Microsoft Teams Client
        │ Tab App (iframe HTTPS)
        ▼
React + TypeScript + Fluent UI 2
(Azure Static Web Apps)
        │ Microsoft Graph API + Bearer Token
        ▼
Microsoft 365 Tenant ICMBio
├── SharePoint Online (/sites/pgr-cgov)
│   └── 13 Listas de dados
├── Microsoft Entra ID
│   ├── App Registration (cgov-riscos)
│   └── Grupos de Segurança (RBAC)
└── Power Automate (notificações)
```

Consulte [docs/arquitetura/visao_geral.md](docs/arquitetura/visao_geral.md) para o diagrama detalhado.

## Pré-requisitos

### Desenvolvimento
- [Node.js](https://nodejs.org/) v22 LTS
- [VS Code](https://code.visualstudio.com/) com extensões recomendadas
- Git

### Infraestrutura (solicitar à TI do ICMBio)
- Site SharePoint: `https://icmbioe5.sharepoint.com/sites/pgr-cgov`
- App Registration no Entra ID com permissões delegadas
- Grupos de segurança RBAC

### Provisionamento das Listas
- [PowerShell 7+](https://github.com/PowerShell/PowerShell/releases)
- Módulo PnP.PowerShell 3.x
- Permissão de Proprietário no site SharePoint

## Configuração Inicial

```bash
# 1. Clone o repositório
git clone https://github.com/lpchagas/cgov-riscos-v1.1.git
cd cgov-riscos-v1.1

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com os valores da TI do ICMBio

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

O app estará disponível em `https://localhost:3000`.

## Criação das Listas SharePoint

As 13 listas do sistema são criadas via PowerShell usando PnP.PowerShell.

```powershell
# Pré-requisito: PowerShell 7+ instalado
# Install-Module PnP.PowerShell -Scope CurrentUser (primeira vez)

pwsh -File "infra\sharepoint\criar-listas.ps1" `
  -SiteUrl "https://icmbioe5.sharepoint.com/sites/pgr-cgov" `
  -ClientSecret "SEU_CLIENT_SECRET"
```

O script cria todas as listas, colunas, índices e dados iniciais automaticamente.
Consulte [docs/infraestrutura/sharepoint_listas.md](docs/infraestrutura/sharepoint_listas.md) para o schema completo.

## Desenvolvimento

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (HTTPS, porta 3000) |
| `npm run build` | Build de produção em `dist/` |
| `npm run test` | Testes automatizados |
| `npm run test:coverage` | Testes com relatório de cobertura |
| `npm run lint` | Verificação de qualidade de código |

## Publicação no Teams

Consulte [docs/guias/publicacao.md](docs/guias/publicacao.md).

1. `npm run build`
2. Deploy para Azure Static Web Apps
3. Atualizar `VITE_REDIRECT_URI` com a URL de produção
4. Publicar `appPackage/` no Teams Admin Center

## Estrutura do Projeto

```
cgov-riscos-v1.1/
├── appPackage/               # Manifesto do app Teams
├── docs/
│   ├── arquitetura/          # Diagramas e decisões técnicas
│   ├── guias/                # Instalação e publicação
│   └── infraestrutura/       # Checklist TI e spec das listas
├── infra/sharepoint/
│   ├── criar-listas.ps1      # Script PowerShell de provisionamento
│   └── schemas/              # Schemas JSON das 13 listas
├── src/
│   ├── auth/                 # MSAL.js — autenticação SSO
│   ├── components/           # Componentes React reutilizáveis
│   ├── hooks/                # React Hooks customizados
│   ├── pages/                # Páginas da aplicação
│   ├── services/             # Acesso à Microsoft Graph API
│   ├── types/                # Tipos TypeScript
│   └── utils/                # Funções utilitárias
└── tests/                    # Testes unitários e de integração
```

## Documentação

| Documento | Conteúdo |
|---|---|
| [Arquitetura](docs/arquitetura/visao_geral.md) | Diagrama de componentes, autenticação, RBAC |
| [Decisões Técnicas (ADRs)](docs/arquitetura/decisoes_tecnicas.md) | Registro de decisões de arquitetura |
| [Guia de Instalação](docs/guias/instalacao.md) | Configuração do ambiente de desenvolvimento |
| [Guia de Publicação](docs/guias/publicacao.md) | Deploy no Teams e Azure |
| [Checklist TI](docs/infraestrutura/checklist_ti.md) | Solicitações à equipe de TI |
| [Especificação das Listas](docs/infraestrutura/sharepoint_listas.md) | Schema das 13 listas SharePoint |

## Licença

Uso interno — Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio).
