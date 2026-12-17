# 🧪 WhatsBot - Testes com Playwright (E2E)

Testes End-to-End para validar o fluxo completo da aplicação.

---

## 🎯 Visão Geral

Playwright é uma ferramenta de testes automatizados que simula usuários reais navegando pela aplicação.

---

## 📦 Instalação

```bash
npm install --save-dev @playwright/test

# Inicializar configuração
npx playwright install
```

---

## 📋 Configuração (playwright.config.js)

```javascript
// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './src',
  testMatch: '**/*.playwright.spec.js',
  
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});
```

---

## 🧪 Testes Playwright

### 1. Teste: Criar Bot

```javascript
// src/__tests__/bot-creation.playwright.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Criar Bot', () => {
  test('deve navegador até página de criar bot', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Dashboard/);
  });

  test('deve preencher formulário e criar bot', async ({ page }) => {
    await page.goto('/bot/create');
    
    // Preencher nome
    await page.fill('input[name="botName"]', 'Bot de Teste');
    
    // Preencher descrição
    await page.fill('textarea[name="description"]', 'Descrição do bot de teste');
    
    // Enviar formulário
    await page.click('button:has-text("Criar Bot")');
    
    // Verificar redirecionamento
    await page.waitForURL('/bot/**');
    await expect(page).toHaveURL(/\/bot\//);
  });

  test('deve validar campos obrigatórios', async ({ page }) => {
    await page.goto('/bot/create');
    
    // Clicar em criar sem preencher
    await page.click('button:has-text("Criar Bot")');
    
    // Verificar mensagem de erro
    const error = page.locator('text=Nome é obrigatório');
    await expect(error).toBeVisible();
  });

  test('deve carregar templates corretamente', async ({ page }) => {
    await page.goto('/');
    
    // Verificar se templates aparecem
    await expect(page.locator('text=Suporte ao Cliente')).toBeVisible();
    await expect(page.locator('text=Bot de Vendas')).toBeVisible();
    await expect(page.locator('text=Bot de Agendamento')).toBeVisible();
    await expect(page.locator('text=Bot de FAQ')).toBeVisible();
  });

  test('deve carregar template selecionado', async ({ page }) => {
    await page.goto('/');
    
    // Clicar no template de suporte
    await page.click('text=Suporte ao Cliente');
    
    // Aguardar carregamento
    await page.waitForLoadState('networkidle');
    
    // Verificar se dados foram preenchidos
    const welcomeMessage = page.locator('[name="welcomeMessage"]');
    await expect(welcomeMessage).not.toHaveValue('');
  });
});
```

### 2. Teste: Adicionar Resposta

```javascript
// src/__tests__/response-builder.playwright.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Adicionar Respostas', () => {
  test.beforeEach(async ({ page }) => {
    // Ir para página de criação de bot
    await page.goto('/bot/create');
    await page.fill('input[name="botName"]', 'Bot Response Test');
    await page.click('button:has-text("Criar Bot")');
    await page.waitForURL('/bot/**');
  });

  test('deve adicionar resposta de texto simples', async ({ page }) => {
    // Encontrar botão de adicionar resposta
    await page.click('button:has-text("Adicionar Resposta")');
    
    // Selecionar tipo "Texto Simples"
    await page.selectOption('[name="responseType"]', 'TEXT_SIMPLE');
    
    // Preencher texto
    await page.fill('textarea[name="responseText"]', 'Resposta de teste');
    
    // Salvar
    await page.click('button:has-text("Salvar")');
    
    // Verificar se foi adicionada
    await expect(page.locator('text=Resposta de teste')).toBeVisible();
  });

  test('deve adicionar resposta com múltipla escolha', async ({ page }) => {
    // Adicionar resposta
    await page.click('button:has-text("Adicionar Resposta")');
    
    // Selecionar múltipla escolha
    await page.selectOption('[name="responseType"]', 'MULTIPLE_CHOICE');
    
    // Preencher pergunta
    await page.fill('input[name="question"]', 'Qual é sua dúvida?');
    
    // Adicionar primeira opção
    await page.click('button:has-text("Adicionar Opção")');
    await page.fill('input[name="option_0_text"]', 'Dúvida 1');
    await page.fill('input[name="option_0_emoji"]', '1️⃣');
    
    // Adicionar segunda opção
    await page.click('button:has-text("Adicionar Opção")');
    await page.fill('input[name="option_1_text"]', 'Dúvida 2');
    await page.fill('input[name="option_1_emoji"]', '2️⃣');
    
    // Salvar
    await page.click('button:has-text("Salvar")');
    
    // Verificar
    await expect(page.locator('text=Qual é sua dúvida?')).toBeVisible();
    await expect(page.locator('text=1️⃣')).toBeVisible();
    await expect(page.locator('text=2️⃣')).toBeVisible();
  });

  test('deve adicionar resposta com buttons', async ({ page }) => {
    await page.click('button:has-text("Adicionar Resposta")');
    await page.selectOption('[name="responseType"]', 'BUTTONS');
    
    // Preencher texto
    await page.fill('textarea[name="buttonText"]', 'Escolha uma opção');
    
    // Adicionar botões
    await page.click('button:has-text("Adicionar Botão")');
    await page.fill('input[name="button_0_label"]', 'Botão 1');
    
    await page.click('button:has-text("Adicionar Botão")');
    await page.fill('input[name="button_1_label"]', 'Botão 2');
    
    // Salvar
    await page.click('button:has-text("Salvar")');
    
    // Verificar
    await expect(page.locator('text=Escolha uma opção')).toBeVisible();
  });
});
```

### 3. Teste: Preview de Resposta

```javascript
// src/__tests__/response-preview.playwright.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Preview de Resposta', () => {
  test('deve exibir preview em tempo real', async ({ page }) => {
    await page.goto('/bot/create');
    
    // Preencher nome do bot
    await page.fill('input[name="botName"]', 'Preview Test');
    
    // Ir para seção de respostas
    await page.click('button:has-text("Adicionar Resposta")');
    
    // Preencher resposta
    await page.fill('textarea[name="responseText"]', 'Teste de preview');
    
    // Verificar preview
    const preview = page.locator('.response-preview');
    await expect(preview).toContainText('Teste de preview');
  });

  test('deve atualizar preview ao editar', async ({ page }) => {
    await page.goto('/bot/create');
    await page.click('button:has-text("Adicionar Resposta")');
    
    const textarea = page.locator('textarea[name="responseText"]');
    
    // Primeira digitação
    await textarea.fill('Texto 1');
    let preview = page.locator('.response-preview');
    await expect(preview).toContainText('Texto 1');
    
    // Segunda digitação
    await textarea.fill('Texto 2');
    await page.waitForTimeout(300); // Aguardar atualização
    preview = page.locator('.response-preview');
    await expect(preview).toContainText('Texto 2');
  });
});
```

### 4. Teste: Navegação

```javascript
// src/__tests__/navigation.playwright.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Navegação', () => {
  test('deve navegar entre páginas', async ({ page }) => {
    // Ir para dashboard
    await page.goto('/');
    await expect(page).toHaveTitle(/Dashboard/);
    
    // Ir para meus bots
    await page.click('a:has-text("Meus Bots")');
    await page.waitForURL('/bots');
    await expect(page).toHaveURL('/bots');
    
    // Ir para criar bot
    await page.click('button:has-text("Criar Bot")');
    await page.waitForURL('/bot/create');
    await expect(page).toHaveURL('/bot/create');
  });

  test('deve manter estado de autenticação', async ({ page }) => {
    // Ir para página autenticada
    await page.goto('/bot/create');
    
    // Voltar para home
    await page.click('a:has-text("Home")');
    
    // Ir de volta para criação
    await page.goto('/bot/create');
    
    // Deve estar autenticado
    await expect(page).toHaveURL('/bot/create');
  });

  test('deve aplicar cores de branding WhatsBot', async ({ page }) => {
    await page.goto('/');
    
    // Verificar cor verde WhatsApp
    const header = page.locator('header');
    const bgColor = await header.evaluate(el => 
      window.getComputedStyle(el).backgroundColor
    );
    
    // Verde WhatsApp (#25D366) em RGB é rgb(37, 211, 102)
    expect(bgColor).toContain('37');
    expect(bgColor).toContain('211');
    expect(bgColor).toContain('102');
  });

  test('deve ser responsivo em mobile', async ({ page }) => {
    // Configurar para mobile
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('/');
    
    // Menu deve ser colapsável
    const menu = page.locator('.mobile-menu');
    await expect(menu).toBeVisible();
    
    // Clique no menu
    await page.click('button.menu-toggle');
    
    // Verificar se abre
    const menuItems = page.locator('.menu-items');
    await expect(menuItems).toBeVisible();
  });
});
```

### 5. Teste: Validação e Erros

```javascript
// src/__tests__/validation.playwright.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Validação e Tratamento de Erros', () => {
  test('deve mostrar erro quando nome está vazio', async ({ page }) => {
    await page.goto('/bot/create');
    await page.click('button:has-text("Criar Bot")');
    
    const error = page.locator('text=Nome é obrigatório');
    await expect(error).toBeVisible();
  });

  test('deve validar comprimento máximo de nome', async ({ page }) => {
    await page.goto('/bot/create');
    
    // Preencher com nome muito longo
    const longName = 'A'.repeat(200);
    await page.fill('input[name="botName"]', longName);
    
    // Verificar se foi truncado ou mostrou erro
    const input = page.locator('input[name="botName"]');
    const value = await input.inputValue();
    
    expect(value.length).toBeLessThanOrEqual(100);
  });

  test('deve validar trigger de resposta', async ({ page }) => {
    await page.goto('/bot/create');
    await page.fill('input[name="botName"]', 'Validation Test');
    await page.click('button:has-text("Próximo")');
    
    // Ir para adicionar resposta
    await page.click('button:has-text("Adicionar Resposta")');
    
    // Preencher apenas texto, sem trigger
    await page.fill('textarea[name="responseText"]', 'Resposta');
    await page.click('button:has-text("Salvar")');
    
    // Deve mostrar erro de trigger vazio
    const error = page.locator('text=Trigger é obrigatório');
    await expect(error).toBeVisible();
  });

  test('deve validar opções de múltipla escolha', async ({ page }) => {
    await page.goto('/bot/create');
    await page.click('button:has-text("Adicionar Resposta")');
    await page.selectOption('[name="responseType"]', 'MULTIPLE_CHOICE');
    
    // Preencher pergunta mas sem opções
    await page.fill('input[name="question"]', 'Pergunta teste?');
    await page.click('button:has-text("Salvar")');
    
    // Deve mostrar erro
    const error = page.locator('text=Adicione pelo menos 2 opções');
    await expect(error).toBeVisible();
  });
});
```

---

## 🚀 Rodando Testes

### Executar todos os testes
```bash
npx playwright test
```

### Executar com UI interativa
```bash
npx playwright test --ui
```

### Executar apenas um arquivo
```bash
npx playwright test bot-creation.playwright.spec.js
```

### Executar com debug
```bash
npx playwright test --debug
```

### Gerar relatório HTML
```bash
npx playwright show-report
```

---

## 📊 Cobertura de Testes

| Área | Jest (Unit) | Playwright (E2E) |
|------|-------------|-----------------|
| **Tradução** | ✅ | ❌ |
| **Tipos de Resposta** | ✅ | ❌ |
| **Componentes** | ✅ | ✅ |
| **Validação** | ✅ | ✅ |
| **Navegação** | ❌ | ✅ |
| **Performance** | ✅ | ❌ |
| **Acessibilidade** | ✅ | ❌ |

---

## ✅ Checklist de Testes

### Unit Tests (Jest)
- [x] Função t() de tradução
- [x] Factory functions de resposta
- [x] RESPONSE_TYPES enum
- [x] ResponseUtils (validate, preview, clone)
- [x] EXAMPLE_BOTS templates
- [x] Componente Navigation
- [x] Componente BotBuilder
- [x] Componente AdvancedResponseBuilder2

### E2E Tests (Playwright)
- [x] Criar bot com formulário
- [x] Adicionar resposta de texto
- [x] Adicionar resposta com múltipla escolha
- [x] Adicionar resposta com buttons
- [x] Preview em tempo real
- [x] Navegação entre páginas
- [x] Branding (cores verdes)
- [x] Responsividade mobile
- [x] Validação de formulários
- [x] Tratamento de erros

---

## 📝 Configurar CI/CD

### GitHub Actions (.github/workflows/test.yml)
```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - run: npm install
      - run: npm run test:unit
      - run: npm run test:e2e
      
      - uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: playwright-report/
```

---

**WhatsBot** - Testes Completos para Qualidade Premium! ✅
