# 📚 Exemplos de Bots Prontos (PT-BR)

## Exemplo 1: Bot de Suporte Completo 🤝

### Configuração Básica
```
Nome: Suporte Técnico 24/7
Descrição: Bot de suporte automático com múltiplas categorias
Mensagem de Boas-vindas: Olá! 👋 Bem-vindo ao suporte técnico. Como posso ajudá-lo?
```

### Respostas

#### **Resposta 1: Menu Principal**
```
Palavra-chave: oi|olá|start|menu|ajuda|suporte
Tipo: 📋 Múltipla Escolha
Pergunta: 👋 Qual é o seu problema?

Opções:
━━━━━━━━━━━━━━━━━━━━━
1️⃣ ❌ Sistema não abre
   → Resposta: "Vamos resolver juntos! Os passos são:
     1. Limpe o cache do navegador
     2. Feche e abra novamente
     3. Se persistir, contate o agente"

2️⃣ 🔑 Esqueci a senha
   → Resposta: "Sem problema! Acesse esqueci-senha.com.br 
     ou envie um email para suporte@empresa.com.br"

3️⃣ 💳 Pagamento rejeitado
   → Resposta: "Verifique se:
     - Cartão está vencido
     - Dados estão corretos
     - Há saldo disponível"

4️⃣ 📞 Falar com agente
   → Resposta: "Um agente nosso logo estará com você!
     Horário: seg-sex 8h-18h"
━━━━━━━━━━━━━━━━━━━━━
```

#### **Resposta 2: Status do Sistema**
```
Palavra-chave: status|sistema|servidor|funcionando
Tipo: 🔀 Condicional

Condição: Se hora >= 8 AND hora <= 18
  → Resposta: "✅ Todos os sistemas estão funcionando normalmente.
              Horário: ${hora}h"

Padrão: "🕐 Estamos fora do horário comercial.
         Voltamos amanhã às 8h!"
```

#### **Resposta 3: Tutoriais**
```
Palavra-chave: tutorial|como|passo a passo|help
Tipo: ⏱️ Sequência

Mensagem 1 (0s): "📚 Vou te guiar passo a passo!"
Mensagem 2 (2s): "Passo 1️⃣: Acesse sua conta"
Mensagem 3 (4s): "Passo 2️⃣: Clique em 'Configurações'"
Mensagem 4 (6s): "Passo 3️⃣: Selecione 'Suporte Técnico'"
Mensagem 5 (8s): "✅ Pronto! Você conseguiu!"
Mensagem 6 (10s): "Alguma dúvida? Responda para continuar"
```

#### **Resposta 4: Horário de Funcionamento**
```
Palavra-chave: horário|aberto|fechado|funcionamento|disponível
Tipo: 💬 Texto Simples
Mensagem: "⏰ Nosso Horário de Funcionamento:
           🕐 Segunda a Sexta: 8h às 18h
           🕐 Sábado: 8h às 13h
           🚫 Domingo: Fechado
           
           Estamos sempre aqui para ajudar! 😊"
```

---

## Exemplo 2: Bot de Vendas de Produtos 🛍️

### Configuração Básica
```
Nome: Loja Online Bot
Descrição: Bot vendedor com catálogo de produtos
Mensagem de Boas-vindas: Bem-vindo à nossa loja! 🛍️ Veja nossos produtos
```

### Respostas

#### **Resposta 1: Catálogo Interativo**
```
Palavra-chave: catálogo|produtos|loja|comprar|preço
Tipo: 📱 Lista
Mensagem: "🛍️ Veja nossos produtos disponíveis:"

Seção 1: 👕 Camisetas
━━━━━━━━━━━━━━━━━━━━━
├─ Camiseta Básica
│  Descrição: 100% algodão, cores variadas
│  Valor: R$ 49,90
│
├─ Camiseta Premium
│  Descrição: Estampa personalizada
│  Valor: R$ 79,90
│
└─ Camiseta Sport
   Descrição: Tecido respirável
   Valor: R$ 89,90

Seção 2: 👖 Calças
━━━━━━━━━━━━━━━━━━━━━
├─ Calça Jeans
│  Descrição: Corte reto, cores clássicas
│  Valor: R$ 119,90
│
├─ Calça Social
│  Descrição: Elegante para trabalho
│  Valor: R$ 149,90
│
└─ Calça Legging
   Descrição: Confortável, perfeita para treino
   Valor: R$ 59,90
```

#### **Resposta 2: Escolha de Tamanho**
```
Palavra-chave: tamanho|qual tamanho|size|medida
Tipo: 📋 Múltipla Escolha
Pergunta: 📏 Qual é o seu tamanho?

Opções:
1️⃣ P (Pequeno) → "Prossiga com sua compra"
2️⃣ M (Médio) → "Prossiga com sua compra"
3️⃣ G (Grande) → "Prossiga com sua compra"
4️⃣ GG (Extra) → "Prossiga com sua compra"
```

#### **Resposta 3: Frete e Entrega**
```
Palavra-chave: frete|entrega|prazo|envio|correio
Tipo: 💬 Texto Simples
Mensagem: "📦 Informações de Entrega:

🚚 Frete:
├─ Frete Grátis: Compras acima de R$ 100
├─ Frete Pago: A partir de R$ 15,00
└─ Combinado: Economia em múltiplos itens

⏱️ Prazo:
├─ São Paulo: 1-2 dias úteis
├─ Outras regiões: 3-7 dias úteis
└─ Rastreamento: Enviado por email

💡 Dica: Aproveite nossa promoção de frete grátis! 🎉"
```

#### **Resposta 4: Código de Desconto**
```
Palavra-chave: desconto|cupom|promoção|código|oferta
Tipo: 🔘 Botões
Mensagem: "🎉 Aproveite nossos descontos:"

Botões:
1. [FRETE10] Frete 10% OFF
2. [PRIMEIRA20] 20% na primeira compra
3. [EMAIL15] 15% para inscritos
```

#### **Resposta 5: Avaliações e Comentários**
```
Palavra-chave: avaliação|review|comentário|qualidade|gostou
Tipo: 🖼️ Imagem
URL: https://seusite.com/avaliacoes.jpg
Legenda: "⭐⭐⭐⭐⭐ Veja o que nossos clientes dizem!
         'Produto excelente, entrega rápida!' - Maria
         'Recomendo!' - João"
```

---

## Exemplo 3: Bot de Agendamento 📅

### Configuração Básica
```
Nome: Agendador Clínica
Descrição: Bot para agendar consultas e serviços
Mensagem de Boas-vindas: Bem-vindo! 👋 Faça seu agendamento
```

### Respostas

#### **Resposta 1: Escolha de Serviço**
```
Palavra-chave: agendar|marcar|consulta|horário
Tipo: 📋 Múltipla Escolha
Pergunta: 📅 Qual serviço você deseja?

Opções:
1️⃣ ✂️ Corte de Cabelo (R$ 50)
2️⃣ 💅 Manicure (R$ 35)
3️⃣ 💆 Massagem (R$ 80)
4️⃣ 🧖 Hidratação Facial (R$ 60)
5️⃣ 🧵 Depilação (R$ 40)
```

#### **Resposta 2: Escolha de Profissional**
```
Palavra-chave: profissional|barbeiro|cabeleireiro|quem
Tipo: 📱 Lista
Mensagem: "👨‍💼 Escolha seu profissional:"

Seção: 💇 Cabelereiros
━━━━━━━━━━━━━━━━━━━━━
├─ João Silva
│  Especialista em cortes modernos
│  Experiência: 10 anos
│  Avaliação: ⭐⭐⭐⭐⭐
│
├─ Maria Santos
│  Especialista em coloração
│  Experiência: 8 anos
│  Avaliação: ⭐⭐⭐⭐⭐
│
└─ Pedro Costa
   Especialista em alongamento
   Experiência: 5 anos
   Avaliação: ⭐⭐⭐⭐
```

#### **Resposta 3: Horários Disponíveis**
```
Palavra-chave: horário|quando|dia|data
Tipo: 🔀 Condicional

Condição: Se dia_semana = "segunda"
  → "📅 Horários disponíveis para segunda:
     ⏰ 09:00 ✅
     ⏰ 10:30 ✅
     ⏰ 14:00 ✅
     ⏰ 15:30 ✅"

Condição: Se dia_semana = "fim_de_semana"
  → "😊 Que pena! Atendemos seg-sex 09h-18h"

Padrão: "📅 Aguarde informações de disponibilidade"
```

#### **Resposta 4: Confirmação de Agendamento**
```
Palavra-chave: confirmar|agendar|reservar|marcar
Tipo: ⏱️ Sequência

Mensagem 1 (0s): "✅ Seu agendamento foi confirmado!"
Mensagem 2 (1s): "📋 Detalhes:
                  🏢 Clínica Beleza
                  📅 Segunda-feira, 15/12/2026
                  ⏰ 14:00h
                  👨‍💼 Profissional: João Silva
                  💇 Serviço: Corte de Cabelo"
Mensagem 3 (3s): "📌 Lembrete: Chegue 10 minutos antes"
Mensagem 4 (5s): "❓ Precisa de mais informações?
                  Digite 'horário' ou 'profissional'"
```

#### **Resposta 5: Cancelamento**
```
Palavra-chave: cancelar|desmarcar|não vou|adiado
Tipo: 💬 Texto Simples
Mensagem: "😔 Sentiremos sua falta!

Para cancelar ou remarcar:
📞 Ligue: (11) 3000-0000
💬 WhatsApp: (11) 98765-4321
⏰ Horário: Seg-Sex 09h-18h

⚠️ Atenção: Cancele com 24h de antecedência
para evitar cobrança."
```

---

## Exemplo 4: Bot de FAQ - Perguntas Frequentes ❓

### Configuração Básica
```
Nome: FAQ Assistente
Descrição: Respostas automáticas para dúvidas comuns
Mensagem de Boas-vindas: Olá! 👋 Diga-me sua dúvida
```

### Respostas

#### **Resposta 1: Qual é o endereço?**
```
Palavra-chave: endereço|onde|localização|empresa|rua
Tipo: 📍 Localização
Latitude: -23.5505
Longitude: -46.6333
Nome: Empresa ACME - São Paulo, SP
```

#### **Resposta 2: Qual é o telefone?**
```
Palavra-chave: telefone|contato|ligar|número|call
Tipo: 🔘 Botões
Mensagem: "☎️ Entre em contato conosco:"

Botões:
1. [TELEFONAR] (11) 3000-0000
2. [EMAIL] suporte@empresa.com.br
3. [WHATSAPP] (11) 98765-4321
```

#### **Resposta 3: Qual o horário?**
```
Palavra-chave: horário|aberto|fechado|quando|atende
Tipo: 💬 Texto Simples
Mensagem: "🕐 Horário de Funcionamento:

📆 Segunda a Sexta
   ⏰ 08:00h às 18:00h

📆 Sábado
   ⏰ 09:00h às 13:00h

🚫 Domingo e Feriados
   FECHADO

✉️ Atendimento por email: 24h"
```

#### **Resposta 4: Como faço para devolver?**
```
Palavra-chave: devolver|devolução|troca|refund|voltei
Tipo: ⏱️ Sequência

Mensagem 1 (0s): "♻️ Política de Devolução"
Mensagem 2 (1s): "✅ Aceitamos devoluções em até 30 dias"
Mensagem 3 (2s): "📦 Produtos não utilizados e embalagem intacta"
Mensagem 4 (3s): "💰 Reembolso ou troca, sem taxa extra"
Mensagem 5 (4s): "📧 Contate: devoluções@empresa.com.br"
Mensagem 6 (5s): "✨ Satisfação garantida! 😊"
```

#### **Resposta 5: Qual é a garantia?**
```
Palavra-chave: garantia|defeito|problema|qualidade|quebrado
Tipo: 💬 Texto Simples
Mensagem: "🛡️ Nossa Garantia:

✅ GARANTIA DE 1 ANO
├─ Defeitos de fabricação: Substituição grátis
├─ Problemas técnicos: Conserto sem custo
└─ Danos durante entrega: Reembolso 100%

📞 Registre seu produto:
   👉 www.garantia.empresa.com.br

📋 Documentos necessários:
   ✓ Nota fiscal
   ✓ Número de série
   ✓ Fotografia do defeito

🎯 Processamento: 7 a 15 dias úteis"
```

#### **Resposta 6: Aceitam cartão?**
```
Palavra-chave: pagamento|cartão|boleto|pix|crédito|débito
Tipo: 📋 Múltipla Escolha
Pergunta: 💳 Como você deseja pagar?

Opções:
1️⃣ 💳 Cartão de Crédito
   Parcelamos em até 12x
   
2️⃣ 🏦 Boleto Bancário
   Vencimento em 3 dias
   
3️⃣📱 PIX
   Instantâneo, sem juros
   
4️⃣💰 Dinheiro
   À vista, 5% desconto
```

---

## 🎯 Dicas de Implementação

### Palavra-chave Estratégica
```javascript
// ❌ Ruim - Muito específico
trigger: "qual é o horário de funcionamento"

// ✅ Bom - Variações comuns
trigger: "horário|aberto|fechado|quando|atende|expediente|funciona"
```

### Combinação de Respostas
```javascript
// 1. Primeira resposta: Oferecer opções (Múltipla Escolha)
// 2. Segunda resposta: Detalhar (Texto, Lista ou Imagem)
// 3. Terceira resposta: Seguimento (Botões ou Sequência)
```

### Personalização com Dados
```javascript
// Use ${variável} para personalizar
"Olá ${nome}! Seu pedido ${numero} será entregue em ${dias} dias"
```

---

## 📊 Resumo dos Exemplos

| Bot | Uso Principal | Respostas | Complexidade |
|-----|---------------|-----------|--------------|
| Suporte | Atendimento ao cliente | 4-5 | Média |
| Vendas | E-commerce | 4-5 | Baixa |
| Agendamento | Clinicas/Salões | 5-6 | Alta |
| FAQ | Dúvidas comuns | 6+ | Baixa |

---

**Versão**: 2.0 (PT-BR)  
**Data**: 17 de Dezembro de 2026  
**Status**: Pronto para Usar 🚀
