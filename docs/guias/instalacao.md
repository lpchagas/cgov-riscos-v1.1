# Guia de Instalação e Configuração do Ambiente

## Pré-requisitos

1. **Node.js v22 LTS** — [nodejs.org](https://nodejs.org/)
   - Verificar: `node --version` (deve retornar `v22.x.x`)
2. **Git** — [git-scm.com](https://git-scm.com/)
3. **VS Code** — [code.visualstudio.com](https://code.visualstudio.com/)
4. Credenciais fornecidas pela TI do ICMBio (ver [checklist_ti.md](../infraestrutura/checklist_ti.md)):
   - `Client ID` do App Registration
   - `Tenant ID` do Microsoft 365 ICMBio
   - URL e ID do site SharePoint

---

## Passo 1 — Clonar o repositório

```bash
git clone https://github.com/SEU_USUARIO/cgov-riscos.git
cd cgov-riscos
```

## Passo 2 — Instalar as dependências

```bash
npm install
```

## Passo 3 — Configurar as variáveis de ambiente

Crie o arquivo `.env.local` copiando o modelo:

```bash
cp .env.example .env.local
```

Abra o `.env.local` no VS Code e preencha os valores:

```env
VITE_CLIENT_ID=cole-aqui-o-client-id
VITE_TENANT_ID=cole-aqui-o-tenant-id
VITE_SHAREPOINT_SITE_URL=https://icmbio.sharepoint.com/sites/gestaoderiscos
VITE_SHAREPOINT_SITE_ID=cole-aqui-o-id-do-site
VITE_REDIRECT_URI=https://localhost:3000
VITE_ENV=development
```

> Como obter o ID do site SharePoint:
> Acesse `https://icmbio.sharepoint.com/sites/gestaoderiscos/_api/site/id` no navegador (com sua conta institucional). O GUID retornado é o `VITE_SHAREPOINT_SITE_ID`.

## Passo 4 — Instalar as extensões do VS Code

Ao abrir o projeto no VS Code, uma notificação sugerirá instalar as extensões recomendadas. Clique em **Instalar todas**.

Ou instale manualmente via terminal:
```bash
code --install-extension TeamsDevApp.ms-teams-vscode-extension
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
```

## Passo 5 — Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

O app estará disponível em `https://localhost:3000`.

> **Certificado HTTPS:** Na primeira execução, o Vite gerará um certificado SSL local. Acesse `https://localhost:3000` no navegador e aceite o aviso de segurança. Isso é necessário porque o Microsoft Teams exige HTTPS.

## Passo 6 — Testar no Microsoft Teams (opcional)

1. No VS Code, abra o painel do **Teams Toolkit** (ícone na barra lateral).
2. Clique em **Preview Your Teams App**.
3. Selecione **Test in Teams** e faça login com sua conta institucional.

---

## Problemas Frequentes

**Erro: "AADSTS50011 — redirect URI mismatch"**  
A URI de redirecionamento `https://localhost:3000` não está cadastrada no App Registration. Solicite à TI que adicione esta URI na lista de redirect URIs do app.

**Erro ao acessar o SharePoint: "403 Forbidden"**  
O App Registration não tem permissão no site `gestaoderiscos`. A TI precisa configurar `Sites.Selected` para o site específico.

**Porta 3000 já em uso**  
Encerre o processo usando a porta: `npx kill-port 3000` e rode `npm run dev` novamente.
