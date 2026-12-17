# 🎨 BotFlow - Branding & Identity

**Nome Oficial**: BotFlow  
**Tagline**: "Crie bots personalizados para WhatsApp sem código"  
**Versão**: 2.0  
**Data**: 17 de Dezembro de 2026

---

## 🎯 Identidade Visual

### 1. Nome e Logo

#### Nome
- **Principal**: BotFlow
- **Tagline**: "Crie bots personalizados para WhatsApp sem código"
- **Descrição**: Plataforma moderna e intuitiva para criar chatbots customizados

#### Logo Conceitos

**Conceito 1: Fluxo de Dados**
```
╔═══════════════════════════╗
║  ◊  →  ◊  →  ◊  →  ◊     ║  Fluxo de conversa
║                           ║
║      🤖  BotFlow          ║
╚═══════════════════════════╝
```

**Conceito 2: Bolha de Chat + Flecha**
```
  ╭─────╮
  │  💬  │
  │      │  → Fluxo contínuo
  ╰─────╯
   BotFlow
```

**Conceito 3: Espiral de Fluxo**
```
     ◆
    ╱│╲
   ╱ │ ╲
  ◆  │  ◆
   ╲ │ ╱
    ╲│╱
     ◆
   BotFlow
```

### 2. Paleta de Cores (Gradiente Multi-cor) 🌈

#### Cores Primárias
```css
--color-primary-1: #667eea;      /* Roxo Claro */
--color-primary-2: #764ba2;      /* Roxo Escuro */
--color-secondary-1: #f093fb;    /* Rosa/Magenta */
--color-secondary-2: #4facfe;    /* Azul Claro */
--color-accent-1: #43e97b;       /* Verde Menta */
--color-accent-2: #fa7e1e;       /* Laranja */
```

#### Gradientes Principais
```css
/* Gradiente Principal - Roxo Rosa Azul */
--gradient-main: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);

/* Gradiente Secundário - Azul Verde */
--gradient-secondary: linear-gradient(135deg, #4facfe 0%, #43e97b 100%);

/* Gradiente Neutro - Cinza Gradual */
--gradient-neutral: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);

/* Gradiente Quente - Laranja Roxo */
--gradient-warm: linear-gradient(135deg, #fa7e1e 0%, #764ba2 100%);

/* Gradiente Cool - Azul Verde */
--gradient-cool: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
```

#### Cores Neutras
```css
--color-bg-light: #f7f7f7;       /* Fundo claro */
--color-bg-dark: #1a1a1a;        /* Fundo escuro */
--color-text-primary: #2d3748;   /* Texto principal */
--color-text-secondary: #718096; /* Texto secundário */
--color-border: #e2e8f0;         /* Bordas */
--color-shadow: rgba(0, 0, 0, 0.1); /* Sombras */
```

#### Cores de Status
```css
--color-success: #48bb78;        /* Verde Sucesso */
--color-warning: #ed8936;        /* Laranja Alerta */
--color-error: #f56565;          /* Vermelho Erro */
--color-info: #4299e1;           /* Azul Informação */
```

### 3. Tipografia

#### Fontes Recomendadas
```css
/* Headings - Moderno e Bold */
font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
font-weight: 700; /* Bold */
letter-spacing: -0.5px;

/* Body - Legível */
font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
font-weight: 400; /* Regular */
line-height: 1.6;

/* Code - Monospace */
font-family: 'Fira Code', 'Monaco', monospace;
font-weight: 500;
```

#### Tamanhos
```css
h1: 32px / 40px (font-weight: 700)
h2: 28px / 36px (font-weight: 700)
h3: 24px / 32px (font-weight: 600)
h4: 20px / 28px (font-weight: 600)
p:  16px / 24px (font-weight: 400)
small: 14px / 20px (font-weight: 400)
```

### 4. Componentes de Design

#### Buttons
```css
/* Primary Button - Gradiente Roxo */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
color: white;
padding: 12px 24px;
border-radius: 8px;
border: none;
cursor: pointer;
transition: transform 0.2s, box-shadow 0.2s;
box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);

/* Primary Button Hover */
transform: translateY(-2px);
box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);

/* Secondary Button - Contorno */
background: transparent;
border: 2px solid #667eea;
color: #667eea;
padding: 10px 22px;
border-radius: 8px;
```

#### Cards
```css
/* Glassmorphism Card */
background: rgba(255, 255, 255, 0.95);
backdrop-filter: blur(10px);
border: 1px solid rgba(102, 126, 234, 0.2);
border-radius: 16px;
padding: 24px;
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

/* Card Hover */
transform: translateY(-4px);
box-shadow: 0 12px 48px rgba(102, 126, 234, 0.15);
```

#### Inputs
```css
/* Input Field */
background: rgba(255, 255, 255, 0.9);
border: 2px solid #e2e8f0;
border-radius: 8px;
padding: 12px 16px;
font-size: 16px;
transition: all 0.3s;

/* Input Focus */
border-color: #667eea;
box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
background: rgba(255, 255, 255, 1);
```

### 5. Iconografia

#### Ícones Recomendados
- Biblioteca: Feather Icons, Material Design, Heroicons
- Estilo: Outline, 24px padrão
- Cores: Seguir paleta primária

#### Ícones Principais
```
🤖 Bot / Chatbot
💬 Chat / Mensagem
⚙️  Configurações
📊 Dashboard / Analytics
🎨 Customizar / Design
🔧 Ferramentas / Setup
📱 Mobile / Dispositivo
🌐 Web / Online
```

### 6. Padrões de Uso

#### Backgrounds
```css
/* Background com Gradiente Principal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);

/* Background com Gradiente Secundário */
background: linear-gradient(135deg, #4facfe 0%, #43e97b 100%);

/* Background Combinado (Múltiplo) */
background: 
  linear-gradient(135deg, #667eea 0%, #764ba2 100%),
  linear-gradient(45deg, #f093fb 0%, #4facfe 100%);
background-blend-mode: overlay;
```

#### Animações
```css
/* Fade In */
animation: fadeIn 0.3s ease-in-out;

/* Slide Up */
animation: slideUp 0.4s ease-out;

/* Pulse */
animation: pulse 2s infinite;

/* Bounce */
animation: bounce 0.6s ease-out;
```

### 7. Responsividade

#### Breakpoints
```css
/* Mobile */
@media (max-width: 480px) {
  font-size: 14px;
  padding: 12px;
  margin: 8px;
}

/* Tablet */
@media (min-width: 481px) and (max-width: 768px) {
  font-size: 16px;
  padding: 16px;
  margin: 12px;
}

/* Desktop */
@media (min-width: 769px) {
  font-size: 18px;
  padding: 24px;
  margin: 16px;
}

/* Large Screen */
@media (min-width: 1024px) {
  font-size: 20px;
  padding: 32px;
  margin: 20px;
}
```

---

## 🎁 Aplicações do Branding

### Website
- Logo no header
- Gradiente multi-cor nos CTAs
- Cards com glassmorphism
- Animações suaves

### Dashboard
- Gradiente roxo como cor primária
- Ícones com cores de status
- Charts com paleta gradiente
- Transitions smooth

### Componentes
- Buttons com gradiente
- Cards com blur effect
- Inputs com focus gradient
- Modais com backdrop escuro

### Marketing
- Materiais com gradiente principal
- Tipografia moderna
- Consistência visual
- Brand guidelines

---

## 📄 Resumo da Paleta

| Uso | Cor | Código |
|-----|-----|--------|
| **Primária** | Roxo | #667eea |
| **Primária Dark** | Roxo Escuro | #764ba2 |
| **Secundária** | Rosa | #f093fb |
| **Secundária** | Azul | #4facfe |
| **Accent** | Verde | #43e97b |
| **Accent** | Laranja | #fa7e1e |
| **Neutro Light** | Cinza Claro | #f7f7f7 |
| **Neutro Dark** | Cinza Escuro | #2d3748 |
| **Success** | Verde | #48bb78 |
| **Error** | Vermelho | #f56565 |

---

## 🚀 Próximos Passos

1. ✅ Definir nome: **BotFlow**
2. ✅ Definir paleta: **Gradiente Multi-cor**
3. ✅ Criar ícone/logo
4. ⏳ Atualizar website com novo branding
5. ⏳ Criar brand guidelines (PDF)
6. ⏳ Design social media kit

---

**BotFlow** - Crie bots personalizados para WhatsApp sem código! 🚀
