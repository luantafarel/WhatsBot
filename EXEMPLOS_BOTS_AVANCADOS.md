# 🤖 BotFlow - Exemplos Avançados de Chatbots

Mais 6 exemplos de chatbots prontos para usar com BotFlow, além dos 4 que já temos.

---

## 🏪 5. Bot de E-commerce (Loja Online)

### Descrição
Bot completo para loja virtual com catálogo, carrinho e integração com pagamento.

### Configuração Inicial
```json
{
  "name": "Bot E-commerce",
  "description": "Bot para gerenciar vendas e consultas de produtos",
  "template": "ECOMMERCE",
  "language": "pt-BR",
  "version": "1.0"
}
```

### Respostas Configuradas

**1. Mensagem de Boas-vindas**
```
Tipo: MULTIPLE_CHOICE
Pergunta: "Bem-vindo à nossa loja! 🛍️ O que você deseja?"
Opções:
  - 👕 Ver Produtos (nextResponse: "products_menu")
  - 📦 Rastrear Pedido (nextResponse: "track_order")
  - 💳 Pagar Fatura (nextResponse: "payment_process")
  - 👥 Falar com Suporte (nextResponse: "support_agent")
```

**2. Menu de Produtos**
```
Tipo: BUTTONS
Texto: "Escolha a categoria:"
Botões:
  - Roupas (action: "show_clothes")
  - Eletrônicos (action: "show_electronics")
  - Acessórios (action: "show_accessories")
  - Voltar (action: "back_menu")
```

**3. Adicionar ao Carrinho**
```
Tipo: TEXT_SIMPLE
Trigger: "Adicionar ao carrinho"
Resposta: "✅ Produto adicionado! Deseja continuar comprando ou ir para o checkout?
           
           Responda:
           - sim (continuar)
           - checkout (finalizar)"
```

**4. Rastreamento de Pedido**
```
Tipo: CONDITIONAL
Trigger: "rastrear pedido"
Condições:
  - Se pedido_existe: Enviar localização atual
  - Se não_existe: Pedir número do pedido
Resposta: "📍 Seu pedido está: [Em Processamento / Em Trânsito / Entregue]"
```

**5. Pagamento Seguro**
```
Tipo: SEQUENCE
Trigger: "checkout"
Sequência:
  1. "Qual é a forma de pagamento? (Cartão / Boleto / Pix)"
  2. "Confirmar dados de entrega?"
  3. "Pagamento processado com sucesso! ✅"
  4. "Você receberá um email com confirmação."
```

**6. Suporte ao Cliente**
```
Tipo: MULTIPLE_CHOICE
Trigger: "suporte"
Pergunta: "Como podemos ajudar?"
Opções:
  - ❌ Cancelar Pedido
  - 🔄 Trocar Produto
  - ❓ Dúvida
  - 📞 Falar com Agente
```

---

## 👔 6. Bot de RH (Recursos Humanos)

### Descrição
Bot para gerenciar recrutamento, folha de ponto e processos HR internos.

### Configuração Inicial
```json
{
  "name": "Bot RH",
  "description": "Assistente de RH para candidatos e colaboradores",
  "template": "HR",
  "language": "pt-BR",
  "version": "1.0"
}
```

### Respostas Configuradas

**1. Boas-vindas**
```
Tipo: MULTIPLE_CHOICE
Pergunta: "Olá! Você é um candidato ou colaborador? 👋"
Opções:
  - 🎓 Candidato
  - 👨‍💼 Colaborador
  - 📋 Informações Gerais
```

**2. Fluxo de Recrutamento**
```
Tipo: SEQUENCE
Trigger: "candidato"
Sequência:
  1. "Bem-vindo! Vamos começar o processo de recrutamento. 📝"
  2. "Qual é o seu nome completo?"
  3. "Qual posição você está aplicando?"
  4. "Pode deixar seu currículo em PDF?"
  5. "Obrigado! Entraremos em contato em breve. ✅"
```

**3. Consultar Ponto Eletrônico**
```
Tipo: CONDITIONAL
Trigger: "meu ponto"
Condições:
  - Se autenticado: Mostrar horas do mês
  - Se não_autenticado: Pedir matrícula
Resposta: "📊 Suas horas este mês:
           - Horas trabalhadas: 160h
           - Falta: 0h
           - Hora extra: 2h"
```

**4. Solicitar Férias**
```
Tipo: TEXT_SIMPLE
Trigger: "férias"
Resposta: "Para solicitar férias, envie:
          FÉRIAS DD/MM/YYYY até DD/MM/YYYY
          
          Exemplo: FÉRIAS 01/01/2025 até 15/01/2025"
```

**5. Benefícios**
```
Tipo: BUTTONS
Trigger: "benefícios"
Texto: "Que informação você precisa?"
Botões:
  - Vale Refeição (action: "meal_voucher")
  - Vale Transporte (action: "transport_voucher")
  - Plano de Saúde (action: "health_plan")
  - Mais (action: "more_benefits")
```

**6. Suporte HR**
```
Tipo: CONDITIONAL
Trigger: "suporte"
Redireciona para: agente_hr
Resposta: "Conectando você com nosso time de HR... 🤝"
```

---

## 🎓 7. Bot de Educação (Cursos Online)

### Descrição
Bot para gerenciar matrículas, aulas, dúvidas e certificação.

### Configuração Inicial
```json
{
  "name": "Bot Educação",
  "description": "Assistente educacional para cursos online",
  "template": "EDUCATION",
  "language": "pt-BR",
  "version": "1.0"
}
```

### Respostas Configuradas

**1. Bem-vindo**
```
Tipo: MULTIPLE_CHOICE
Pergunta: "Bem-vindo à Plataforma de Cursos! 📚"
Opções:
  - 📖 Descobrir Cursos
  - 🎯 Meus Cursos
  - 📝 Fazer Prova
  - 👨‍🏫 Dúvidas (nextResponse: "ask_teacher")
```

**2. Catálogo de Cursos**
```
Tipo: BUTTONS
Trigger: "cursos"
Texto: "Escolha a área de interesse:"
Botões:
  - Programação (action: "programming")
  - Design (action: "design")
  - Business (action: "business")
  - Mais (action: "all_courses")
```

**3. Inscrição em Curso**
```
Tipo: SEQUENCE
Trigger: "inscrever"
Sequência:
  1. "Qual curso você deseja fazer?"
  2. "Qual é o seu CPF ou email?"
  3. "Como você pagará? (Cartão/Boleto)"
  4. "✅ Inscrição confirmada! Comece a estudar!"
  5. "Link para primeira aula: https://..."
```

**4. Assistente de Dúvidas**
```
Tipo: CONDITIONAL
Trigger: "dúvida"
Condições:
  - Se dúvida_frequente: Resposta automática
  - Se não: Redirecionar para professor
Resposta: "Qual é sua dúvida? (ou envie numero do topico)"
```

**5. Módulos de Aprendizado**
```
Tipo: BUTTONS
Trigger: "meus_cursos"
Texto: "Seus cursos em progresso:"
Botões:
  - Curso 1: Python (60% concluído)
  - Curso 2: React (20% concluído)
  - Ver Certificados (action: "certificates")
```

**6. Prova Online**
```
Tipo: SEQUENCE
Trigger: "fazer_prova"
Sequência:
  1. "Qual curso você quer fazer prova?"
  2. "Você tem 60 minutos. Começar agora? (sim/não)"
  3. "Pergunta 1: ..."
  4. "Sua nota: 85/100 ✅"
  5. "Certificado disponível para download!"
```

---

## 🍕 8. Bot de Delivery/Restaurante

### Descrição
Bot para fazer pedidos, rastrear entrega e gerenciar promoções.

### Configuração Inicial
```json
{
  "name": "Bot Delivery",
  "description": "Faça seu pedido de forma rápida e fácil",
  "template": "DELIVERY",
  "language": "pt-BR",
  "version": "1.0"
}
```

### Respostas Configuradas

**1. Menu de Entrada**
```
Tipo: MULTIPLE_CHOICE
Pergunta: "🍔 Bem-vindo! O que você quer?"
Opções:
  - 🍕 Fazer Pedido
  - 📍 Rastrear Pedido
  - 🏪 Ver Cardápio
  - 💰 Promoções
  - 👥 Suporte
```

**2. Cardápio Interativo**
```
Tipo: BUTTONS
Trigger: "cardapio"
Texto: "Escolha a categoria:"
Botões:
  - 🍕 Pizzas
  - 🍔 Hambúrgueres
  - 🥗 Saladas
  - 🍜 Massas
  - 🥤 Bebidas
  - 🍰 Sobremesas
```

**3. Adicionar ao Pedido**
```
Tipo: TEXT_SIMPLE
Trigger: "pizza"
Resposta: "Que tipo de pizza você deseja?

🍕 Mozzarella - R$ 35,00
🍕 Calabresa - R$ 38,00
🍕 Portuguesa - R$ 40,00
🍕 Especial - R$ 45,00

Responda: pizza_nome quantidade"
```

**4. Resumo do Pedido**
```
Tipo: SEQUENCE
Trigger: "confirmar"
Sequência:
  1. "Seu pedido:"
  2. "2x Pizza Mozzarella - R$ 70,00"
  3. "1x Refrigerante 2L - R$ 10,00"
  4. "Total: R$ 80,00"
  5. "Qual é seu endereço de entrega?"
  6. "Escolha a forma de pagamento (Dinheiro/Cartão/Pix)"
  7. "✅ Pedido confirmado! Tempo: 45 minutos"
```

**5. Rastreamento em Tempo Real**
```
Tipo: CONDITIONAL
Trigger: "rastrear"
Atualiza: A cada 5 minutos
Resposta: "📍 Seu pedido está:
           ⏳ 00:15 - Preparando
           🏍️ 00:30 - Saindo para entrega
           ✅ 00:45 - Chegando em breve!"
```

**6. Promoções**
```
Tipo: BUTTONS
Trigger: "promocoes"
Texto: "🎉 Promoções Especiais:"
Botões:
  - Combo Noite (3 pizzas + bebida por R$ 99)
  - Fim de Semana (Pague 2, leve 3)
  - Fidelidade (10% de desconto em cada pedido)
```

---

## 🏘️ 9. Bot de Imóveis (Real Estate)

### Descrição
Bot para buscar imóveis, agendar visitas e obter informações sobre propriedades.

### Configuração Inicial
```json
{
  "name": "Bot Imóveis",
  "description": "Encontre seu próximo imóvel",
  "template": "REAL_ESTATE",
  "language": "pt-BR",
  "version": "1.0"
}
```

### Respostas Configuradas

**1. Bem-vindo**
```
Tipo: MULTIPLE_CHOICE
Pergunta: "🏠 Bem-vindo à Busca de Imóveis!"
Opções:
  - 🔍 Buscar Imóvel
  - 🗓️ Agendar Visita
  - 📊 Avaliação Gratuita
  - 💬 Falar com Corretor
  - 📞 Contato
```

**2. Filtros de Busca**
```
Tipo: SEQUENCE
Trigger: "buscar"
Sequência:
  1. "Que tipo de imóvel? (Apartamento/Casa/Comercial)"
  2. "Qual cidade/bairro?"
  3. "Faixa de preço? (Ex: 100 até 500 mil)"
  4. "Quantos quartos?"
  5. "Com garagem? (Sim/Não)"
  6. "Mostrando 5 imóveis disponíveis..."
```

**3. Detalhes de Imóvel**
```
Tipo: BUTTONS
Trigger: "imóvel_id"
Texto: "🏡 Rua das Flores, 123 - Apto 302
       Valor: R$ 350.000
       Área: 85m²
       3 Quartos | 2 Banheiros | 1 Garagem"
Botões:
  - 📸 Ver Fotos
  - 🗓️ Agendar Visita
  - 🤔 Mais Detalhes
  - 💬 Contatar Agente
```

**4. Agendar Visita**
```
Tipo: SEQUENCE
Trigger: "agendar"
Sequência:
  1. "Qual é o seu nome?"
  2. "Seu telefone ou email?"
  3. "Que dia prefere? (Ex: 20/12/2025)"
  4. "Que horário? (Manhã/Tarde/Noite)"
  5. "✅ Visita agendada para 20/12 às 14:00!"
  6. "Enviaremos confirmação via WhatsApp"
```

**5. Avaliação Gratuita**
```
Tipo: TEXT_SIMPLE
Trigger: "avaliacao"
Resposta: "Para uma avaliação gratuita do seu imóvel:
          
          1️⃣ Envie 3-4 fotos do imóvel
          2️⃣ Dados: área, quartos, banheiros
          3️⃣ Localização
          4️⃣ Enviamos orçamento em 24h"
```

**6. Suporte**
```
Tipo: CONDITIONAL
Trigger: "suporte"
Redireciona para: corretor_disponivel
Resposta: "🤝 Conectando com nosso melhor corretor..."
```

---

## 🏋️ 10. Bot de Academia/Fitness

### Descrição
Bot para gerenciar membros, aulas, treinos personalizados e dúvidas.

### Configuração Inicial
```json
{
  "name": "Bot Fitness",
  "description": "Seu assistente pessoal de fitness",
  "template": "FITNESS",
  "language": "pt-BR",
  "version": "1.0"
}
```

### Respostas Configuradas

**1. Bem-vindo**
```
Tipo: MULTIPLE_CHOICE
Pergunta: "💪 Bem-vindo à Academia FitFlow!"
Opções:
  - 🤸 Treino do Dia
  - 📅 Aulas Disponíveis
  - 🧑‍💼 Personal Trainer
  - 🏆 Desafios
  - 👥 Minha Conta (nextResponse: "account_menu")
```

**2. Treino Personalizado**
```
Tipo: SEQUENCE
Trigger: "treino_do_dia"
Sequência:
  1. "Qual é seu objetivo? (Ganhar massa/Perder peso/Definir)"
  2. "Qual seu nível? (Iniciante/Intermediário/Avançado)"
  3. "Quanto tempo tem disponível? (30/45/60 min)"
  4. "Seu treino para hoje:
       
       Aquecimento: 5 min na esteira
       Supino: 4 séries x 10 reps
       Rosca Direta: 3 séries x 8 reps
       Voador: 3 séries x 12 reps
       Alongamento: 5 min"
```

**3. Aulas em Grupo**
```
Tipo: BUTTONS
Trigger: "aulas"
Texto: "🎵 Aulas Disponíveis Hoje:"
Botões:
  - 🕖 09:00 - Spinning (Sala 1)
  - 🕖 10:00 - Yoga (Sala 2)
  - 🕖 14:00 - Crossfit (Pátio)
  - 🕖 18:00 - Zumba (Sala 3)
  - 🕖 19:00 - Pilates (Sala 4)
```

**4. Inscrição em Aula**
```
Tipo: SEQUENCE
Trigger: "inscricao_aula"
Sequência:
  1. "Qual aula deseja fazer?"
  2. "✅ Você foi inscrito na Spinning 09:00!"
  3. "Aviso: Comece 5 minutos antes"
  4. "Dúvidas? Fale com o instrutor"
```

**5. Contador de Calorias**
```
Tipo: TEXT_SIMPLE
Trigger: "calorias"
Resposta: "Qual atividade você fez?

🏃 Corrida: 400 cal (30 min)
🚴 Bike: 300 cal (30 min)
🏊 Natação: 350 cal (30 min)
💪 Musculação: 250 cal (30 min)
🧘 Yoga: 100 cal (60 min)

Responda: atividade tempo (minutos)"
```

**6. Desafios e Pontos**
```
Tipo: BUTTONS
Trigger: "desafios"
Texto: "🏆 Desafios Desta Semana:"
Botões:
  - 💧 Beba 2L de água por dia (+10 pts)
  - 🏃 Faça 10 mil passos (+15 pts)
  - 🥗 Refeição saudável (+5 pts)
  - 🏋️ Treino Completo (+20 pts)
  - Ver Ranking (action: "ranking")
```

---

## 🏥 11. Bot de Saúde/Consultório

### Descrição
Bot para agendar consultas, lembrar de medicações e dúvidas gerais.

### Configuração Inicial
```json
{
  "name": "Bot Saúde",
  "description": "Seu assistente de saúde e bem-estar",
  "template": "HEALTH",
  "language": "pt-BR",
  "version": "1.0"
}
```

### Respostas Configuradas

**1. Bem-vindo**
```
Tipo: MULTIPLE_CHOICE
Pergunta: "🏥 Bem-vindo ao Consultório MediCare!"
Opções:
  - 🗓️ Agendar Consulta
  - 💊 Recordar Medicação
  - 🩺 Sintomas
  - 📋 Seus Dados
  - 👨‍⚕️ Telemedicina
```

**2. Agendamento de Consulta**
```
Tipo: SEQUENCE
Trigger: "agendar"
Sequência:
  1. "Qual especialidade? (Clínico/Cardiologia/Ortopedia/etc)"
  2. "Qual data? (formato: DD/MM)"
  3. "Qual horário? (Manhã/Tarde)"
  4. "✅ Consulta agendada com Dr. Silva"
  5. "Data: 22/12/2025 às 10:00"
  6. "Local: Rua das Flores, 456"
```

**3. Lembretes de Medicação**
```
Tipo: CONDITIONAL
Trigger: "medicacao"
Frequência: Diária
Resposta: "💊 Hora de tomar medicação!

Medicação: Ibuprofeno 500mg
Horário: 08:00
Refeição: Após café da manhã

Enviaremos reminders às 08:00 e 20:00"
```

**4. Avaliação de Sintomas**
```
Tipo: TEXT_SIMPLE
Trigger: "sintomas"
Resposta: "Descreva seus sintomas:

Exemplos:
- Febre + tosse + dor de cabeça
- Dor nas costas + inchaço
- Coceira + erupção na pele

AVISO: Se grave, procure emergência!"
```

**5. Histórico Médico**
```
Tipo: BUTTONS
Trigger: "meus_dados"
Texto: "📋 Seus Dados Médicos:"
Botões:
  - Exames Recentes (action: "exams")
  - Prescrições Ativas (action: "prescriptions")
  - Alergias (action: "allergies")
  - Contatos Emergência (action: "emergency")
```

**6. Telemedicina**
```
Tipo: SEQUENCE
Trigger: "telemedicina"
Sequência:
  1. "Marcar videoconsulta com um médico?"
  2. "Qual especialidade?"
  3. "Que horário prefere?"
  4. "✅ Consulta marcada!"
  5. "Link da videochamada será enviado 10 min antes"
```

---

## 📊 Comparativo de Todos os Bots

| Bot | Tipos de Resposta | Complexidade | Usuários Alvo |
|-----|------------------|--------------|---------------|
| Suporte | MULTIPLE_CHOICE, TEXT | Baixa | Clientes |
| Vendas | SEQUENCE, BUTTONS | Média | Clientes + Leads |
| Agendamento | CONDITIONAL, SEQUENCE | Média | Clientes |
| FAQ | TEXT, BUTTONS | Baixa | Visitantes |
| E-commerce | MULTIPLE_CHOICE, SEQUENCE | Alta | Clientes |
| RH | SEQUENCE, CONDITIONAL | Alta | Candidatos + Funcionários |
| Educação | BUTTONS, SEQUENCE | Alta | Alunos |
| Delivery | CONDITIONAL, MULTIPLE_CHOICE | Alta | Clientes |
| Imóveis | SEQUENCE, BUTTONS | Média | Clientes |
| Fitness | BUTTONS, SEQUENCE | Média | Membros |
| Saúde | SEQUENCE, CONDITIONAL | Alta | Pacientes |

---

## 🚀 Como Usar

1. **Escolha um template** de acordo com seu negócio
2. **Customize as respostas** com seu texto e dados
3. **Integre webhooks** se necessário (pagamento, banco de dados, etc)
4. **Teste o bot** com mensagens reais
5. **Lance para seus clientes!**

Todos esses bots estão prontos para serem configurados no **BotFlow**! 🎉
