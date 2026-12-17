# 💬 WhatsBot - Conversational Bot Builder

## 🎯 O que é?

Uma interface conversacional estilo WhatsApp para criar bots de forma intuitiva e divertida! Em vez de preencher formulários tradicionais, você conversa com um assistente que guia você através do processo de criação.

## ✨ Características

### 🤖 Fluxo Conversacional
- **Passo 1**: Cumprimento e confirmação
- **Passo 2**: Nome do bot
- **Passo 3**: Descrição
- **Passo 4**: Mensagem de boas-vindas
- **Passo 5**: Token WhatsApp (opcional)
- **Passo 6**: Confirmação e criação

### 🎨 Design WhatsApp Autêntico
✅ Bolhas de mensagem estilo WhatsApp
✅ Cores e ícones temáticos
✅ Avatar do bot com ícone 🤖
✅ Timestamps nas mensagens
✅ Interface responsiva
✅ Animações suaves

### 📱 UX Melhorada
- Interface intuitiva e amigável
- Linguagem natural e conversacional
- Validação em tempo real
- Dicas úteis na lateral
- Suporte a Shift+Enter para quebra de linha
- Loading visual durante criação

## 🚀 Como Usar

### Para Usuários
1. Clique em "Criar Bot" na interface
2. Selecione "Modo Conversacional"
3. Siga a conversa com o assistente
4. Digite suas respostas naturalmente
5. Revise o resumo
6. Clique para confirmar
7. Bot criado! 🎉

### Para Desenvolvedores

**Importar o Componente:**
```jsx
import ConversationalBotBuilder from '../components/ConversationalBotBuilder';

function MyPage() {
  return (
    <ConversationalBotBuilder onComplete={(bot) => console.log(bot)} />
  );
}
```

**Adicionar à Rota:**
```javascript
// App.jsx ou router config
import ConversationalBotBuilderPage from './pages/ConversationalBotBuilderPage';

{
  path: '/bot/create',
  element: <ConversationalBotBuilderPage />
}
```

## 🎯 Benefícios

| Benefício | Descrição |
|-----------|-----------|
| **Intuitivo** | Interface familiar tipo chat |
| **Engajante** | Experiência mais divertida |
| **Reduz Erros** | Validação passo-a-passo |
| **Acessível** | Mais fácil para novos usuários |
| **Rápido** | Criação de bot em minutos |
| **Mobile-Friendly** | Funciona bem em smartphones |

## 📋 Estados das Mensagens

### 1. Mensagem de Bot (Message-Bot)
```
[🤖] Olá! Como posso ajudá-lo?
```
- Cor: Branca (#FFF)
- Alinhamento: Esquerda
- Ícone: 🤖

### 2. Mensagem de Usuário (Message-User)
```
Preciso criar um bot de vendas
```
- Cor: Verde WhatsApp (#DCF8C6)
- Alinhamento: Direita

### 3. Estados Especiais
- **Intro**: Mensagem de introdução
- **Prompt**: Pergunta do bot
- **Confirmation**: Resumo para confirmação
- **Success**: Sucesso na criação
- **Error**: Mensagem de erro

## 🔧 Customizações Possíveis

### Adicionar Novos Passos
```javascript
case 'customStep':
  setBotData(prev => ({ ...prev, field: inputValue }));
  setTimeout(() => {
    addMessage('bot', 'Próxima pergunta...', 'prompt');
    setStep('nextStep');
  }, 300);
  break;
```

### Mudar Cores
Edite `ConversationalBotBuilder.css`:
```css
/* Cor da barra superior */
.chat-header {
  background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
}

/* Cor da bolha do usuário */
.message-user .message-bubble {
  background: #DCF8C6;
}
```

### Adicionar Validações
```javascript
if (step === 'name' && userInput.length < 3) {
  addMessage('bot', '❌ Nome deve ter pelo menos 3 caracteres');
  return;
}
```

## 📱 Responsividade

### Desktop (1024px+)
- Chat em coluna principal
- Dicas na lateral
- Largura máxima de chat: 60%

### Tablet (768px - 1024px)
- Sem dicas
- Chat em tela cheia
- Mensagens: 70% da largura

### Mobile (< 768px)
- Chat em tela cheia
- Mensagens: 85% da largura
- Teclado automático
- Ajustes de padding

## 🎨 Paleta de Cores

```
Primária (WhatsApp):    #25D366
Secundária:             #128C7E
Fundo Chat:             #ECE5DD
Mensagem Bot:           #FFFFFF
Mensagem Usuário:       #DCF8C6
Erro:                   #F44336
Sucesso:                #4CAF50
Texto:                  #000000
Texto Secundário:       #999999
```

## ⌨️ Atalhos de Teclado

| Atalho | Ação |
|--------|------|
| **Enter** | Enviar mensagem |
| **Shift+Enter** | Quebra de linha |
| **Escape** (futuro) | Cancelar criação |

## 🧪 Testes (Playwright)

```javascript
test('criar bot conversacionalmente', async ({ page }) => {
  await page.goto('/bot/create');
  
  // Esperar mensagem de saudação
  await expect(page.locator('.message-bot')).toContainText('Bem-vindo');
  
  // Enviar resposta
  await page.fill('.chat-input', 'sim');
  await page.click('.btn-send');
  
  // Verificar próxima pergunta
  await expect(page.locator('.message-bot')).toContainText('qual é o nome');
});
```

## 🔄 Fluxo de Dados

```
User Input
    ↓
handleSendMessage()
    ↓
Validar Step Atual
    ↓
Atualizar botData
    ↓
Avançar para Próximo Step
    ↓
addMessage() (Bot Response)
    ↓
Atualizar UI
```

## 🚀 Próximas Features

- [ ] Carregamento de templates na conversa
- [ ] Sugestões de respostas (AI)
- [ ] Histórico salvável
- [ ] Edição de respostas durante criação
- [ ] Preview do bot em tempo real
- [ ] Upload de mídia na conversa
- [ ] Integração com Zapier/IFTTT

## 📚 Documentação Adicional

- [WhatsBot Design System](./WHATSBOT_BRANDING.md)
- [Response Types Guide](./EXEMPLOS_BOTS_AVANCADOS.md)
- [Testing Guide](./WHATSBOT_PLAYWRIGHT_TESTS.md)

## 💡 Dicas de UX

1. **Sempre confirmar**: Resumo antes de criar
2. **Permitir edição**: Voltar e recomeçar fácil
3. **Feedback visual**: Timestamps, animações
4. **Validação suave**: Sem popup de erro
5. **Linguagem natural**: "Por favor", "Obrigado"

---

**Desenvolvido com ❤️ para WhatsBot**
Version: 1.0.0 | Última atualização: Dezembro 2024
