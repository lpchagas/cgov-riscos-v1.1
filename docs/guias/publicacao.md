# Guia de Publicação no Microsoft Teams

## Visão Geral

A publicação envolve dois passos independentes:
1. **Deploy do frontend** no Azure Static Web Apps.
2. **Publicação do pacote** no catálogo interno do Microsoft Teams.

---

## Passo 1 — Gerar o Build de Produção

```bash
npm run build
```

O build será gerado na pasta `dist/`. Verifique se não há erros de TypeScript ou lint antes de prosseguir.

---

## Passo 2 — Deploy no Azure Static Web Apps

O deploy acontece **automaticamente** via GitHub Actions quando há um push para o branch `main` (workflow `.github/workflows/deploy.yml`).

**Pré-requisito:** O secret `AZURE_STATIC_WEB_APPS_API_TOKEN` deve estar configurado no repositório GitHub (Settings → Secrets and variables → Actions). Este token é gerado ao criar o recurso Azure Static Web Apps.

**Para criar o recurso Azure Static Web Apps (uma única vez):**
1. Acesse o portal Azure com a conta da equipe.
2. Crie um novo recurso do tipo "Static Web App".
3. Vincule ao repositório GitHub `cgov-riscos`.
4. Escolha o plano **Free**.
5. Após criar, vá em "Manage deployment token" e copie o token para o secret do GitHub.

**URL de produção:** Após o primeiro deploy, o Azure fornecerá uma URL no formato `https://nome-aleatorio.azurestaticapps.net`. Esta URL deve ser adicionada:
- No `.env` de produção como `VITE_REDIRECT_URI`.
- Na lista de redirect URIs do App Registration no Entra ID (solicitar à TI).
- No `appPackage/manifest.json`, substituindo `{{TAB_ENDPOINT}}` e `{{TAB_DOMAIN}}`.

---

## Passo 3 — Gerar o Pacote do Teams (.zip)

1. Atualize o `appPackage/manifest.json` com os valores reais de produção:
   - `{{APP_ID}}` → Client ID do App Registration
   - `{{TAB_ENDPOINT}}` → URL do Azure Static Web Apps
   - `{{TAB_DOMAIN}}` → domínio (ex.: `nome-aleatorio.azurestaticapps.net`)

2. Adicione os ícones na pasta `appPackage/`:
   - `color.png` — 192×192 pixels, fundo colorido com o logotipo
   - `outline.png` — 32×32 pixels, ícone em branco sobre fundo transparente

3. Compacte os três arquivos em um `.zip`:
   ```bash
   cd appPackage
   zip cgov-riscos-teams.zip manifest.json color.png outline.png
   ```

> O `.zip` deve conter os arquivos **diretamente** na raiz, não em subpasta.

---

## Passo 4 — Publicar no Teams (via TI)

Encaminhe o arquivo `cgov-riscos-teams.zip` para a TI do ICMBio com a solicitação de publicação no catálogo interno do Teams.

A TI acessará o **Teams Admin Center** → Apps → "Upload an app" → "Upload to your org's app catalog".

Após publicação, o app estará disponível para todos os usuários do tenant ICMBio em "Apps criadas para ICMBio" dentro da loja do Teams.

---

## Sideloading para Desenvolvimento/Teste

Para testes antes da publicação oficial, a TI pode liberar o sideloading para uma conta específica:

1. Teams Admin Center → Teams apps → Setup policies → editar a política do usuário.
2. Ativar "Upload custom apps".
3. No Teams, vá em Apps → Manage your apps → Upload an app → selecione o `.zip`.
