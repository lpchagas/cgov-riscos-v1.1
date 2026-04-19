# Changelog — cgov-riscos v1.1

Todas as mudanças notáveis deste projeto estão documentadas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

## [1.1.0] — 2026-04-18

### Adicionado
- Scaffold do projeto React + TypeScript + Fluent UI v2
- Configuração do Microsoft Teams Tab App (appPackage/)
- Autenticação SSO via MSAL.js (src/auth/)
- Estrutura de componentes, páginas, serviços e hooks
- Script PowerShell `criar-listas.ps1` para provisionamento das 13 listas SharePoint
- Schemas JSON de todas as 13 listas (infra/sharepoint/schemas/)
- Documentação de arquitetura com diagrama de componentes
- Decisões técnicas registradas como ADRs
- Guia de instalação e publicação no Teams
- Checklist para equipe de TI do ICMBio
- CI via GitHub Actions (validação de build)

### Decisão de Arquitetura
- Substituído por cgov-riscos-v1.2 (Power Platform) em razão da complexidade
  de configuração do App Registration no Entra ID e da necessidade de
  acesso à equipe de TI para permissões de administrador.

## [Não publicado — v1.2]
Ver repositório [cgov-riscos-v1.2](https://github.com/lpchagas/cgov-riscos-v1.2).
