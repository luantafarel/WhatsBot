# 🚀 Guia Rápido - Construtor de Bot WhatsApp (PT-BR)

## Bem-vindo! 👋

Seu aplicativo de **Construtor de Bot WhatsApp** está pronto para uso e 100% em **Português Brasileiro**.

---

## 📋 Índice

1. [Começar Rápido (5 minutos)](#começar-rápido)
2. [Criar Seu Primeiro Bot](#criar-seu-primeiro-bot)
3. [Adicionar Respostas com Múltipla Escolha](#adicionar-respostas)
4. [Tipos de Resposta](#tipos-de-resposta)
5. [Usar Templates](#usar-templates)
6. [Dicas e Truques](#dicas-e-truques)

---

## Começar Rápido

### 1️⃣ Acesse a Aplicação
```
http://localhost:5173
```

### 2️⃣ Veja o Dashboard
Você verá a página inicial com:
- **Dashboard**: Resumo de bots e custos
- **Meus Bots**: Lista de bots criados
- **Criar Bot**: Novo bot com templates
- **Configurações**: Configurar idioma e token

### 3️⃣ Crie Seu Primeiro Bot
1. Clique em **"Criar Bot"** no menu
2. Escolha um **template** (Suporte, Vendas, Agendamento ou FAQ)
3. Preencha o **nome** e **token**
4. Clique em **"Criar Bot"**

### 4️⃣ Adicione Respostas
1. Clique em **"+ Adicionar Resposta"**
2. Digite a **palavra-chave** (ex: "olá|oi|bom dia")
3. Escolha o **tipo de resposta**
4. Preencha os detalhes
5. Clique em **"Salvar Resposta"**

---

## Criar Seu Primeiro Bot

### Opção 1: Usar Template (Recomendado)

#### **Templates Disponíveis:**

1. **🤝 Suporte ao Cliente**
   - Descrição: Bot de suporte com múltiplas opções
   - Ideal para: Atendimento ao cliente, FAQ
   - Resposta Padrão: Múltipla escolha com 4 opções

2. **🛍️ Bot de Vendas**
   - Descrição: Bot para catálogo de produtos e vendas
   - Ideal para: E-commerce, loja online
   - Resposta Padrão: Lista de produtos

3. **📅 Bot de Agendamento**
   - Descrição: Bot para agendar serviços
   - Ideal para: Clínicas, salões, consultórios
   - Resposta Padrão: Múltipla escolha com serviços

4. **❓ FAQ - Perguntas Frequentes**
   - Descrição: Bot com respostas automáticas
   - Ideal para: Dúvidas comuns, informações gerais
   - Resposta Padrão: Respostas de texto

**Como Usar**:
1. Acesse "Criar Bot"
2. Veja os 4 templates na seção "Opcional - Carregar Template:"
3. Clique no template que deseja
4. Os dados são preenchidos automaticamente
5. Adicione seu token WhatsApp
6. Clique "Criar Bot"

### Opção 2: Criar Bot Vazio

1. Acesse "Criar Bot"
2. Preencha os campos:
   - **Nome do Bot** *: Nome único para identificar
   - **Descrição**: O que o bot faz
   - **Mensagem de Boas-vindas**: Primeira mensagem
   - **Token WhatsApp**: Seu token da API
3. Clique "Criar Bot"

---

## Adicionar Respostas

### Resposta Simples de Texto

```
Palavra-chave: olá|oi|bom dia
Tipo: 💬 Texto Simples
Mensagem: Olá! Bem-vindo! 👋
```

### Resposta com Múltipla Escolha ⭐

```
Palavra-chave: ajuda|suporte|dúvida
Tipo: 📋 Múltipla Escolha
Pergunta: Como posso ajudá-lo?

Opções:
1. ❓ Dúvidas → "Qual sua dúvida?"
2. 📦 Rastrear → "Digite o número do pedido"
3. 💳 Pagamento → "Qual o problema?"
4. 📞 Agente → "Aguarde um momento"
```

### Resposta com Botões

```
Palavra-chave: menu|opções
Tipo: 🔘 Botões
Mensagem: Escolha uma opção:

Botões:
1. [Inicio]  → https://seusite.com
2. [Contato] → Clique aqui
3. [Sair]    → Até logo!
```

### Resposta com Lista

```
Palavra-chave: produtos|catálogo
Tipo: 📱 Lista
Mensagem: Veja nossos produtos:

Seção: Destaques
- Produto A: Descrição - R$ 99,90
- Produto B: Descrição - R$ 149,90
- Produto C: Descrição - R$ 199,90
```

### Resposta com Imagem

```
Palavra-chave: foto|imagem|logo
Tipo: 🖼️ Imagem
URL: https://seusite.com/imagem.jpg
Legenda: Nossa logo oficial
```

### Resposta Condicional

```
Palavra-chave: status|situação
Tipo: 🔀 Condicional

Condição 1: Se pedido = "123" → "Seu pedido foi enviado"
Condição 2: Se nome contém "João" → "Olá João!"
Padrão: "Não encontrei informações"
```

### Resposta em Sequência

```
Palavra-chave: tutorial|como
Tipo: ⏱️ Sequência

Mensagem 1 (0s): "Vou te ensinar passo a passo..."
Mensagem 2 (2s): "Passo 1: ..."
Mensagem 3 (4s): "Passo 2: ..."
Mensagem 4 (6s): "Pronto! Você conseguiu!"
```

---

## Tipos de Resposta

| Tipo | Ícone | Descrição | Uso |
|------|-------|-----------|-----|
| Texto Simples | 💬 | Mensagem de texto | Respostas rápidas |
| Múltipla Escolha | 📋 | Várias opções | Menus interativos |
| Botões | 🔘 | Até 3 botões | Links e ações |
| Lista | 📱 | Menu com listas | Produtos, serviços |
| Imagem | 🖼️ | Com legenda | Fotos, logos |
| Documento | 📄 | PDF, Word | Manuais, contratos |
| Localização | 📍 | Mapa | Endereços |
| Condicional | 🔀 | Com lógica | Respostas dinâmicas |
| Sequência | ⏱️ | Múltiplas mensagens | Tutoriais, histórias |
| Menu | 📐 | Menu navegável | Categorias |

---

## Usar Templates

### Exemplo: Bot de Suporte Completo

```javascript
// Resposta 1: Saudação com múltipla escolha
Palavra-chave: "oi|olá|bom dia"
Tipo: Múltipla Escolha
Pergunta: "👋 Olá! Como posso ajudá-lo?"

Opções:
- ❓ Dúvidas sobre Produtos
- 📦 Rastrear Pedido
- 💳 Problemas de Pagamento
- 📞 Falar com Agente

// Resposta 2: Produtos
Palavra-chave: "produto|dúvida|qualidade"
Tipo: Texto Simples
Mensagem: "📦 Estamos aqui para ajudar! Qual é sua dúvida?"

// Resposta 3: Rastreamento
Palavra-chave: "pedido|rastrear|entrega"
Tipo: Texto Simples
Mensagem: "📦 Digite seu número de pedido para rastreamento"

// Resposta 4: Horário de funcionamento
Palavra-chave: "horário|aberto|fechado"
Tipo: Texto Simples
Mensagem: "⏰ Funciono de seg-sex 8h-18h, sáb 8h-13h"
```

---

## Dicas e Truques

### 🎯 Palavras-chave Eficazes

```
Não: "olá"
Sim: "olá|oi|opa|hey|bom dia|boa tarde|boa noite"

Não: "ajuda"
Sim: "ajuda|suporte|dúvida|problema|socorro|help"

Não: "sim"
Sim: "sim|s|yes|ok|certo|pode ser|tá bom"
```

### 💡 Dicas de Design

1. **Use Emojis** para tornar mais visual e amigável
2. **Mantenha Curto** - Mensagens longas cansam
3. **Seja Claro** - Instruções diretas e óbvias
4. **Respostas Padrão** - Sempre tenha uma resposta genérica
5. **Ofereça Opções** - Múltipla escolha é melhor que texto livre

### 🔧 Boas Práticas

```
✅ Bom:
"🤔 Qual sua dúvida?
1. ❓ Produtos
2. 📦 Entrega
3. 💳 Pagamento"

❌ Ruim:
"o que você quer?"
```

### 📈 Crescimento

1. **Comece Simples** - Poucas respostas, múltiplas escolhas
2. **Monitore Respostas** - Veja quais são mais usadas
3. **Melhore Continuamente** - Adicione novas respostas
4. **Personalize** - Use templates como base, customize

---

## ❓ Perguntas Frequentes

### Como obtenho o token WhatsApp?
1. Acesse https://developers.facebook.com
2. Crie uma conta/app
3. Configure a API do WhatsApp Business
4. Copie o token

### Posso usar caracteres especiais?
Sim! Use acentos, símbolos e emojis sem problema.

### Qual é o máximo de opções?
- Múltipla Escolha: Ilimitado
- Botões: Máximo 3
- Lista: Ilimitada

### Como testar o bot?
Você pode testar enviando mensagens para o número WhatsApp configurado.

### Posso editar um bot?
Sim! Acesse "Meus Bots", clique em editar e mude o que quiser.

### Como deletar um bot?
Acesse "Meus Bots" e clique no botão de deletar (🗑️).

---

## 📞 Suporte

**Problemas?**
1. Verifique se o token está correto
2. Verifique a palavra-chave (use pipe |)
3. Teste com palavras simples primeiro
4. Veja o console do navegador (F12) para erros

---

## 🎉 Parabéns!

Você está pronto para criar bots incríveis no WhatsApp! 

**Próximas Ações:**
1. ✅ Criar seu primeiro bot
2. ✅ Adicionar respostas com múltipla escolha
3. ✅ Testar com seus amigos
4. ✅ Compartilhar o bot

---

**Bem-vindo ao Futuro da Automação! 🚀**

Data: 17 de Dezembro de 2026  
Versão: 2.0 (PT-BR Edition)
