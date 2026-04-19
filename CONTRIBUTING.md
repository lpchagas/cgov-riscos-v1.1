# Guia de Contribuição — cgov-riscos

## Fluxo de Trabalho com Git

Usamos o modelo **Feature Branch**:

1. Crie um branch a partir de `main` com o padrão: `feat/nome-da-funcionalidade` ou `fix/descricao-do-bug`.
2. Faça commits pequenos e descritivos em português, seguindo o padrão: `tipo: descrição curta`.
   - Tipos: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`
   - Exemplos: `feat: adicionar formulário de cadastro de risco`, `fix: corrigir cálculo de nível de risco`
3. Abra um Pull Request para `main` usando o template fornecido.
4. O PR deve ter pelo menos uma revisão aprovada antes do merge.

## Padrões de Código

- **TypeScript strict**: Nunca use `any`. Prefira tipos explícitos.
- **Componentes**: Um componente por arquivo, nomeados em PascalCase.
- **Serviços**: Toda chamada à Graph API deve estar em `src/services/`. Componentes não chamam a API diretamente.
- **Comentários**: Somente quando o "porquê" não é óbvio pelo código. Não comente o "o quê".

## Variáveis de Ambiente

Nunca inclua valores reais de credenciais em commits. Use sempre `.env.local` (ignorado pelo Git).

## Testes

- Novos serviços devem ter testes unitários em `tests/unit/services/`.
- Novas funções utilitárias devem ter testes em `tests/unit/utils/`.
- A cobertura mínima do projeto é de **70% de linhas**.

## Segurança

- Nunca exponha `client_secret` no frontend. O app usa fluxo delegado (PKCE), sem segredo.
- Não armazene dados sensíveis em `localStorage` ou `sessionStorage`.
- Toda escrita na lista de Auditoria deve ser feita pelo serviço `auditoria.service.ts`.
