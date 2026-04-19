# Especificação das Listas do SharePoint

**Projeto:** cgov-riscos  
**Versão do modelo:** 2.0 (modelo unificado)  
**Site:** `https://icmbio.sharepoint.com/sites/gestaoderiscos`

Este documento especifica as colunas de cada lista. Deve ser entregue à TI junto com o [checklist_ti.md](checklist_ti.md).

> 🔍 Colunas marcadas devem ser **indexadas** (obrigatório para listas com potencial de superar 5.000 itens).  
> `*` indica campo **obrigatório** (não pode ficar em branco).  
> `Denorm.` indica campo denormalizado — armazena o valor do relacionamento para evitar chamadas extras à Graph API.

---

## Visão Geral — 12 Listas

| # | Lista | Finalidade | Relacionamentos |
|---|---|---|---|
| 1 | `EstruturaOrganizacional` | Cadastro de unidades do ICMBio | Base para Processos e Riscos |
| 2 | `Processos` | Macroprocessos e processos por unidade | Filho de EstruturaOrganizacional |
| 3 | `CategoriasRisco` | Domínios de classificação de riscos | Base para Riscos |
| 4 | `Riscos` | Inventário principal de riscos | Entidade central |
| 5 | `Controles` | Controles internos por risco | Filho de Riscos |
| 6 | `AvaliacoesRisco` | Histórico de avaliações de probabilidade/impacto | Filho de Riscos |
| 7 | `PlanosTratamento` | Planos de resposta ao risco | Filho de Riscos |
| 8 | `AcoesTratamento` | Ações que compõem cada plano | Filho de PlanosTratamento |
| 9 | `Evidencias` | Documentos e comprovantes (polimórfico) | Filho de Risco, Controle, Plano ou Ação |
| 10 | `RevisoesRisco` | Revisões periódicas com decisão sobre o risco | Filho de Riscos |
| 11 | `EventosRisco` | Registro de materialização do risco | Filho de Riscos |
| 12 | `Comentarios` | Comunicação interna por risco | Filho de Riscos |
| 13 | `Auditoria` | Trilha imutável de todas as alterações | Polimórfico |

> **Nota:** A lista `Auditoria` é a 13ª lista mas não conta como entidade de negócio — é infraestrutura de rastreabilidade.

---

## Lista 1: EstruturaOrganizacional

Cadastro hierárquico de todas as unidades do ICMBio.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Nome da Unidade `*` | Linha de texto | Coluna padrão | 🔍 |
| `CodigoUnidade` | Código da Unidade `*` | Linha de texto | Ex.: `COMAN-001` | 🔍 |
| `Sigla` | Sigla `*` | Linha de texto | Ex.: `PARNA-ITA` | 🔍 |
| `Tipo` | Tipo `*` | Opção | UC; NGI; Centro de Pesquisa; Coordenação; Gerência Regional; Diretoria; Presidência | 🔍 |
| `ParenteSigla` | Sigla da Unidade Superior | Linha de texto | | |
| `ParenteNome` | Nome da Unidade Superior | Linha de texto | | |
| `ResponsavelNome` | Nome do Responsável | Linha de texto | | |
| `ResponsavelEmail` | E-mail do Responsável | Linha de texto | | |
| `MacroprocessoNome` | Macroprocesso | Linha de texto | | |
| `UF` | UF | Linha de texto | Para UCs e GRs | |
| `Ativo` | Ativo | Sim/Não | Padrão: Sim | |

---

## Lista 2: Processos

Macroprocessos e processos organizacionais por unidade.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Nome do Processo `*` | Linha de texto | | 🔍 |
| `CodigoProcesso` | Código do Processo `*` | Linha de texto | Ex.: `PROC-GEST-001` | 🔍 |
| `UnidadeId` | ID da Unidade `*` | Número | FK → EstruturaOrganizacional.id | 🔍 |
| `UnidadeNome` | Nome da Unidade | Linha de texto | Denorm. | |
| `Descricao` | Descrição | Várias linhas de texto | | |
| `Ativo` | Ativo | Sim/Não | Padrão: Sim | |

---

## Lista 3: CategoriasRisco

Tabela de domínios de risco. Administrada pelo perfil Admin.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Nome da Categoria `*` | Linha de texto | | 🔍 |
| `CodigoCategoria` | Código `*` | Linha de texto | Ex.: `CAT-EST` | |
| `TipoRisco` | Tipo de Risco `*` | Opção | Estratégico; Operacional; Compliance; Financeiro; Reputacional; Ambiental | |
| `Descricao` | Descrição | Várias linhas de texto | | |
| `Cor` | Cor (hex) | Linha de texto | Ex.: `#1B5E3B` | |
| `Ativa` | Ativa | Sim/Não | Padrão: Sim | |

**Dados iniciais (seed):**

| CodigoCategoria | Title | TipoRisco | Cor |
|---|---|---|---|
| CAT-EST | Risco Estratégico | Estratégico | #1B5E3B |
| CAT-OPE | Risco Operacional | Operacional | #1565C0 |
| CAT-COM | Risco de Compliance | Compliance | #4A148C |
| CAT-FIN | Risco Financeiro | Financeiro | #E65100 |
| CAT-REP | Risco Reputacional | Reputacional | #880E4F |
| CAT-AMB | Risco Ambiental | Ambiental | #33691E |

---

## Lista 4: Riscos

Entidade central do sistema — inventário principal de riscos organizacionais.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Título do Risco `*` | Linha de texto | | 🔍 |
| `CodigoRisco` | Código do Risco `*` | Linha de texto | Ex.: `CGOV-RISCO-2026-001` | 🔍 |
| `Descricao` | Descrição `*` | Várias linhas de texto | | |
| `UnidadeId` | ID da Unidade `*` | Número | FK → EstruturaOrganizacional.id | 🔍 |
| `UnidadeNome` | Unidade Responsável | Linha de texto | Denorm. | |
| `ProcessoId` | ID do Processo `*` | Número | FK → Processos.id | 🔍 |
| `ProcessoNome` | Processo | Linha de texto | Denorm. | |
| `CategoriaId` | ID da Categoria `*` | Número | FK → CategoriasRisco.id | 🔍 |
| `CategoriaNome` | Categoria | Linha de texto | Denorm. | |
| `ProprietarioEmail` | E-mail do Proprietário `*` | Linha de texto | Risk Owner | |
| `ProprietarioNome` | Nome do Proprietário `*` | Linha de texto | | |
| `Origem` | Origem `*` | Opção | Autoavaliação; Auditoria Interna; CGU; TCU; Incidente; Outro | |
| `Causa` | Causa `*` | Várias linhas de texto | | |
| `Consequencia` | Consequência `*` | Várias linhas de texto | | |
| `Status` | Status `*` | Opção | Rascunho; Aguardando Validação; Ativo; Em Monitoramento; Encerrado | 🔍 |
| `FluxoEtapa` | Etapa do Fluxo | Opção | Gestor; Líder de Macroprocesso; Diretor; Homologado | |
| `DataIdentificacao` | Data de Identificação `*` | Data e hora | Somente data | |
| `ProbabilidadeInerente` | Probabilidade Inerente `*` | Número | 1 a 5 | |
| `ImpactoInerente` | Impacto Inerente `*` | Número | 1 a 5 | |
| `NivelInerente` | Nível Inerente | Opção | Baixo; Médio; Alto; Crítico | 🔍 |
| `ProbabilidadeResidual` | Probabilidade Residual | Número | 1 a 5 | |
| `ImpactoResidual` | Impacto Residual | Número | 1 a 5 | |
| `NivelResidual` | Nível Residual | Opção | Baixo; Médio; Alto; Crítico | 🔍 |
| `NormativoRelacionado` | Normativo Relacionado | Linha de texto | | |
| `ProximaRevisao` | Próxima Revisão | Data e hora | Somente data | 🔍 |
| `FrequenciaRevisao` | Frequência de Revisão | Opção | Mensal; Trimestral; Semestral; Anual | |
| `Observacoes` | Observações | Várias linhas de texto | | |
| `CriadoPorEmail` | Criado por | Linha de texto | Preenchido automaticamente | |
| `ModificadoPorEmail` | Modificado por | Linha de texto | Preenchido automaticamente | |

---

## Lista 5: Controles

Controles internos associados a cada risco. Base para justificar o nível residual.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Nome do Controle `*` | Linha de texto | | |
| `RiscoId` | ID do Risco `*` | Número | FK → Riscos.id | 🔍 |
| `RiscoNome` | Nome do Risco | Linha de texto | Denorm. | |
| `Descricao` | Descrição `*` | Várias linhas de texto | | |
| `Tipo` | Tipo `*` | Opção | Preventivo; Detectivo; Corretivo | |
| `ResponsavelEmail` | E-mail do Responsável `*` | Linha de texto | | |
| `ResponsavelNome` | Nome do Responsável `*` | Linha de texto | | |
| `Periodicidade` | Periodicidade `*` | Opção | Contínuo; Diário; Semanal; Mensal; Trimestral; Semestral; Anual | |
| `Eficacia` | Eficácia | Opção | Adequado; Parcialmente Adequado; Inadequado; Não Avaliado | |
| `DataUltimaAvaliacao` | Data da Última Avaliação | Data e hora | Somente data | |
| `Observacoes` | Observações | Várias linhas de texto | | |

---

## Lista 6: AvaliacoesRisco

Histórico de avaliações de probabilidade e impacto. Separado de `RevisoesRisco` — avaliar é reclassificar o risco; revisar é decidir sobre seu tratamento.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Título (auto) | Linha de texto | Ex.: `Avaliação 2026-T1 — CGOV-RISCO-001` | |
| `RiscoId` | ID do Risco `*` | Número | FK → Riscos.id | 🔍 |
| `RiscoNome` | Nome do Risco | Linha de texto | Denorm. | |
| `TipoAvaliacao` | Tipo de Avaliação `*` | Opção | Periódica; Evento; Revisão Extraordinária | |
| `Probabilidade` | Probabilidade `*` | Número | 1 a 5 | |
| `Impacto` | Impacto `*` | Número | 1 a 5 | |
| `NivelCalculado` | Nível Calculado (score) | Número | Prob × Impacto (1–25) | |
| `ApetiteRisco` | Apetite a Risco | Opção | Aversão; Cautela; Tolerância; Propensão | |
| `DataAvaliacao` | Data da Avaliação `*` | Data e hora | Somente data | 🔍 |
| `AvaliadorEmail` | E-mail do Avaliador `*` | Linha de texto | | |
| `AvaliadorNome` | Nome do Avaliador `*` | Linha de texto | | |
| `Justificativa` | Justificativa `*` | Várias linhas de texto | | |

---

## Lista 7: PlanosTratamento

Planos de resposta ao risco. Um risco pode ter múltiplos planos com estratégias distintas.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Título do Plano `*` | Linha de texto | | |
| `CodigoPlano` | Código do Plano `*` | Linha de texto | Ex.: `CGOV-PLANO-2026-001` | 🔍 |
| `RiscoId` | ID do Risco `*` | Número | FK → Riscos.id | 🔍 |
| `RiscoNome` | Nome do Risco | Linha de texto | Denorm. | |
| `Estrategia` | Estratégia `*` | Opção | Mitigar; Aceitar; Transferir; Evitar | |
| `DescricaoPlano` | Descrição do Plano `*` | Várias linhas de texto | | |
| `ResponsavelEmail` | E-mail do Responsável `*` | Linha de texto | | |
| `ResponsavelNome` | Nome do Responsável `*` | Linha de texto | | |
| `DataInicio` | Data de Início | Data e hora | Somente data | |
| `DataFimPrevista` | Previsão de Conclusão `*` | Data e hora | Somente data | 🔍 |
| `Status` | Status `*` | Opção | Não Iniciado; Em Andamento; Concluído; Cancelado | 🔍 |
| `CustoEstimado` | Custo Estimado (R$) | Número | Opcional | |

---

## Lista 8: AcoesTratamento

Ações que compõem cada plano de tratamento.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Descrição da Ação `*` | Linha de texto | | |
| `CodigoAcao` | Código da Ação `*` | Linha de texto | Ex.: `CGOV-ACAO-2026-001` | 🔍 |
| `PlanoId` | ID do Plano `*` | Número | FK → PlanosTratamento.id | 🔍 |
| `PlanoNome` | Nome do Plano | Linha de texto | Denorm. | |
| `ResponsavelEmail` | E-mail do Responsável `*` | Linha de texto | | |
| `ResponsavelNome` | Nome do Responsável `*` | Linha de texto | | |
| `DataInicio` | Data de Início | Data e hora | Somente data | |
| `DataFimPrevista` | Previsão de Conclusão `*` | Data e hora | Somente data | 🔍 |
| `DataConclusao` | Data de Conclusão Real | Data e hora | Somente data | |
| `Status` | Status `*` | Opção | Não Iniciado; Em Andamento; Concluído; Cancelado; Atrasado | 🔍 |
| `PercentualConclusao` | % de Conclusão | Número | 0 a 100 | |
| `ResultadoEsperado` | Resultado Esperado | Várias linhas de texto | | |
| `Observacoes` | Observações | Várias linhas de texto | | |

---

## Lista 9: Evidencias

Documentos e comprovantes vinculados a riscos, controles, planos ou ações. Usa padrão polimórfico — um único campo indica o tipo de entidade à qual a evidência pertence.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Título da Evidência `*` | Linha de texto | | |
| `ContextoTipo` | Tipo de Contexto `*` | Opção | Risco; Controle; Plano; Acao | 🔍 |
| `ContextoId` | ID do Contexto `*` | Número | ID na entidade de origem | 🔍 |
| `ContextoNome` | Nome do Contexto | Linha de texto | Denorm. | |
| `TipoEvidencia` | Tipo de Evidência `*` | Opção | Documento; Foto; Link; Relatório; Ata; Outro | |
| `Descricao` | Descrição `*` | Várias linhas de texto | | |
| `ArquivoOuLink` | Arquivo ou Link | Linha de texto | URL do arquivo no SharePoint ou link externo | |
| `DataRegistro` | Data de Registro `*` | Data e hora | Somente data | 🔍 |
| `RegistradoPorEmail` | E-mail de quem registrou `*` | Linha de texto | | |
| `RegistradoPorNome` | Nome de quem registrou `*` | Linha de texto | | |

> **Nota de implementação:** O arquivo físico deve ser armazenado na Biblioteca de Documentos do site SharePoint (`gestaoderiscos/Documents`). O campo `ArquivoOuLink` armazena a URL gerada pelo SharePoint após o upload.

---

## Lista 10: RevisoesRisco

Registro de revisões periódicas com decisão formal sobre o risco. Diferente de `AvaliacoesRisco`, que reclassifica probabilidade/impacto — aqui o revisor decide o que fazer com o risco.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Título (auto) | Linha de texto | Ex.: `Revisão 2026-T1 — CGOV-RISCO-001` | |
| `RiscoId` | ID do Risco `*` | Número | FK → Riscos.id | 🔍 |
| `RiscoNome` | Nome do Risco | Linha de texto | Denorm. | |
| `DataRevisao` | Data da Revisão `*` | Data e hora | Somente data | 🔍 |
| `RevisorEmail` | E-mail do Revisor `*` | Linha de texto | | |
| `RevisorNome` | Nome do Revisor `*` | Linha de texto | | |
| `Decisao` | Decisão `*` | Opção | Manter; Escalar; Encerrar; Revisar Tratamento | |
| `ResumoRevisao` | Resumo da Revisão `*` | Várias linhas de texto | | |
| `ProximaRevisao` | Data da Próxima Revisão | Data e hora | Somente data | |

---

## Lista 11: EventosRisco

Registro quando um risco se materializa (torna-se um incidente). Essencial para lições aprendidas e retroalimentação do ciclo de gestão.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Título do Evento `*` | Linha de texto | | |
| `RiscoId` | ID do Risco `*` | Número | FK → Riscos.id | 🔍 |
| `RiscoNome` | Nome do Risco | Linha de texto | Denorm. | |
| `DataEvento` | Data do Evento `*` | Data e hora | Somente data | 🔍 |
| `DescricaoEvento` | Descrição do Evento `*` | Várias linhas de texto | | |
| `ImpactoReal` | Impacto Real (score) | Número | Valor estimado do impacto ocorrido | |
| `LicoesAprendidas` | Lições Aprendidas | Várias linhas de texto | | |
| `RegistradoPorEmail` | E-mail de quem registrou `*` | Linha de texto | | |
| `RegistradoPorNome` | Nome de quem registrou `*` | Linha de texto | | |

---

## Lista 12: Comentarios

Comunicação interna rastreável associada a cada risco.

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Assunto | Linha de texto | Opcional | |
| `RiscoId` | ID do Risco `*` | Número | FK → Riscos.id | 🔍 |
| `Texto` | Texto `*` | Várias linhas de texto | | |
| `AutorEmail` | E-mail do Autor `*` | Linha de texto | | |
| `AutorNome` | Nome do Autor `*` | Linha de texto | | |
| `DataComentario` | Data/Hora `*` | Data e hora | Data + hora | 🔍 |
| `MencoesEmails` | Menções (e-mails) | Linha de texto | Separados por ponto e vírgula | |

---

## Lista 13: Auditoria

Trilha imutável de todas as alterações no sistema. **Somente o sistema escreve nesta lista — nunca editar manualmente.**

| Nome Interno | Rótulo (PT-BR) | Tipo | Opções / Obs. | 🔍 |
|---|---|---|---|---|
| `Title` | Descrição da Operação `*` | Linha de texto | Ex.: `Editar — Risco #42 — campo Status` | |
| `EntidadeTipo` | Tipo de Entidade `*` | Opção | Risco; Controle; Plano; Acao; Avaliacao; Revisao; Evento; Comentario | 🔍 |
| `EntidadeId` | ID da Entidade `*` | Número | ID na lista de origem | 🔍 |
| `EntidadeNome` | Nome da Entidade | Linha de texto | Denorm. | |
| `UsuarioEmail` | E-mail do Usuário `*` | Linha de texto | | 🔍 |
| `UsuarioNome` | Nome do Usuário `*` | Linha de texto | | |
| `DataHora` | Data/Hora `*` | Data e hora | Data + hora | 🔍 |
| `Operacao` | Operação `*` | Opção | Criar; Editar; Excluir; Aprovar; Rejeitar; Escalar | |
| `CampoAlterado` | Campo Alterado | Linha de texto | Nome do campo modificado | |
| `ValorAnterior` | Valor Anterior | Várias linhas de texto | Texto ou JSON | |
| `ValorNovo` | Valor Novo | Várias linhas de texto | Texto ou JSON | |
