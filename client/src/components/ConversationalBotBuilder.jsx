import React, { useState, useRef, useEffect } from 'react';
import { useBotStore } from '../store/botStore';
import { t } from '../utils/translations';
import { EXAMPLE_BOTS } from '../utils/advancedResponseTypes';
import '../styles/ConversationalBotBuilder.css';

function ConversationalBotBuilder({ onComplete }) {
  const { createBot } = useBotStore();
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [step, setStep] = useState('greeting'); // greeting, name, description, welcomeMsg, token, confirm
  const [botData, setBotData] = useState({});
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Start conversation on mount
  useEffect(() => {
    addMessage('bot', '👋 Olá! Bem-vindo ao WhatsBot!', 'intro');
    setTimeout(() => {
      addMessage('bot', 'Vou ajudá-lo a criar um bot incrível em alguns passos.\n\nVamos começar? (Digite "sim" ou "não")', 'prompt');
      setStep('greeting');
    }, 500);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = (sender, text, type = 'text', options = null) => {
    setMessages(prev => [...prev, { sender, text, type, options, timestamp: new Date() }]);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // User message
    addMessage('user', inputValue);
    const userInput = inputValue.toLowerCase().trim();
    setInputValue('');

    // Process based on current step
    switch (step) {
      case 'greeting':
        if (userInput === 'sim' || userInput === 's') {
          setTimeout(() => {
            addMessage('bot', '📝 Ótimo! Qual é o nome do seu bot?', 'prompt');
            setStep('name');
          }, 300);
        } else {
          addMessage('bot', 'Tudo bem! Se mudar de ideia, volte para criar um bot. 👋');
        }
        break;

      case 'name':
        setBotData(prev => ({ ...prev, name: inputValue }));
        setTimeout(() => {
          addMessage('bot', `✅ Nome: "${inputValue}"\n\nAgora, descreva brevemente o propósito do bot:`, 'prompt');
          setStep('description');
        }, 300);
        break;

      case 'description':
        setBotData(prev => ({ ...prev, description: inputValue }));
        setTimeout(() => {
          addMessage('bot', `✅ Descrição: "${inputValue}"\n\nQual será a mensagem de boas-vindas?`, 'prompt');
          setStep('welcomeMsg');
        }, 300);
        break;

      case 'welcomeMsg':
        setBotData(prev => ({ ...prev, welcomeMessage: inputValue }));
        setTimeout(() => {
          addMessage('bot', `✅ Mensagem: "${inputValue}"\n\nCole seu token do WhatsApp (ou digite "depois" para adicionar depois):`, 'prompt');
          setStep('token');
        }, 300);
        break;

      case 'token':
        if (userInput === 'depois') {
          setBotData(prev => ({ ...prev, whatsappToken: '' }));
        } else {
          setBotData(prev => ({ ...prev, whatsappToken: inputValue }));
        }
        setTimeout(() => {
          showConfirmation();
        }, 300);
        break;

      case 'confirm':
        if (userInput === 'sim' || userInput === 's' || userInput === '1') {
          handleCreateBot();
        } else if (userInput === 'não' || userInput === 'n' || userInput === '2') {
          addMessage('bot', '🔄 Vamos recomeçar!\n\nQual é o nome do seu bot?', 'prompt');
          setBotData({});
          setStep('name');
        }
        break;

      default:
        break;
    }
  };

  const showConfirmation = () => {
    const summary = `📋 Resumo do seu bot:\n\n✅ Nome: ${botData.name}\n📝 Descrição: ${botData.description}\n💬 Mensagem: "${botData.welcomeMessage}"\n🔑 Token: ${botData.whatsappToken ? '***' : 'Será adicionado depois'}\n\nTudo correto? (Digite "1" para sim ou "2" para não)`;
    addMessage('bot', summary, 'confirmation');
    setStep('confirm');
  };

  const handleCreateBot = async () => {
    setLoading(true);
    try {
      const newBot = await createBot({
        name: botData.name,
        description: botData.description,
        welcomeMessage: botData.welcomeMessage,
        whatsappToken: botData.whatsappToken || '',
      });

      setTimeout(() => {
        addMessage('bot', `🎉 Bot "${botData.name}" criado com sucesso!\n\n🚀 Você pode agora:\n1️⃣ Adicionar respostas personalizadas\n2️⃣ Conectar ao WhatsApp\n3️⃣ Testar o bot\n\nRedirecionando...`, 'success');
        setTimeout(() => {
          if (onComplete) onComplete(newBot);
        }, 2000);
      }, 300);
    } catch (error) {
      addMessage('bot', `❌ Erro ao criar bot: ${error.message}`, 'error');
      setStep('confirm');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="conversational-bot-builder">
      <div className="chat-container">
        {/* Header */}
        <div className="chat-header">
          <div className="header-content">
            <h2>🤖 WhatsBot Builder</h2>
            <span className="status">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message message-${msg.sender} message-type-${msg.type}`}>
              {msg.sender === 'bot' && (
                <div className="message-avatar">🤖</div>
              )}
              <div className="message-bubble">
                <div className="message-text">{msg.text}</div>
                {msg.timestamp && (
                  <div className="message-time">
                    {msg.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="chat-footer">
          <div className="input-wrapper">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escreva sua resposta aqui..."
              disabled={loading}
              className="chat-input"
              rows="1"
            />
            <button
              onClick={handleSendMessage}
              disabled={loading || !inputValue.trim()}
              className="btn-send"
            >
              {loading ? '⏳' : '📤'}
            </button>
          </div>
          <div className="chat-info">
            Pressione Enter para enviar • Shift+Enter para quebra de linha
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="builder-tips">
        <h4>💡 Dicas:</h4>
        <ul>
          <li>✅ Digite suas respostas naturalmente</li>
          <li>🔄 Você pode editar tudo depois</li>
          <li>🚀 Depois criar respostas com múltiplas escolhas</li>
          <li>📱 Teste o bot em tempo real</li>
        </ul>
      </div>
    </div>
  );
}

export default ConversationalBotBuilder;
