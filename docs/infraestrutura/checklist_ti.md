# Checklist de Solicitações à TI do ICMBio

**Projeto:** Sistema de Gerenciamento de Riscos Organizacionais  
**Solicitante:** Coordenação de Governança  
**Referência:** Requisitos do Projeto v1.1 — Seção 11

Este checklist deve ser encaminhado formalmente à TI corporativa do ICMBio (CGTI) para viabilizar o desenvolvimento e a operação do sistema. Cada item é um pré-requisito de uma fase do projeto.

---

## Item 1 — Site do SharePoint Online

**Fase:** 0A  
**Urgência:** Alta — desbloqueador da Fase 1

Criar um **Site do SharePoint Online** dedicado ao sistema de gestão de riscos.

- **URL sugerida:** `https://icmbio.sharepoint.com/sites/gestaoderiscos`
- **Tipo de site:** Site de comunicação (Communication Site)
- **Permissões iniciais:**
  - Proprietário: conta de serviço da Coordenação de Governança
  - Membros: grupo de segurança `cgov-riscos-gestores` (a criar no item 3)

**Informação necessária após criação:** ID do site (GUID), obtido via Graph API em `GET https://graph.microsoft.com/v1.0/sites/icmbio.sharepoint.com:/sites/gestaoderiscos`.

---

## Item 2 — Listas do SharePoint Online

**Fase:** 0A  
**Urgência:** Alta — desbloqueador da Fase 2

Criar as seguintes listas no site `gestaoderiscos`, conforme especificação de colunas em [sharepoint_listas.md](sharepoint_listas.md):

| Lista | Finalidade |
|---|---|
| `Riscos` | Inventário principal de riscos |
| `Controles` | Controles internos associados a riscos |
| `AcoesTratamento` | Ações dos planos de tratamento |
| `Avaliacoes` | Histórico de avaliações periódicas |
| `Comentarios` | Comunicação interna por risco |
| `Auditoria` | Trilha de alterações (append-only) |
| `EstruturaOrganizacional` | UCs, NGIs, CGs, GRs, Diretorias |
| `CategoriasRisco` | Tabela de categorias e domínios |

**Atenção:** As colunas de cada lista devem ser criadas conforme o schema detalhado no documento `sharepoint_listas.md`. As colunas marcadas como **indexadas** são obrigatórias para evitar o limite de visualização de 5.000 itens.

---

## Item 3 — Grupos de Segurança no Microsoft Entra ID

**Fase:** 0A  
**Urgência:** Alta — necessário para o controle de acesso (RBAC)

Criar os seguintes grupos de segurança no Microsoft Entra ID:

| Nome do Grupo | Perfil | Descrição |
|---|---|---|
| `cgov-riscos-servidores` | Servidor (Consulta) | Acesso de leitura à própria unidade |
| `cgov-riscos-gestores` | Gestor (CRUD) | Chefes de UCs, NGIs, Coordenadores |
| `cgov-riscos-lideres` | Líder de Macroprocesso | Coordenadores-Gerais e Gerentes Regionais |
| `cgov-riscos-diretores` | Diretor | Diretores de área e Presidência |
| `cgov-riscos-admins` | Administrador do Sistema | Coordenação de Governança |

**Responsável por popular os grupos:** TI do ICMBio, em conjunto com a Coordenação de Governança para indicação dos membros iniciais.

---

## Item 4 — Registro do Aplicativo (App Registration) no Entra ID

**Fase:** 0A  
**Urgência:** Alta — desbloqueador da Fase 1 (autenticação)

Registrar o aplicativo no Microsoft Entra ID com as seguintes configurações:

**Nome do aplicativo:** `cgov-riscos`

**Tipo de conta:** Somente contas deste diretório organizacional (single tenant)

**URIs de redirecionamento:**
- `https://localhost:3000` (desenvolvimento)
- URL do Azure Static Web Apps (a informar após deploy — produção)
- `https://localhost:3000/auth-end` (para fluxo SSO do Teams)

**Permissões da API (delegadas — sem consentimento de administrador para cada usuário):**

| Permissão | Escopo | Motivo |
|---|---|---|
| `User.Read` | Microsoft Graph | Ler perfil do usuário logado |
| `Sites.Selected` | Microsoft Graph | Ler e escrever apenas no site `gestaoderiscos` |
| `GroupMember.Read.All` | Microsoft Graph | Verificar membros dos grupos de segurança para RBAC |

> **Importante:** Usar `Sites.Selected` em vez de `Sites.ReadWrite.All`. A permissão `Sites.Selected` exige que a TI configure explicitamente quais sites o app pode acessar — é mais segura e segue o princípio do menor privilégio.

**Informações a retornar à equipe de desenvolvimento:**
- `Application (client) ID`
- `Directory (tenant) ID`

---

## Item 5 — Publicação do Pacote no Microsoft Teams

**Fase:** Final (após homologação)  
**Urgência:** Baixa na fase inicial

Publicar o pacote do aplicativo Teams (arquivo `.zip` fornecido pela equipe de desenvolvimento) no **catálogo de aplicativos interno** do Teams do ICMBio, via Teams Admin Center.

Alternativamente, para o ambiente de desenvolvimento, **liberar o sideloading** para a conta da Coordenação de Governança, permitindo instalação direta do pacote para testes.

---

## Resumo de Prioridades

| Item | Urgência | Bloqueia |
|---|---|---|
| 1 — Site SharePoint | Alta | Criação das listas |
| 2 — Listas SharePoint | Alta | Módulos de cadastro e avaliação |
| 3 — Grupos Entra ID | Alta | Controle de acesso (RBAC) |
| 4 — App Registration | Alta | Autenticação e login |
| 5 — Publicação Teams | Baixa | Deploy final em produção |
