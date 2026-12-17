/**
 * Traduções para Português Brasileiro
 * Default language: Portuguese (pt-BR)
 */

export const pt_BR = {
  // Navigation
  nav: {
    title: '🤖 Construtor de Bot WhatsApp',
    dashboard: 'Dashboard',
    bots: 'Meus Bots',
    createBot: 'Criar Bot',
    settings: 'Configurações',
  },

  // Dashboard
  dashboard: {
    title: 'Dashboard',
    welcome: 'Bem-vindo ao Construtor de Bot WhatsApp',
    totalBots: 'Total de Bots',
    activeConversations: 'Conversas Ativas',
    totalMessages: 'Total de Mensagens',
    totalCost: 'Custo Total',
    recentBots: 'Bots Recentes',
    noBots: 'Nenhum bot criado ainda',
    createFirst: 'Crie seu primeiro bot para começar',
  },

  // Bot List
  botList: {
    title: 'Meus Bots',
    name: 'Nome',
    status: 'Status',
    messages: 'Mensagens',
    cost: 'Custo',
    actions: 'Ações',
    edit: 'Editar',
    delete: 'Deletar',
    view: 'Visualizar',
    noBots: 'Você ainda não criou nenhum bot',
    active: 'Ativo',
    inactive: 'Inativo',
  },

  // Bot Builder
  botBuilder: {
    title: 'Criar Novo Bot',
    editTitle: 'Editar Bot',
    configuration: 'Configuração do Bot',
    botName: 'Nome do Bot',
    botNamePlaceholder: 'Ex: Suporte ao Cliente',
    description: 'Descrição',
    descriptionPlaceholder: 'Descreva o propósito do seu bot',
    welcomeMessage: 'Mensagem de Boas-vindas',
    welcomePlaceholder: 'Mensagem enviada quando alguém inicia o chat',
    whatsappToken: 'Token de Acesso WhatsApp',
    tokenPlaceholder: 'Seu token API do WhatsApp',
    getToken: 'Obtenha seu token no',
    metaConsole: 'Meta Developer Console',
    createBot: 'Criar Bot',
    updateBot: 'Atualizar Bot',
    back: 'Voltar',
    noResponses: 'Nenhuma resposta criada',
    addResponse: 'Adicionar Resposta',
    responses: 'Respostas do Bot',
  },

  // Response Types
  responseTypes: {
    text: 'Texto Simples',
    textDesc: 'Mensagem de texto simples',
    multipleChoice: 'Múltipla Escolha',
    multipleChoiceDesc: 'Resposta com várias opções',
    button: 'Botões',
    buttonDesc: 'Até 3 botões interativos',
    list: 'Lista',
    listDesc: 'Menu com listas de opções',
    image: 'Imagem',
    imageDesc: 'Enviar imagem com legenda',
    document: 'Documento',
    documentDesc: 'Enviar arquivo PDF ou Word',
    location: 'Localização',
    locationDesc: 'Enviar localização no mapa',
    conditional: 'Condicional',
    conditionalDesc: 'Resposta baseada em condição',
    sequence: 'Sequência',
    sequenceDesc: 'Enviar múltiplas mensagens',
    menu: 'Menu',
    menuDesc: 'Menu de navegação',
  },

  // Response Builder
  responseBuilder: {
    title: 'Construtor de Resposta',
    editTitle: 'Editar Resposta',
    trigger: 'Palavra-chave',
    triggerPlaceholder: 'Ex: olá|oi|bom dia (use | para separar)',
    triggerHint: 'Digite palavras-chave separadas por |',
    responseType: 'Tipo de Resposta',
    selectType: 'Selecione um tipo de resposta',
    content: 'Conteúdo',
    message: 'Mensagem',
    messagePlaceholder: 'Digite sua resposta aqui',
    addOption: 'Adicionar Opção',
    removeOption: 'Remover',
    option: 'Opção',
    optionPlaceholder: 'Ex: Opção 1',
    response: 'Resposta',
    responsePlaceholder: 'Resposta quando esta opção for clicada',
    value: 'Valor',
    addButton: 'Adicionar Botão',
    buttonText: 'Texto do Botão',
    buttonUrl: 'URL do Botão (opcional)',
    addListItem: 'Adicionar Item da Lista',
    section: 'Seção',
    rows: 'Linhas',
    imageUrl: 'URL da Imagem',
    imageUrlPlaceholder: 'https://exemplo.com/imagem.jpg',
    caption: 'Legenda',
    documentUrl: 'URL do Documento',
    documentPlaceholder: 'https://exemplo.com/documento.pdf',
    latitude: 'Latitude',
    longitude: 'Longitude',
    location: 'Localização',
    addCondition: 'Adicionar Condição',
    condition: 'Condição',
    variable: 'Variável',
    operator: 'Operador',
    equals: 'Igual',
    contains: 'Contém',
    startsWith: 'Começa com',
    endsWith: 'Termina com',
    thenResponse: 'Então Responda',
    addMessage: 'Adicionar Mensagem',
    delay: 'Intervalo (segundos)',
    messageText: 'Texto da Mensagem',
    preview: 'Visualizar',
    save: 'Salvar Resposta',
    cancel: 'Cancelar',
  },

  // Response Preview
  responsePreview: {
    title: 'Visualização',
    trigger: 'Palavra-chave',
    type: 'Tipo',
    preview: 'Visualização',
    noPreview: 'Sem visualização disponível',
  },

  // Settings
  settings: {
    title: 'Configurações',
    language: 'Idioma',
    portuguese: 'Português (BR)',
    english: 'English',
    theme: 'Tema',
    light: 'Claro',
    dark: 'Escuro',
    tokens: 'Gerenciamento de Tokens',
    costs: 'Rastreamento de Custos',
    activeTokens: 'Tokens Ativos',
    totalSpent: 'Total Gasto',
    monthlyBudget: 'Orçamento Mensal',
    alert: 'Alerta',
    region: 'Região',
  },

  // Common
  common: {
    success: 'Sucesso!',
    error: 'Erro',
    loading: 'Carregando...',
    save: 'Salvar',
    cancel: 'Cancelar',
    delete: 'Deletar',
    edit: 'Editar',
    add: 'Adicionar',
    close: 'Fechar',
    submit: 'Enviar',
    next: 'Próximo',
    back: 'Voltar',
    confirm: 'Confirmar',
    confirmDelete: 'Tem certeza que deseja deletar?',
    required: 'Campo obrigatório',
    optional: 'Opcional',
  },

  // Errors
  errors: {
    botNameRequired: 'Nome do bot é obrigatório',
    botNameMin: 'Nome do bot deve ter pelo menos 3 caracteres',
    tokenRequired: 'Token do WhatsApp é obrigatório',
    triggerRequired: 'Palavra-chave é obrigatória',
    messageRequired: 'Mensagem é obrigatória',
    failedToCreate: 'Falha ao criar bot',
    failedToUpdate: 'Falha ao atualizar bot',
    failedToDelete: 'Falha ao deletar bot',
    failedToFetch: 'Falha ao buscar dados',
  },

  // Success Messages
  success: {
    botCreated: 'Bot criado com sucesso!',
    botUpdated: 'Bot atualizado com sucesso!',
    botDeleted: 'Bot deletado com sucesso!',
    responseSaved: 'Resposta salva com sucesso!',
    settingsSaved: 'Configurações salvas!',
  },
};

// Default export
export const translations = {
  'pt-BR': pt_BR,
};

// Get translation function
export const t = (key) => {
  const keys = key.split('.');
  let value = pt_BR;

  for (const k of keys) {
    value = value[k];
    if (!value) return key;
  }

  return value;
};
