<#
.SYNOPSIS
    Cria todas as listas do SharePoint para o sistema cgov-riscos (modelo v2).
.DESCRIPTION
    Usa o módulo PnP.PowerShell para criar as 13 listas e suas colunas
    conforme o modelo de dados unificado (v2.0).
.PREREQUISITOS
    Install-Module PnP.PowerShell -Scope CurrentUser -RequiredVersion 3.1.0
    App Registration: cgov-riscos-pnp (b192c9c4-b52e-409e-a461-dc5454dc80a0)
.EXEMPLO
    .\criar-listas.ps1 -SiteUrl "https://icmbioe5.sharepoint.com/sites/pgr-cgov" -ClientSecret "SEU_SECRET_AQUI"
#>

param(
    [Parameter(Mandatory = $true)]
    [string]$SiteUrl,

    [Parameter(Mandatory = $true)]
    [string]$ClientSecret,

    [string]$ClientId = "b192c9c4-b52e-409e-a461-dc5454dc80a0",
    [string]$TenantId = "c14e2b56-c5bc-43bd-ad9c-408cf6cc3560"
)

Write-Host "Conectando ao SharePoint: $SiteUrl" -ForegroundColor Cyan
Connect-PnPOnline -Url $SiteUrl -ClientId $ClientId -ClientSecret $ClientSecret -Tenant $TenantId

# ─── Funções auxiliares ────────────────────────────────────────────────────────

function Create-ListIfNotExists {
    param($ListName, $Description)
    $existing = Get-PnPList -Identity $ListName -ErrorAction SilentlyContinue
    if ($existing) {
        Write-Host "  [--] Lista '$ListName' já existe." -ForegroundColor Yellow
        return
    }
    New-PnPList -Title $ListName -Template GenericList -EnableVersioning | Out-Null
    Set-PnPList -Identity $ListName -Description $Description | Out-Null
    Write-Host "  [+] Lista '$ListName' criada." -ForegroundColor Green
}

function Add-Col {
    param($List, $Name, $FieldType, $Required = $false, $Indexed = $false, $Choices = $null, $Default = $null)
    $existing = Get-PnPField -List $List -Identity $Name -ErrorAction SilentlyContinue
    if ($existing) { return }
    $params = @{ List = $List; InternalName = $Name; DisplayName = $Name; Type = $FieldType; Required = $Required; AddToDefaultView = $true }
    if ($Choices) { $params["Choices"] = $Choices }
    Add-PnPField @params | Out-Null
    if ($Indexed) { Set-PnPField -List $List -Identity $Name -Values @{ Indexed = $true } | Out-Null }
    if ($Default -ne $null) { Set-PnPField -List $List -Identity $Name -Values @{ DefaultValue = $Default } | Out-Null }
    Write-Host "    [+] $Name" -ForegroundColor DarkGreen
}

function Add-SeedItem {
    param($List, $Fields)
    Add-PnPListItem -List $List -Values $Fields | Out-Null
}

# ══════════════════════════════════════════════════════════════════════════════
# 1. EstruturaOrganizacional
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[1/13] EstruturaOrganizacional" -ForegroundColor Cyan
Create-ListIfNotExists "EstruturaOrganizacional" "Cadastro hierárquico das unidades do ICMBio"
Add-Col "EstruturaOrganizacional" "CodigoUnidade"    "Text"    -Required $true  -Indexed $true
Add-Col "EstruturaOrganizacional" "Sigla"            "Text"    -Required $true  -Indexed $true
Add-Col "EstruturaOrganizacional" "Tipo"             "Choice"  -Required $true  -Indexed $true  -Choices @("UC", "NGI", "Centro de Pesquisa", "Coordenação", "Gerência Regional", "Diretoria", "Presidência")
Add-Col "EstruturaOrganizacional" "ParenteSigla"     "Text"
Add-Col "EstruturaOrganizacional" "ParenteNome"      "Text"
Add-Col "EstruturaOrganizacional" "ResponsavelNome"  "Text"
Add-Col "EstruturaOrganizacional" "ResponsavelEmail" "Text"
Add-Col "EstruturaOrganizacional" "MacroprocessoNome""Text"
Add-Col "EstruturaOrganizacional" "UF"               "Text"
Add-Col "EstruturaOrganizacional" "Ativo"            "Boolean" -Default "1"

# ══════════════════════════════════════════════════════════════════════════════
# 2. Processos
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[2/13] Processos" -ForegroundColor Cyan
Create-ListIfNotExists "Processos" "Macroprocessos e processos por unidade"
Add-Col "Processos" "CodigoProcesso" "Text"    -Required $true  -Indexed $true
Add-Col "Processos" "UnidadeId"      "Number"  -Required $true  -Indexed $true
Add-Col "Processos" "UnidadeNome"    "Text"
Add-Col "Processos" "Descricao"      "Note"
Add-Col "Processos" "Ativo"          "Boolean" -Default "1"

# ══════════════════════════════════════════════════════════════════════════════
# 3. CategoriasRisco
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[3/13] CategoriasRisco" -ForegroundColor Cyan
Create-ListIfNotExists "CategoriasRisco" "Tabela de domínios de classificação de riscos"
Add-Col "CategoriasRisco" "CodigoCategoria" "Text"    -Required $true
Add-Col "CategoriasRisco" "TipoRisco"       "Choice"  -Required $true  -Choices @("Estratégico", "Operacional", "Compliance", "Financeiro", "Reputacional", "Ambiental")
Add-Col "CategoriasRisco" "Descricao"       "Note"
Add-Col "CategoriasRisco" "Cor"             "Text"
Add-Col "CategoriasRisco" "Ativa"           "Boolean" -Default "1"

Write-Host "    Inserindo dados iniciais (seed)..." -ForegroundColor DarkGray
$seedCategorias = @(
    @{ Title = "Risco Estratégico"; CodigoCategoria = "CAT-EST"; TipoRisco = "Estratégico"; Cor = "#1B5E3B" },
    @{ Title = "Risco Operacional"; CodigoCategoria = "CAT-OPE"; TipoRisco = "Operacional"; Cor = "#1565C0" },
    @{ Title = "Risco de Compliance"; CodigoCategoria = "CAT-COM"; TipoRisco = "Compliance"; Cor = "#4A148C" },
    @{ Title = "Risco Financeiro"; CodigoCategoria = "CAT-FIN"; TipoRisco = "Financeiro"; Cor = "#E65100" },
    @{ Title = "Risco Reputacional"; CodigoCategoria = "CAT-REP"; TipoRisco = "Reputacional"; Cor = "#880E4F" },
    @{ Title = "Risco Ambiental"; CodigoCategoria = "CAT-AMB"; TipoRisco = "Ambiental"; Cor = "#33691E" }
)
$existentes = (Get-PnPListItem -List "CategoriasRisco").Count
if ($existentes -eq 0) {
    foreach ($item in $seedCategorias) { Add-SeedItem "CategoriasRisco" $item }
    Write-Host "    [+] 6 categorias inseridas." -ForegroundColor DarkGreen
}
else {
    Write-Host "    [--] Seed ignorado — lista já contém itens." -ForegroundColor Yellow
}

# ══════════════════════════════════════════════════════════════════════════════
# 4. Riscos
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[4/13] Riscos" -ForegroundColor Cyan
Create-ListIfNotExists "Riscos" "Inventário principal de riscos organizacionais"
Add-Col "Riscos" "CodigoRisco"           "Text"     -Required $true  -Indexed $true
Add-Col "Riscos" "Descricao"             "Note"     -Required $true
Add-Col "Riscos" "UnidadeId"             "Number"   -Required $true  -Indexed $true
Add-Col "Riscos" "UnidadeNome"           "Text"     -Required $true
Add-Col "Riscos" "ProcessoId"            "Number"   -Required $true  -Indexed $true
Add-Col "Riscos" "ProcessoNome"          "Text"     -Required $true
Add-Col "Riscos" "CategoriaId"           "Number"   -Required $true  -Indexed $true
Add-Col "Riscos" "CategoriaNome"         "Text"     -Required $true
Add-Col "Riscos" "ProprietarioEmail"     "Text"     -Required $true
Add-Col "Riscos" "ProprietarioNome"      "Text"     -Required $true
Add-Col "Riscos" "Origem"                "Choice"   -Required $true  -Choices @("Autoavaliação", "Auditoria Interna", "CGU", "TCU", "Incidente", "Outro")
Add-Col "Riscos" "Causa"                 "Note"     -Required $true
Add-Col "Riscos" "Consequencia"          "Note"     -Required $true
Add-Col "Riscos" "Status"                "Choice"   -Required $true  -Indexed $true  -Choices @("Rascunho", "Aguardando Validação", "Ativo", "Em Monitoramento", "Encerrado") -Default "Rascunho"
Add-Col "Riscos" "FluxoEtapa"            "Choice"   -Choices @("Gestor", "Líder de Macroprocesso", "Diretor", "Homologado")
Add-Col "Riscos" "DataIdentificacao"     "DateTime" -Required $true
Add-Col "Riscos" "ProbabilidadeInerente" "Number"   -Required $true
Add-Col "Riscos" "ImpactoInerente"       "Number"   -Required $true
Add-Col "Riscos" "NivelInerente"         "Choice"   -Indexed $true   -Choices @("Baixo", "Médio", "Alto", "Crítico")
Add-Col "Riscos" "ProbabilidadeResidual" "Number"
Add-Col "Riscos" "ImpactoResidual"       "Number"
Add-Col "Riscos" "NivelResidual"         "Choice"   -Indexed $true   -Choices @("Baixo", "Médio", "Alto", "Crítico")
Add-Col "Riscos" "NormativoRelacionado"  "Text"
Add-Col "Riscos" "ProximaRevisao"        "DateTime" -Indexed $true
Add-Col "Riscos" "FrequenciaRevisao"     "Choice"   -Choices @("Mensal", "Trimestral", "Semestral", "Anual")
Add-Col "Riscos" "Observacoes"           "Note"
Add-Col "Riscos" "CriadoPorEmail"        "Text"
Add-Col "Riscos" "ModificadoPorEmail"    "Text"

# ══════════════════════════════════════════════════════════════════════════════
# 5. Controles
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[5/13] Controles" -ForegroundColor Cyan
Create-ListIfNotExists "Controles" "Controles internos por risco — base para justificar o nível residual"
Add-Col "Controles" "RiscoId"             "Number"   -Required $true  -Indexed $true
Add-Col "Controles" "RiscoNome"           "Text"
Add-Col "Controles" "Descricao"           "Note"     -Required $true
Add-Col "Controles" "Tipo"                "Choice"   -Required $true  -Choices @("Preventivo", "Detectivo", "Corretivo")
Add-Col "Controles" "ResponsavelEmail"    "Text"     -Required $true
Add-Col "Controles" "ResponsavelNome"     "Text"     -Required $true
Add-Col "Controles" "Periodicidade"       "Choice"   -Required $true  -Choices @("Contínuo", "Diário", "Semanal", "Mensal", "Trimestral", "Semestral", "Anual")
Add-Col "Controles" "Eficacia"            "Choice"   -Choices @("Adequado", "Parcialmente Adequado", "Inadequado", "Não Avaliado") -Default "Não Avaliado"
Add-Col "Controles" "DataUltimaAvaliacao" "DateTime"
Add-Col "Controles" "Observacoes"         "Note"

# ══════════════════════════════════════════════════════════════════════════════
# 6. AvaliacoesRisco
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[6/13] AvaliacoesRisco" -ForegroundColor Cyan
Create-ListIfNotExists "AvaliacoesRisco" "Histórico de avaliações de probabilidade e impacto"
Add-Col "AvaliacoesRisco" "RiscoId"        "Number"   -Required $true  -Indexed $true
Add-Col "AvaliacoesRisco" "RiscoNome"      "Text"
Add-Col "AvaliacoesRisco" "TipoAvaliacao"  "Choice"   -Required $true  -Choices @("Periódica", "Evento", "Revisão Extraordinária")
Add-Col "AvaliacoesRisco" "Probabilidade"  "Number"   -Required $true
Add-Col "AvaliacoesRisco" "Impacto"        "Number"   -Required $true
Add-Col "AvaliacoesRisco" "NivelCalculado" "Number"
Add-Col "AvaliacoesRisco" "ApetiteRisco"   "Choice"   -Choices @("Aversão", "Cautela", "Tolerância", "Propensão")
Add-Col "AvaliacoesRisco" "DataAvaliacao"  "DateTime" -Required $true  -Indexed $true
Add-Col "AvaliacoesRisco" "AvaliadorEmail" "Text"     -Required $true
Add-Col "AvaliacoesRisco" "AvaliadorNome"  "Text"     -Required $true
Add-Col "AvaliacoesRisco" "Justificativa"  "Note"     -Required $true

# ══════════════════════════════════════════════════════════════════════════════
# 7. PlanosTratamento
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[7/13] PlanosTratamento" -ForegroundColor Cyan
Create-ListIfNotExists "PlanosTratamento" "Planos de resposta ao risco"
Add-Col "PlanosTratamento" "CodigoPlano"     "Text"     -Required $true  -Indexed $true
Add-Col "PlanosTratamento" "RiscoId"         "Number"   -Required $true  -Indexed $true
Add-Col "PlanosTratamento" "RiscoNome"       "Text"
Add-Col "PlanosTratamento" "Estrategia"      "Choice"   -Required $true  -Choices @("Mitigar", "Aceitar", "Transferir", "Evitar")
Add-Col "PlanosTratamento" "DescricaoPlano"  "Note"     -Required $true
Add-Col "PlanosTratamento" "ResponsavelEmail""Text"     -Required $true
Add-Col "PlanosTratamento" "ResponsavelNome" "Text"     -Required $true
Add-Col "PlanosTratamento" "DataInicio"      "DateTime"
Add-Col "PlanosTratamento" "DataFimPrevista" "DateTime" -Required $true  -Indexed $true
Add-Col "PlanosTratamento" "Status"          "Choice"   -Required $true  -Indexed $true  -Choices @("Não Iniciado", "Em Andamento", "Concluído", "Cancelado") -Default "Não Iniciado"
Add-Col "PlanosTratamento" "CustoEstimado"   "Number"

# ══════════════════════════════════════════════════════════════════════════════
# 8. AcoesTratamento
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[8/13] AcoesTratamento" -ForegroundColor Cyan
Create-ListIfNotExists "AcoesTratamento" "Ações dos planos de tratamento"
Add-Col "AcoesTratamento" "CodigoAcao"          "Text"     -Required $true  -Indexed $true
Add-Col "AcoesTratamento" "PlanoId"             "Number"   -Required $true  -Indexed $true
Add-Col "AcoesTratamento" "PlanoNome"           "Text"
Add-Col "AcoesTratamento" "ResponsavelEmail"    "Text"     -Required $true
Add-Col "AcoesTratamento" "ResponsavelNome"     "Text"     -Required $true
Add-Col "AcoesTratamento" "DataInicio"          "DateTime"
Add-Col "AcoesTratamento" "DataFimPrevista"     "DateTime" -Required $true  -Indexed $true
Add-Col "AcoesTratamento" "DataConclusao"       "DateTime"
Add-Col "AcoesTratamento" "Status"              "Choice"   -Required $true  -Indexed $true  -Choices @("Não Iniciado", "Em Andamento", "Concluído", "Cancelado", "Atrasado") -Default "Não Iniciado"
Add-Col "AcoesTratamento" "PercentualConclusao" "Number"   -Default "0"
Add-Col "AcoesTratamento" "ResultadoEsperado"   "Note"
Add-Col "AcoesTratamento" "Observacoes"         "Note"

# ══════════════════════════════════════════════════════════════════════════════
# 9. Evidencias
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[9/13] Evidencias" -ForegroundColor Cyan
Create-ListIfNotExists "Evidencias" "Documentos e comprovantes (polimórfico: Risco, Controle, Plano ou Ação)"
Add-Col "Evidencias" "ContextoTipo"       "Choice"   -Required $true  -Indexed $true  -Choices @("Risco", "Controle", "Plano", "Acao")
Add-Col "Evidencias" "ContextoId"         "Number"   -Required $true  -Indexed $true
Add-Col "Evidencias" "ContextoNome"       "Text"
Add-Col "Evidencias" "TipoEvidencia"      "Choice"   -Required $true  -Choices @("Documento", "Foto", "Link", "Relatório", "Ata", "Outro")
Add-Col "Evidencias" "Descricao"          "Note"     -Required $true
Add-Col "Evidencias" "ArquivoOuLink"      "Text"
Add-Col "Evidencias" "DataRegistro"       "DateTime" -Required $true  -Indexed $true
Add-Col "Evidencias" "RegistradoPorEmail" "Text"     -Required $true
Add-Col "Evidencias" "RegistradoPorNome"  "Text"     -Required $true

# ══════════════════════════════════════════════════════════════════════════════
# 10. RevisoesRisco
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[10/13] RevisoesRisco" -ForegroundColor Cyan
Create-ListIfNotExists "RevisoesRisco" "Revisões periódicas com decisão formal sobre o risco"
Add-Col "RevisoesRisco" "RiscoId"       "Number"   -Required $true  -Indexed $true
Add-Col "RevisoesRisco" "RiscoNome"     "Text"
Add-Col "RevisoesRisco" "DataRevisao"   "DateTime" -Required $true  -Indexed $true
Add-Col "RevisoesRisco" "RevisorEmail"  "Text"     -Required $true
Add-Col "RevisoesRisco" "RevisorNome"   "Text"     -Required $true
Add-Col "RevisoesRisco" "Decisao"       "Choice"   -Required $true  -Choices @("Manter", "Escalar", "Encerrar", "Revisar Tratamento")
Add-Col "RevisoesRisco" "ResumoRevisao" "Note"     -Required $true
Add-Col "RevisoesRisco" "ProximaRevisao""DateTime"

# ══════════════════════════════════════════════════════════════════════════════
# 11. EventosRisco
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[11/13] EventosRisco" -ForegroundColor Cyan
Create-ListIfNotExists "EventosRisco" "Registro de materialização do risco (incidentes)"
Add-Col "EventosRisco" "RiscoId"            "Number"   -Required $true  -Indexed $true
Add-Col "EventosRisco" "RiscoNome"          "Text"
Add-Col "EventosRisco" "DataEvento"         "DateTime" -Required $true  -Indexed $true
Add-Col "EventosRisco" "DescricaoEvento"    "Note"     -Required $true
Add-Col "EventosRisco" "ImpactoReal"        "Number"
Add-Col "EventosRisco" "LicoesAprendidas"   "Note"
Add-Col "EventosRisco" "RegistradoPorEmail" "Text"     -Required $true
Add-Col "EventosRisco" "RegistradoPorNome"  "Text"     -Required $true

# ══════════════════════════════════════════════════════════════════════════════
# 12. Comentarios
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[12/13] Comentarios" -ForegroundColor Cyan
Create-ListIfNotExists "Comentarios" "Comunicação interna rastreável por risco"
Add-Col "Comentarios" "RiscoId"        "Number"   -Required $true  -Indexed $true
Add-Col "Comentarios" "Texto"          "Note"     -Required $true
Add-Col "Comentarios" "AutorEmail"     "Text"     -Required $true
Add-Col "Comentarios" "AutorNome"      "Text"     -Required $true
Add-Col "Comentarios" "DataComentario" "DateTime" -Required $true  -Indexed $true
Add-Col "Comentarios" "MencoesEmails"  "Text"

# ══════════════════════════════════════════════════════════════════════════════
# 13. Auditoria
# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n[13/13] Auditoria" -ForegroundColor Cyan
Create-ListIfNotExists "Auditoria" "Trilha imutável — somente o sistema escreve aqui"
Add-Col "Auditoria" "EntidadeTipo"  "Choice"   -Required $true  -Indexed $true  -Choices @("Risco", "Controle", "Plano", "Acao", "Avaliacao", "Revisao", "Evento", "Comentario")
Add-Col "Auditoria" "EntidadeId"    "Number"   -Required $true  -Indexed $true
Add-Col "Auditoria" "EntidadeNome"  "Text"
Add-Col "Auditoria" "UsuarioEmail"  "Text"     -Required $true  -Indexed $true
Add-Col "Auditoria" "UsuarioNome"   "Text"     -Required $true
Add-Col "Auditoria" "DataHora"      "DateTime" -Required $true  -Indexed $true
Add-Col "Auditoria" "Operacao"      "Choice"   -Required $true  -Choices @("Criar", "Editar", "Excluir", "Aprovar", "Rejeitar", "Escalar")
Add-Col "Auditoria" "CampoAlterado" "Text"
Add-Col "Auditoria" "ValorAnterior" "Note"
Add-Col "Auditoria" "ValorNovo"     "Note"

# ══════════════════════════════════════════════════════════════════════════════
Write-Host "`n✔ Todas as 13 listas criadas com sucesso!" -ForegroundColor Green
Write-Host "Próximo passo: configurar permissões e obter os IDs das listas para o .env.local`n" -ForegroundColor Cyan
