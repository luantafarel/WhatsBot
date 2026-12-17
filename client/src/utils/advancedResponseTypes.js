/**
 * Sistema Avançado de Resposta com Múltipla Escolha
 * Tipos de resposta: Texto, Múltipla Escolha, Botões, Lista, Imagem, Documento, Localização, Condicional, Sequência
 */

export const RESPONSE_TYPES = {
  TEXT: 'text',
  MULTIPLE_CHOICE: 'multiple_choice',
  BUTTON: 'button',
  LIST: 'list',
  IMAGE: 'image',
  DOCUMENT: 'document',
  LOCATION: 'location',
  CONDITIONAL: 'conditional',
  SEQUENCE: 'sequence',
  MENU: 'menu',
};

/**
 * Resposta de Texto Simples
 */
export const createTextResponse = (body) => ({
  type: RESPONSE_TYPES.TEXT,
  body,
});

/**
 * Resposta de Múltipla Escolha
 * Permite o usuário escolher uma de várias opções
 */
export const createMultipleChoiceResponse = (question, options = [], allowMultiple = false) => ({
  type: RESPONSE_TYPES.MULTIPLE_CHOICE,
  question,
  options: options.map((opt, idx) => ({
    id: `opt_${idx}`,
    text: opt.text,
    nextResponse: opt.nextResponse || '',
    emoji: opt.emoji || '•',
  })),
  allowMultiple, // Permite selecionar múltiplas opções
});

/**
 * Resposta de Botões
 * Até 3 botões interativos
 */
export const createButtonResponse = (body, buttons = []) => ({
  type: RESPONSE_TYPES.BUTTON,
  body,
  buttons: buttons.slice(0, 3).map((btn, idx) => ({
    id: `btn_${idx}`,
    title: btn.title,
    type: btn.type || 'reply', // 'reply', 'url', 'phone_number'
    payload: btn.payload || btn.title,
  })),
});

/**
 * Resposta de Lista
 * Menu interativo com múltiplas linhas
 */
export const createListResponse = (body, sections = [], title = 'Menu') => ({
  type: RESPONSE_TYPES.LIST,
  body,
  title,
  sections: sections.map((section) => ({
    title: section.title,
    rows: section.rows.map((row, idx) => ({
      id: `row_${idx}`,
      title: row.title,
      description: row.description || '',
      emoji: row.emoji || '',
    })),
  })),
});

/**
 * Resposta com Imagem
 */
export const createImageResponse = (url, caption = '') => ({
  type: RESPONSE_TYPES.IMAGE,
  url,
  caption,
});

/**
 * Resposta com Documento
 */
export const createDocumentResponse = (url, filename = '', caption = '') => ({
  type: RESPONSE_TYPES.DOCUMENT,
  url,
  filename,
  caption,
});

/**
 * Resposta com Localização
 */
export const createLocationResponse = (latitude, longitude, name = '') => ({
  type: RESPONSE_TYPES.LOCATION,
  latitude: parseFloat(latitude),
  longitude: parseFloat(longitude),
  name,
});

/**
 * Resposta Condicional
 * Resposta baseada em condições
 */
export const createConditionalResponse = (conditions = []) => ({
  type: RESPONSE_TYPES.CONDITIONAL,
  conditions: conditions.map((cond) => ({
    variable: cond.variable,
    operator: cond.operator, // 'equals', 'contains', 'startsWith', 'endsWith'
    value: cond.value,
    response: cond.response,
  })),
  defaultResponse: '',
});

/**
 * Resposta em Sequência
 * Enviar múltiplas mensagens em sequência
 */
export const createSequenceResponse = (messages = []) => ({
  type: RESPONSE_TYPES.SEQUENCE,
  messages: messages.map((msg, idx) => ({
    id: `msg_${idx}`,
    content: msg.content,
    delay: msg.delay || 0, // Intervalo em segundos
    type: msg.type || 'text',
  })),
});

/**
 * Resposta de Menu
 * Menu de navegação com ícones
 */
export const createMenuResponse = (title, items = []) => ({
  type: RESPONSE_TYPES.MENU,
  title,
  items: items.map((item, idx) => ({
    id: `item_${idx}`,
    name: item.name,
    description: item.description || '',
    emoji: item.emoji || '•',
    action: item.action || '',
  })),
});

/**
 * Utilitários para Respostas
 */
export const ResponseUtils = {
  /**
   * Validar resposta
   */
  validate: (response) => {
    if (!response.type) return false;

    switch (response.type) {
      case RESPONSE_TYPES.TEXT:
        return response.body && response.body.trim().length > 0;
      case RESPONSE_TYPES.MULTIPLE_CHOICE:
        return response.question && response.options.length > 0;
      case RESPONSE_TYPES.BUTTON:
        return response.body && response.buttons.length > 0;
      case RESPONSE_TYPES.LIST:
        return response.body && response.sections.length > 0;
      case RESPONSE_TYPES.IMAGE:
        return response.url && response.url.trim().length > 0;
      case RESPONSE_TYPES.DOCUMENT:
        return response.url && response.url.trim().length > 0;
      case RESPONSE_TYPES.LOCATION:
        return response.latitude && response.longitude;
      case RESPONSE_TYPES.CONDITIONAL:
        return response.conditions && response.conditions.length > 0;
      case RESPONSE_TYPES.SEQUENCE:
        return response.messages && response.messages.length > 0;
      case RESPONSE_TYPES.MENU:
        return response.title && response.items.length > 0;
      default:
        return false;
    }
  },

  /**
   * Clonar resposta
   */
  clone: (response) => JSON.parse(JSON.stringify(response)),

  /**
   * Obter descrição do tipo
   */
  getTypeDescription: (type) => {
    const descriptions = {
      [RESPONSE_TYPES.TEXT]: 'Mensagem de texto simples',
      [RESPONSE_TYPES.MULTIPLE_CHOICE]: 'Resposta com várias opções',
      [RESPONSE_TYPES.BUTTON]: 'Até 3 botões interativos',
      [RESPONSE_TYPES.LIST]: 'Menu com listas de opções',
      [RESPONSE_TYPES.IMAGE]: 'Enviar imagem com legenda',
      [RESPONSE_TYPES.DOCUMENT]: 'Enviar arquivo PDF ou Word',
      [RESPONSE_TYPES.LOCATION]: 'Enviar localização no mapa',
      [RESPONSE_TYPES.CONDITIONAL]: 'Resposta baseada em condição',
      [RESPONSE_TYPES.SEQUENCE]: 'Enviar múltiplas mensagens',
      [RESPONSE_TYPES.MENU]: 'Menu de navegação',
    };
    return descriptions[type] || 'Tipo desconhecido';
  },

  /**
   * Obter ícone do tipo
   */
  getTypeIcon: (type) => {
    const icons = {
      [RESPONSE_TYPES.TEXT]: '💬',
      [RESPONSE_TYPES.MULTIPLE_CHOICE]: '📋',
      [RESPONSE_TYPES.BUTTON]: '🔘',
      [RESPONSE_TYPES.LIST]: '📱',
      [RESPONSE_TYPES.IMAGE]: '🖼️',
      [RESPONSE_TYPES.DOCUMENT]: '📄',
      [RESPONSE_TYPES.LOCATION]: '📍',
      [RESPONSE_TYPES.CONDITIONAL]: '🔀',
      [RESPONSE_TYPES.SEQUENCE]: '⏱️',
      [RESPONSE_TYPES.MENU]: '📐',
    };
    return icons[type] || '•';
  },

  /**
   * Preview de resposta em texto
   */
  preview: (response) => {
    switch (response.type) {
      case RESPONSE_TYPES.TEXT:
        return response.body;
      case RESPONSE_TYPES.MULTIPLE_CHOICE:
        return `${response.question}\n${response.options.map((o) => `• ${o.text}`).join('\n')}`;
      case RESPONSE_TYPES.BUTTON:
        return `${response.body}\n${response.buttons.map((b) => `[${b.title}]`).join(' ')}`;
      case RESPONSE_TYPES.LIST:
        return `${response.body}\n📋 Menu com ${response.sections.length} seção(ões)`;
      case RESPONSE_TYPES.IMAGE:
        return `🖼️ Imagem\n${response.caption}`;
      case RESPONSE_TYPES.DOCUMENT:
        return `📄 Documento: ${response.filename}`;
      case RESPONSE_TYPES.LOCATION:
        return `📍 Localização: ${response.name}`;
      case RESPONSE_TYPES.CONDITIONAL:
        return `🔀 Condicional (${response.conditions.length} condições)`;
      case RESPONSE_TYPES.SEQUENCE:
        return `⏱️ Sequência de ${response.messages.length} mensagens`;
      case RESPONSE_TYPES.MENU:
        return `📐 Menu: ${response.title}`;
      default:
        return 'Resposta desconhecida';
    }
  },

  /**
   * Mesclar respostas
   */
  merge: (response1, response2) => ({
    ...response1,
    ...response2,
  }),
};

/**
 * Exemplos de Bots
 */
export const EXAMPLE_BOTS = {
  SUPPORT: {
    name: 'Suporte ao Cliente',
    description: 'Bot de suporte com múltiplas opções',
    welcomeMessage: 'Olá! 👋 Bem-vindo ao nosso suporte. Como posso ajudá-lo?',
    responses: [
      {
        trigger: 'oi|olá|bom dia|boa noite',
        response: createMultipleChoiceResponse(
          '👋 Olá! Como posso ajudá-lo?',
          [
            {
              text: '❓ Dúvidas sobre Produtos',
              nextResponse: 'Qual é sua dúvida específica?',
              emoji: '❓',
            },
            {
              text: '📦 Rastrear Pedido',
              nextResponse: 'Digite seu número de pedido',
              emoji: '📦',
            },
            {
              text: '💳 Problemas de Pagamento',
              nextResponse: 'Descreva seu problema',
              emoji: '💳',
            },
            {
              text: '📞 Falar com Agente',
              nextResponse: 'Um agente entrará em contato em breve',
              emoji: '📞',
            },
          ]
        ),
      },
      {
        trigger: 'produto|dúvida|qualidade',
        response: createTextResponse(
          '📦 Estamos aqui para ajudar! Qual é sua dúvida específica sobre nossos produtos?'
        ),
      },
      {
        trigger: 'pedido|rastrear|entrega',
        response: createTextResponse('Digite seu número de pedido e faremos o rastreamento para você.'),
      },
    ],
  },

  VENDAS: {
    name: 'Bot de Vendas',
    description: 'Bot para catálogo de produtos e vendas',
    welcomeMessage: 'Bem-vindo à nossa loja! 🛒 Deixe-me mostrar nossos produtos',
    responses: [
      {
        trigger: 'oi|olá|catálogo|produtos',
        response: createListResponse(
          '📦 Veja nossos produtos disponíveis:',
          [
            {
              title: '🎁 Produtos em Destaque',
              rows: [
                {
                  title: 'Produto A',
                  description: 'Descrição do Produto A - R$ 99,90',
                  emoji: '🎁',
                },
                {
                  title: 'Produto B',
                  description: 'Descrição do Produto B - R$ 149,90',
                  emoji: '🎁',
                },
                {
                  title: 'Produto C',
                  description: 'Descrição do Produto C - R$ 199,90',
                  emoji: '🎁',
                },
              ],
            },
          ],
          'Catálogo'
        ),
      },
      {
        trigger: 'preço|valor|custo',
        response: createTextResponse(
          '💰 Nossos preços são os melhores do mercado! Qual produto você se interessa?'
        ),
      },
    ],
  },

  AGENDAMENTO: {
    name: 'Bot de Agendamento',
    description: 'Bot para agendar serviços',
    welcomeMessage: 'Olá! 📅 Bem-vindo ao nosso sistema de agendamento',
    responses: [
      {
        trigger: 'agendar|marcar|consulta|corte',
        response: createMultipleChoiceResponse(
          '📅 Qual serviço você deseja agendar?',
          [
            {
              text: '✂️ Corte de Cabelo',
              nextResponse: 'Escolha uma data disponível',
              emoji: '✂️',
            },
            {
              text: '💅 Manicure',
              nextResponse: 'Qual dia prefere?',
              emoji: '💅',
            },
            {
              text: '🧖 Massagem',
              nextResponse: 'Qual horário disponível?',
              emoji: '🧖',
            },
            {
              text: '🦷 Consulta Dentária',
              nextResponse: 'Qual especialidade?',
              emoji: '🦷',
            },
          ]
        ),
      },
    ],
  },

  FAQ: {
    name: 'FAQ - Perguntas Frequentes',
    description: 'Bot com respostas automáticas para perguntas frequentes',
    welcomeMessage: 'Olá! 👋 Vejo aqui nossas perguntas mais frequentes',
    responses: [
      {
        trigger: 'frete|envio|entrega',
        response: createTextResponse(
          '📦 Oferecemos frete grátis para compras acima de R$ 100. Prazo de entrega é de 7 a 15 dias úteis.'
        ),
      },
      {
        trigger: 'troca|devolução|devolver',
        response: createTextResponse(
          '♻️ Aceitamos devoluções em até 30 dias. Sem custos de devolução em caso de defeito!'
        ),
      },
      {
        trigger: 'garantia|defeito|quebrado',
        response: createTextResponse(
          '✅ Todos os produtos têm garantia de 1 ano. Em caso de defeito, faremos a troca sem custo.'
        ),
      },
    ],
  },
};
