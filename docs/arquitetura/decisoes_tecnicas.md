# Decisões Técnicas — cgov-riscos v1.1

Registro de decisões de arquitetura (ADRs) tomadas durante o desenvolvimento da v1.1.

---

## ADR-001: React + TypeScript como framework frontend

**Status:** Aceito  
**Data:** 2026-04-18

**Contexto:** Necessidade de UI rica para gerenciamento de riscos dentro do Microsoft Teams.

**Decisão:** React 18 com TypeScript e Fluent UI v2 (biblioteca de componentes Microsoft).

**Consequências:**
- Boa integração visual com o ecossistema Microsoft
- Necessidade de Node.js e pipeline de build
- Substituído por Power Apps na v1.2 para eliminar dependências de TI

---

## ADR-002: SharePoint Lists como banco de dados

**Status:** Aceito (mantido na v1.2)  
**Data:** 2026-04-18

**Contexto:** Organização já usa Microsoft 365; necessidade de dados estruturados sem banco externo.

**Decisão:** 13 Listas SharePoint Online como camada de persistência.

**Consequências:**
- Sem custo adicional (incluso no M365)
- RBAC nativo via permissões SharePoint
- Limite de 5.000 itens por view sem índices (contornado com colunas indexadas)

---

## ADR-003: Azure Static Web Apps para hospedagem

**Status:** Aceito  
**Data:** 2026-04-18

**Contexto:** Necessidade de HTTPS obrigatório para Teams Tab Apps.

**Decisão:** Azure Static Web Apps (tier gratuito) para hospedar o build React.

**Consequências:**
- Deploy automático via GitHub Actions
- URL estável para o App Registration no Entra ID
- Eliminado na v1.2 (Power Apps hospeda nativamente)

---

## ADR-004: MSAL.js para autenticação SSO

**Status:** Aceito  
**Data:** 2026-04-18

**Contexto:** Teams Tab Apps exigem autenticação integrada com o Microsoft Entra ID.

**Decisão:** MSAL.js com fluxo PKCE para obter tokens delegados da Graph API.

**Consequências:**
- SSO transparente para usuários já logados no Teams
- Requer App Registration com permissões delegadas configuradas pela TI
- Complexidade de configuração motivou migração para Power Platform (v1.2)

---

## ADR-005: PnP.PowerShell para provisionamento das listas

**Status:** Aceito  
**Data:** 2026-04-18

**Contexto:** As 13 listas SharePoint precisam ser criadas com colunas, índices e dados iniciais.

**Decisão:** Script PowerShell usando o módulo PnP.PowerShell 3.x.

**Consequências:**
- Provisionamento repetível e versionado
- Requer Client Secret do App Registration (bloqueado por política do tenant ICMBio)
- Na v1.2, substituído por fluxo Power Automate (sem necessidade de admin consent)

---

## ADR-006: Migração para Power Platform (v1.2)

**Status:** Implementado  
**Data:** 2026-04-18

**Contexto:** Dificuldades com App Registration (requer Global Admin), instalação de ferramentas
de desenvolvimento e hospedagem no Azure.

**Decisão:** Migrar para Microsoft Power Platform (Power Apps Canvas + Power Automate)
gerenciado via VS Code + pac CLI.

**Consequências:**
- Elimina dependência de Node.js, Azure e App Registration
- Usa autenticação nativa do Power Apps (pré-aprovada no tenant)
- Listas SharePoint criadas via Power Automate web (sem admin consent)
- Veja: [cgov-riscos-v1.2](https://github.com/lpchagas/cgov-riscos-v1.2)
