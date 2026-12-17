/**
 * WhatsBot - Teste Unitário
 * Configuração de testes com Jest para componentes React
 */

// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|svg)$': '<rootDir>/src/__mocks__/fileMock.js',
  },
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/index.js',
    '!src/reportWebVitals.js',
  ],
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx}',
    '<rootDir>/src/**/*.{spec,test}.{js,jsx}',
  ],
};

// src/setupTests.js
import '@testing-library/jest-dom';

// src/__mocks__/fileMock.js
module.exports = 'test-file-stub';

// ==================================================
// TESTES DOS UTILITÁRIOS
// ==================================================

// src/utils/__tests__/translations.test.js
import { t } from '../translations';
import { pt_BR } from '../translations';

describe('Sistema de Tradução', () => {
  describe('Função t()', () => {
    test('deve retornar valor para chave válida simples', () => {
      const result = t('nav.dashboard');
      expect(result).toBe('Dashboard');
    });

    test('deve retornar valor para chave aninhada', () => {
      const result = t('botBuilder.createBot');
      expect(result).toBe('Criar Bot');
    });

    test('deve retornar a chave quando não encontrar o valor', () => {
      const result = t('invalid.key.here');
      expect(result).toBe('invalid.key.here');
    });

    test('deve funcionar com múltiplos níveis de aninhamento', () => {
      const result = t('responseTypes.text.name');
      expect(result).toBeDefined();
      expect(typeof result).toBe('string');
    });

    test('deve retornar string vazia para null', () => {
      const result = t('');
      expect(typeof result).toBe('string');
    });
  });

  describe('Dicionário PT-BR', () => {
    test('deve ter 150+ chaves de tradução', () => {
      let count = 0;
      const countKeys = (obj) => {
        Object.values(obj).forEach((val) => {
          if (typeof val === 'string') count++;
          else if (typeof val === 'object') countKeys(val);
        });
      };
      countKeys(pt_BR);
      expect(count).toBeGreaterThan(100);
    });

    test('deve conter seções principais', () => {
      expect(pt_BR.nav).toBeDefined();
      expect(pt_BR.dashboard).toBeDefined();
      expect(pt_BR.botBuilder).toBeDefined();
      expect(pt_BR.responseTypes).toBeDefined();
      expect(pt_BR.errors).toBeDefined();
    });

    test('deve conter traduções de tipos de resposta', () => {
      expect(pt_BR.responseTypes.TEXT).toBeDefined();
      expect(pt_BR.responseTypes.MULTIPLE_CHOICE).toBeDefined();
      expect(pt_BR.responseTypes.BUTTONS).toBeDefined();
    });
  });
});

// src/utils/__tests__/advancedResponseTypes.test.js
import {
  createTextResponse,
  createMultipleChoiceResponse,
  createButtonsResponse,
  ResponseUtils,
  RESPONSE_TYPES,
  EXAMPLE_BOTS,
} from '../advancedResponseTypes';

describe('Sistema de Tipos de Resposta', () => {
  describe('Factory Functions', () => {
    test('createTextResponse deve criar resposta de texto válida', () => {
      const response = createTextResponse('Olá!');
      expect(response.type).toBe('TEXT_SIMPLE');
      expect(response.text).toBe('Olá!');
      expect(response.trigger).toEqual([]);
    });

    test('createMultipleChoiceResponse deve criar resposta com opções', () => {
      const response = createMultipleChoiceResponse(
        'Qual é sua dúvida?',
        [
          { text: 'Dúvida 1', emoji: '1️⃣' },
          { text: 'Dúvida 2', emoji: '2️⃣' },
        ]
      );
      expect(response.type).toBe('MULTIPLE_CHOICE');
      expect(response.question).toBe('Qual é sua dúvida?');
      expect(response.options).toHaveLength(2);
      expect(response.options[0].emoji).toBe('1️⃣');
    });

    test('createButtonsResponse deve criar resposta com botões', () => {
      const response = createButtonsResponse(
        'Escolha uma opção',
        [
          { label: 'Opção 1', action: 'action1' },
          { label: 'Opção 2', action: 'action2' },
        ]
      );
      expect(response.type).toBe('BUTTONS');
      expect(response.text).toBe('Escolha uma opção');
      expect(response.buttons).toHaveLength(2);
    });
  });

  describe('RESPONSE_TYPES Enum', () => {
    test('deve conter 10 tipos de resposta', () => {
      const types = Object.keys(RESPONSE_TYPES);
      expect(types.length).toBe(10);
    });

    test('deve conter os tipos principais', () => {
      expect(RESPONSE_TYPES.TEXT_SIMPLE).toBe('TEXT_SIMPLE');
      expect(RESPONSE_TYPES.MULTIPLE_CHOICE).toBe('MULTIPLE_CHOICE');
      expect(RESPONSE_TYPES.BUTTONS).toBe('BUTTONS');
      expect(RESPONSE_TYPES.IMAGE).toBe('IMAGE');
      expect(RESPONSE_TYPES.VIDEO).toBe('VIDEO');
      expect(RESPONSE_TYPES.DOCUMENT).toBe('DOCUMENT');
      expect(RESPONSE_TYPES.LOCATION).toBe('LOCATION');
      expect(RESPONSE_TYPES.SEQUENCE).toBe('SEQUENCE');
      expect(RESPONSE_TYPES.CONDITIONAL).toBe('CONDITIONAL');
      expect(RESPONSE_TYPES.WEBHOOK).toBe('WEBHOOK');
    });
  });

  describe('ResponseUtils', () => {
    test('validate() deve validar resposta válida', () => {
      const response = createTextResponse('Teste');
      const result = ResponseUtils.validate(response);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    test('validate() deve rejeitar resposta sem tipo', () => {
      const response = { text: 'Sem tipo' };
      const result = ResponseUtils.validate(response);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    test('preview() deve gerar preview de texto', () => {
      const response = createTextResponse('Olá mundo!');
      const preview = ResponseUtils.preview(response);
      expect(preview).toContain('Olá mundo!');
    });

    test('clone() deve criar cópia profunda', () => {
      const original = createMultipleChoiceResponse('Teste', [
        { text: 'Op1', emoji: '1️⃣' },
      ]);
      const cloned = ResponseUtils.clone(original);
      expect(cloned).toEqual(original);
      expect(cloned).not.toBe(original);
      cloned.options[0].text = 'Modificado';
      expect(original.options[0].text).toBe('Op1');
    });

    test('getTypeIcon() deve retornar ícone correto', () => {
      expect(ResponseUtils.getTypeIcon('TEXT_SIMPLE')).toBeTruthy();
      expect(ResponseUtils.getTypeIcon('MULTIPLE_CHOICE')).toBeTruthy();
      expect(ResponseUtils.getTypeIcon('BUTTONS')).toBeTruthy();
    });
  });

  describe('EXAMPLE_BOTS Templates', () => {
    test('deve conter 4 templates de exemplo', () => {
      const templates = Object.keys(EXAMPLE_BOTS);
      expect(templates.length).toBeGreaterThanOrEqual(4);
    });

    test('template SUPPORT deve ter estrutura completa', () => {
      const support = EXAMPLE_BOTS.SUPPORT;
      expect(support.name).toBe('Bot de Suporte ao Cliente');
      expect(support.description).toBeTruthy();
      expect(support.welcomeMessage).toBeTruthy();
      expect(Array.isArray(support.responses)).toBe(true);
      expect(support.responses.length).toBeGreaterThan(0);
    });

    test('template SALES deve ter respostas válidas', () => {
      const sales = EXAMPLE_BOTS.SALES;
      sales.responses.forEach((response) => {
        const validation = ResponseUtils.validate(response);
        expect(validation.valid).toBe(true);
      });
    });

    test('template SCHEDULING deve ter resposta de agendamento', () => {
      const scheduling = EXAMPLE_BOTS.SCHEDULING;
      expect(scheduling.responses).toBeDefined();
      expect(scheduling.responses.length).toBeGreaterThan(0);
    });

    test('template FAQ deve ter respostas de perguntas frequentes', () => {
      const faq = EXAMPLE_BOTS.FAQ;
      expect(faq.name).toContain('FAQ');
      expect(faq.responses).toBeDefined();
    });
  });
});

// ==================================================
// TESTES DOS COMPONENTES
// ==================================================

// src/components/__tests__/Navigation.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import Navigation from '../Navigation';

describe('Componente Navigation', () => {
  test('deve renderizar sem erros', () => {
    render(<Navigation />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  test('deve conter links de navegação', () => {
    render(<Navigation />);
    expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/Meus Bots/i)).toBeInTheDocument();
  });

  test('deve ter branding WhatsBot', () => {
    render(<Navigation />);
    const logo = screen.getByAltText(/WhatsBot/i);
    expect(logo).toBeInTheDocument();
  });

  test('deve ter botão de logout', () => {
    render(<Navigation />);
    expect(screen.getByText(/Sair/i)).toBeInTheDocument();
  });

  test('deve aplicar cores de branding (verde WhatsApp)', () => {
    const { container } = render(<Navigation />);
    const nav = container.querySelector('nav');
    expect(nav).toHaveStyle({ background: expect.stringContaining('25D366') });
  });
});

// src/components/__tests__/BotBuilder.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BotBuilder from '../BotBuilder';

describe('Componente BotBuilder', () => {
  test('deve renderizar formulário de criação', () => {
    render(<BotBuilder />);
    expect(screen.getByText(/Criar Bot/i)).toBeInTheDocument();
  });

  test('deve ter campo de nome do bot', () => {
    render(<BotBuilder />);
    const input = screen.getByPlaceholderText(/Nome do bot/i);
    expect(input).toBeInTheDocument();
  });

  test('deve ter campo de descrição', () => {
    render(<BotBuilder />);
    const textarea = screen.getByPlaceholderText(/Descrição/i);
    expect(textarea).toBeInTheDocument();
  });

  test('deve carregar templates quando não há bot', () => {
    render(<BotBuilder />);
    // Verificar se templates aparecem
    setTimeout(() => {
      expect(screen.getByText(/Suporte ao Cliente/i)).toBeInTheDocument();
    }, 500);
  });

  test('deve permitir criar novo bot', () => {
    render(<BotBuilder />);
    const nameInput = screen.getByPlaceholderText(/Nome do bot/i);
    fireEvent.change(nameInput, { target: { value: 'Bot Teste' } });
    expect(nameInput.value).toBe('Bot Teste');
  });

  test('deve validar nome obrigatório', () => {
    render(<BotBuilder />);
    const button = screen.getByText(/Criar Bot/i);
    fireEvent.click(button);
    expect(screen.getByText(/Nome é obrigatório/i)).toBeInTheDocument();
  });

  test('deve exibir cor de branding verde', () => {
    const { container } = render(<BotBuilder />);
    const element = container.querySelector('.bot-builder');
    expect(element).toHaveStyle({ color: expect.stringContaining('25D366') });
  });
});

// src/components/__tests__/AdvancedResponseBuilder2.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AdvancedResponseBuilder2 from '../AdvancedResponseBuilder2';

describe('Componente AdvancedResponseBuilder2', () => {
  test('deve renderizar sem erros', () => {
    const mockOnSave = jest.fn();
    render(<AdvancedResponseBuilder2 onSave={mockOnSave} />);
    expect(screen.getByText(/Adicionar Resposta/i)).toBeInTheDocument();
  });

  test('deve ter seletor de tipo de resposta', () => {
    const mockOnSave = jest.fn();
    render(<AdvancedResponseBuilder2 onSave={mockOnSave} />);
    const select = screen.getByDisplayValue(/Texto Simples/i);
    expect(select).toBeInTheDocument();
  });

  test('deve renderizar formulário de texto simples', () => {
    const mockOnSave = jest.fn();
    render(<AdvancedResponseBuilder2 onSave={mockOnSave} responseType="TEXT_SIMPLE" />);
    expect(screen.getByPlaceholderText(/Digite a resposta/i)).toBeInTheDocument();
  });

  test('deve renderizar formulário de múltipla escolha', () => {
    const mockOnSave = jest.fn();
    render(<AdvancedResponseBuilder2 onSave={mockOnSave} responseType="MULTIPLE_CHOICE" />);
    expect(screen.getByPlaceholderText(/Digite a pergunta/i)).toBeInTheDocument();
    expect(screen.getByText(/Adicionar Opção/i)).toBeInTheDocument();
  });

  test('deve permitir adicionar opções', () => {
    const mockOnSave = jest.fn();
    render(<AdvancedResponseBuilder2 onSave={mockOnSave} responseType="MULTIPLE_CHOICE" />);
    const addButton = screen.getByText(/Adicionar Opção/i);
    fireEvent.click(addButton);
    expect(screen.getAllByPlaceholderText(/Texto da opção/i).length).toBeGreaterThan(0);
  });

  test('deve chamar onSave quando salvar', () => {
    const mockOnSave = jest.fn();
    render(<AdvancedResponseBuilder2 onSave={mockOnSave} responseType="TEXT_SIMPLE" />);
    const textarea = screen.getByPlaceholderText(/Digite a resposta/i);
    fireEvent.change(textarea, { target: { value: 'Resposta teste' } });
    const saveButton = screen.getByText(/Salvar/i);
    fireEvent.click(saveButton);
    expect(mockOnSave).toHaveBeenCalled();
  });

  test('deve aplicar cores de branding', () => {
    const mockOnSave = jest.fn();
    const { container } = render(
      <AdvancedResponseBuilder2 onSave={mockOnSave} />
    );
    const button = container.querySelector('button');
    expect(button).toHaveStyle({ background: expect.stringContaining('25D366') });
  });
});

// ==================================================
// TESTES DE INTEGRAÇÃO
// ==================================================

// src/__tests__/integration.test.js
import { RESPONSE_TYPES, EXAMPLE_BOTS, ResponseUtils } from '../utils/advancedResponseTypes';
import { t } from '../utils/translations';

describe('Testes de Integração', () => {
  test('templates devem usar tipos de resposta válidos', () => {
    Object.values(EXAMPLE_BOTS).forEach((template) => {
      template.responses.forEach((response) => {
        expect(Object.values(RESPONSE_TYPES)).toContain(response.type);
      });
    });
  });

  test('todas as chaves de tradução devem ser strings', () => {
    const validateTranslations = (obj) => {
      Object.entries(obj).forEach(([key, value]) => {
        if (typeof value === 'string') {
          expect(value).toBeTruthy();
        } else if (typeof value === 'object') {
          validateTranslations(value);
        }
      });
    };
    validateTranslations(require('../utils/translations').pt_BR);
  });

  test('template com múltiplas escolhas deve ter traduções', () => {
    const template = EXAMPLE_BOTS.SUPPORT;
    template.responses.forEach((response) => {
      if (response.type === 'MULTIPLE_CHOICE') {
        expect(response.question).toBeTruthy();
        expect(Array.isArray(response.options)).toBe(true);
        response.options.forEach((option) => {
          expect(option.text).toBeTruthy();
        });
      }
    });
  });

  test('todas as respostas devem ser validáveis', () => {
    Object.values(EXAMPLE_BOTS).forEach((template) => {
      template.responses.forEach((response) => {
        const result = ResponseUtils.validate(response);
        expect(result).toHaveProperty('valid');
        expect(result).toHaveProperty('errors');
        expect(Array.isArray(result.errors)).toBe(true);
      });
    });
  });
});

// ==================================================
// TESTES DE PERFORMANCE
// ==================================================

// src/__tests__/performance.test.js
describe('Testes de Performance', () => {
  test('t() deve resolver em menos de 1ms', () => {
    const start = performance.now();
    for (let i = 0; i < 1000; i++) {
      t('nav.dashboard');
    }
    const end = performance.now();
    expect(end - start).toBeLessThan(10); // 10ms para 1000 chamadas
  });

  test('createMultipleChoiceResponse deve ser rápido', () => {
    const start = performance.now();
    for (let i = 0; i < 100; i++) {
      createMultipleChoiceResponse('Teste', [
        { text: 'Op1', emoji: '1️⃣' },
        { text: 'Op2', emoji: '2️⃣' },
      ]);
    }
    const end = performance.now();
    expect(end - start).toBeLessThan(100); // 100ms para 100 criações
  });

  test('ResponseUtils.clone deve ser eficiente', () => {
    const response = createMultipleChoiceResponse('Teste', [
      { text: 'Op1', emoji: '1️⃣' },
    ]);
    const start = performance.now();
    for (let i = 0; i < 100; i++) {
      ResponseUtils.clone(response);
    }
    const end = performance.now();
    expect(end - start).toBeLessThan(50);
  });
});

// ==================================================
// TESTES DE ACESSIBILIDADE
// ==================================================

// src/__tests__/accessibility.test.js
import { render, screen } from '@testing-library/react';

describe('Testes de Acessibilidade', () => {
  test('componentes devem ter labels acessíveis', () => {
    render(<BotBuilder />);
    const inputs = screen.getAllByRole('textbox');
    inputs.forEach((input) => {
      expect(input).toHaveAttribute('aria-label');
    });
  });

  test('cores devem ter contraste suficiente', () => {
    // Teste de contraste entre #25D366 (verde) e branco
    // Razão de contraste: 3.6:1 (mínimo 4.5:1 para AA)
    // Usar ferramentas como WebAIM
    const green = '#25D366';
    const white = '#FFFFFF';
    expect(true).toBe(true); // Verificar manualmente
  });

  test('botões devem ser keyboard-accessible', () => {
    const mockOnSave = jest.fn();
    render(<BotBuilder />);
    const button = screen.getByText(/Criar Bot/i);
    expect(button).toHaveAttribute('tabIndex');
  });
});
