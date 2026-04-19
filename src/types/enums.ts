export enum CategoriaRisco {
  Estrategico = 'Estratégico',
  Operacional = 'Operacional',
  Compliance = 'Compliance',
  Financeiro = 'Financeiro',
  Reputacional = 'Reputacional',
  Ambiental = 'Ambiental',
}

export enum NivelRisco {
  Baixo = 'Baixo',
  Medio = 'Médio',
  Alto = 'Alto',
  Critico = 'Crítico',
}

export enum StatusRisco {
  Rascunho = 'Rascunho',
  AguardandoValidacao = 'Aguardando Validação',
  Ativo = 'Ativo',
  EmMonitoramento = 'Em Monitoramento',
  Encerrado = 'Encerrado',
}

export enum FluxoEtapa {
  Gestor = 'Gestor',
  LiderMacroprocesso = 'Líder de Macroprocesso',
  Diretor = 'Diretor',
  Homologado = 'Homologado',
}

export enum FrequenciaRevisao {
  Mensal = 'Mensal',
  Trimestral = 'Trimestral',
  Semestral = 'Semestral',
  Anual = 'Anual',
}

export enum TipoControle {
  Preventivo = 'Preventivo',
  Detectivo = 'Detectivo',
  Corretivo = 'Corretivo',
}

export enum EficaciaControle {
  Adequado = 'Adequado',
  ParcialmenteAdequado = 'Parcialmente Adequado',
  Inadequado = 'Inadequado',
  NaoAvaliado = 'Não Avaliado',
}

export enum EstrategiaTratamento {
  Mitigar = 'Mitigar',
  Aceitar = 'Aceitar',
  Transferir = 'Transferir',
  Evitar = 'Evitar',
}

export enum StatusAcao {
  NaoIniciado = 'Não Iniciado',
  EmAndamento = 'Em Andamento',
  Concluido = 'Concluído',
  Cancelado = 'Cancelado',
  Atrasado = 'Atrasado',
}

export enum TipoAvaliacao {
  Periodica = 'Periódica',
  Evento = 'Evento',
  RevisaoExtraordinaria = 'Revisão Extraordinária',
}

export enum OperacaoAuditoria {
  Criar = 'Criar',
  Editar = 'Editar',
  Excluir = 'Excluir',
  Aprovar = 'Aprovar',
  Rejeitar = 'Rejeitar',
  Escalar = 'Escalar',
}

export enum TipoEntidadeAuditoria {
  Risco = 'Risco',
  Controle = 'Controle',
  Acao = 'Acao',
  Avaliacao = 'Avaliacao',
  Comentario = 'Comentario',
}

export enum TipoUnidade {
  UC = 'UC',
  NGI = 'NGI',
  CentroPesquisa = 'Centro de Pesquisa',
  Coordenacao = 'Coordenação',
  GerenciaRegional = 'Gerência Regional',
  Diretoria = 'Diretoria',
  Presidencia = 'Presidência',
}

export enum PerfilUsuario {
  Servidor = 'Servidor',
  Gestor = 'Gestor',
  LiderMacroprocesso = 'LiderMacroprocesso',
  Diretor = 'Diretor',
  Administrador = 'Administrador',
}
