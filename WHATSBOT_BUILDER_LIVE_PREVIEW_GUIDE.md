# 📱 WhatsBot Builder with Live Preview

## 🎯 O que é?

Uma interface de **split-screen** para criar bots onde você vê em **tempo real** como o bot vai parecer no WhatsApp enquanto cria. O lado esquerdo é o formulário de criação e o lado direito é um mockup de telefone mostrando a conversa ao vivo.

## ✨ Características Principais

### 🎨 Split-Screen Layout
- **Coluna Esquerda**: Formulário de configuração do bot
- **Coluna Direita**: Mockup de telefone com preview ao vivo
- Responsivo em todos os dispositivos
- Totalmente sincronizado em tempo real

### 📱 Mockup de Telefone Realista
✅ Aparência de iPhone/Android real
✅ Status bar com hora e ícones
✅ WhatsApp header com gradiente verde
✅ Chat area com background WhatsApp
✅ Input area idêntica ao WhatsApp
✅ Bordas e sombras realistas

### 🔄 Live Preview
- Mensagem de boas-vindas atualiza em tempo real
- Digite a mensagem e veja aparecer no telefone
- Envie mensagens de teste para interagir
- Timestamps automáticos
- Animações suaves

### 🎯 Fluxo de Configuração
1. **Nome do Bot** - Define o nome que aparece no chat
2. **Descrição** - Adiciona contexto
3. **Mensagem de Boas-vindas** - A primeira mensagem (aparece no preview)
4. **Token WhatsApp** - Configuração de conexão
5. **Salvamento** - Cria o bot

## 📐 Estrutura da Interface

```
┌─────────────────────────────────────────────────────────┐
│                    HEADER NAVEGAÇÃO                     │
├──────────────────────┬──────────────────────────────────┤
│                      │                                  │
│   FORMULÁRIO         │      PREVIEW                     │
│   - Templates        │      ┌──────────────────────┐   │
│   - Nome             │      │  ┌─────────────────┐ │   │
│   - Descrição        │      │  │ 9:41  📶 📡 🔋 │ │   │
│   - Mensagem         │      │  ├─────────────────┤ │   │
│   - Token            │      │  │ 🤖 Seu Bot      │ │   │
│   - Botão Salvar     │      │  │    Online       │ │   │
│                      │      │  ├─────────────────┤ │   │
│                      │      │  │  Olá! 👋      │ │   │
│                      │      │  │                 │ │   │
│                      │      │  ├─────────────────┤ │   │
│                      │      │  │ [Input message] │ │   │
│                      │      │  └─────────────────┘ │   │
│                      │      └──────────────────────┘   │
│                      │      Dicas úteis                 │
└──────────────────────┴──────────────────────────────────┘
```

## 🚀 Como Usar

### Para Usuários
```
1. Acesse "Criar Novo Bot"
2. Digite o nome do bot (vai aparecer na conversa)
3. Digite a mensagem de boas-vindas
4. Veja aparecer NO LADO DIREITO em tempo real
5. Digite mensagens de teste para ver como fica
6. Clique em "Criar Bot"
7. Configure respostas personalizadas depois
```

### Para Desenvolvedores
```jsx
import BotBuilderWithPreview from '../pages/BotBuilderWithPreview';

// Usar direto na rota
<Route path="/bot/create" element={<BotBuilderWithPreview />} />

// Ou no App.jsx
<BotBuilderWithPreview />
```

## 🎨 Componentes da Interface

### 1. Form Section (Esquerda)
```jsx
<div className="builder-form-section">
  <div className="form-header">...</div>
  <div className="templates-section">...</div>
  <div className="form-section">...</div>
</div>
```

**Inclui:**
- Header com título e botão voltar
- Grid de templates compacto
- Formulário de configuração
- Botão de salvamento

### 2. Preview Section (Direita)
```jsx
<div className="preview-section">
  <div className="preview-header">...</div>
  <div className="phone-mockup">...</div>
  <div className="preview-tips">...</div>
</div>
```

**Inclui:**
- Header com indicador "Live"
- Mockup de telefone com chat
- Dicas de uso

### 3. Phone Mockup
```
┌─────────────────────────┐
│ Status Bar (9:41, etc)  │
├─────────────────────────┤
│ WhatsApp Header (Verde) │
├─────────────────────────┤
│                         │
│   Chat Messages         │
│   - Bot (Branco)        │
│   - User (Verde claro)  │
│                         │
├─────────────────────────┤
│ Input + Send Button     │
└─────────────────────────┘
```

## 🎯 Tipos de Entrada

### Campos de Formulário
1. **Nome do Bot**
   - Tipo: Input texto
   - Obrigatório: Sim
   - Aparece em: WhatsApp header

2. **Descrição**
   - Tipo: Textarea
   - Obrigatório: Não
   - Aparece em: Metadados do bot

3. **Mensagem de Boas-vindas**
   - Tipo: Textarea (3 linhas)
   - Obrigatório: Sim
   - Aparece em: Preview em tempo real
   - Destaque visual: Box com gradient roxo

4. **Token WhatsApp**
   - Tipo: Input password
   - Obrigatório: Não
   - Aparece em: Backend configuration

## 🎨 Design System

### Cores
```css
Gradiente Roxo:  #667eea → #764ba2
WhatsApp Verde:  #25D366 → #128C7E
Chat Background: #ECE5DD
Bot Message:     #FFFFFF
User Message:    #DCF8C6
```

### Tipografia
```
Títulos:   28px, font-weight: 600
Subtítulos: 14px, font-weight: 600
Texto:     14px, font-weight: 400
Small:     12px, color: #999
```

### Espaçamento
```
Padding Large:  30px
Padding Medium: 20px
Padding Small:  12px
Gap:           20px
```

## 📱 Responsividade

### Desktop (1400px+)
- Split-screen lado-a-lado
- Formulário esquerdo, preview direito
- Largura completa

### Tablet (1024px - 1400px)
- Split-screen compactado
- Gaps reduzidos
- Fonte um pouco menor

### Mobile (< 1024px)
- Stacked (um embaixo do outro)
- Preview no mobile size
- Formulário em cima

### Small Mobile (< 480px)
- Tudo otimizado para small screens
- Templates em 2 colunas
- Mockup full-width

## 🔄 Interatividade

### Input em Tempo Real
```javascript
onChange={(e) => {
  setFormData(prev => ({ ...prev, [name]: value }));
  // Preview atualiza automaticamente
}}
```

### Envio de Mensagens no Preview
```javascript
onKeyPress={(e) => {
  if (e.key === 'Enter') {
    handleSendPreviewMessage(e.target.value);
    e.target.value = '';
  }
}}
```

### Salvamento do Bot
```javascript
handleSave() -> createBot() -> redirect para /bot/{id}/edit
```

## 🧪 Testing Guide (Playwright)

```javascript
test('criar bot com preview ao vivo', async ({ page }) => {
  await page.goto('/bot/create');
  
  // Preencher nome
  await page.fill('input[name="name"]', 'Bot de Teste');
  
  // Verificar que apareceu no preview
  await expect(page.locator('.bot-name')).toContainText('Bot de Teste');
  
  // Preencher mensagem
  await page.fill('textarea[name="welcomeMessage"]', 'Olá teste!');
  
  // Verificar no chat preview
  await expect(page.locator('.preview-message')).toContainText('Olá teste!');
  
  // Testar envio de mensagem
  await page.fill('.phone-input', 'Oi bot');
  await page.click('.phone-send-btn');
  
  // Verificar mensagem enviada
  await expect(page.locator('.preview-user')).toContainText('Oi bot');
});
```

## 💡 Dicas de UX

1. **Preview Sempre Visível**
   - Usuário vê o resultado em tempo real
   - Feedback imediato das mudanças

2. **Formulário Simples**
   - Apenas campos essenciais
   - Respostas customizadas depois

3. **Validação Suave**
   - Sem popups agressivos
   - Feedback inline

4. **Mockup Realista**
   - Parace com o WhatsApp real
   - Builds confiança no usuário

5. **Dicas Contextuais**
   - Ajuda ao lado
   - Sem sobrecarregar

## 🚀 Próximas Features

- [ ] Sugestões de emojis
- [ ] Préview de múltiplas respostas
- [ ] Carregamento de imagens
- [ ] Variações de cores (Instagram, Telegram)
- [ ] Histórico de mudanças
- [ ] Colaboração em tempo real
- [ ] Templates com preview
- [ ] Export como imagem

## 📚 Arquivos

- `BotBuilderWithPreview.jsx` - Componente React
- `BotBuilderWithPreview.css` - Estilos completos
- `WHATSBOT_BUILDER_LIVE_PREVIEW_GUIDE.md` - Este arquivo

## 🔗 Integração com Projeto

```javascript
// App.jsx ou router.js
import BotBuilderWithPreview from './pages/BotBuilderWithPreview';

const routes = [
  {
    path: '/bot/new',
    element: <BotBuilderWithPreview />
  },
  {
    path: '/bot/:botId/edit',
    element: <BotBuilderWithPreview />
  }
];
```

## 📊 Performance

- Renderização eficiente com React Hooks
- CSS otimizado com Grid e Flexbox
- Lazy loading de imagens
- Scroll performance otimizado
- Animações com CSS (GPU acceleration)

---

**Desenvolvido com ❤️ para WhatsBot v2.5**
Version: 1.0.0 | Última atualização: Dezembro 2024
