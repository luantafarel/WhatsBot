import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useBotStore } from '../store/botStore';
import Navigation from '../components/Navigation';
import { t } from '../utils/translations';
import { EXAMPLE_BOTS } from '../utils/advancedResponseTypes';
import '../styles/BotBuilderWithPreview.css';

function BotBuilderWithPreview() {
  const navigate = useNavigate();
  const { botId } = useParams();
  const { currentBot, fetchBot, createBot, updateBot, loading, error } = useBotStore();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    welcomeMessage: 'Olá! 👋 Como posso ajudá-lo?',
    whatsappToken: '',
  });

  const [previewMessages, setPreviewMessages] = useState([]);
  const previewEndRef = useRef(null);

  // Load template or existing bot
  useEffect(() => {
    if (botId) {
      fetchBot(botId);
    }
  }, [botId, fetchBot]);

  useEffect(() => {
    if (currentBot) {
      setFormData({
        name: currentBot.name,
        description: currentBot.description,
        welcomeMessage: currentBot.welcomeMessage,
        whatsappToken: currentBot.whatsappToken,
      });
    }
  }, [currentBot]);

  // Update preview in real-time
  useEffect(() => {
    // Add welcome message to preview
    if (formData.welcomeMessage.trim()) {
      const newMessages = [
        {
          id: 'welcome',
          text: formData.welcomeMessage,
          sender: 'bot',
          timestamp: new Date(),
        },
      ];
      setPreviewMessages(newMessages);
    }
  }, [formData.welcomeMessage]);

  // Auto scroll preview to bottom
  useEffect(() => {
    previewEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [previewMessages]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLoadTemplate = (templateKey) => {
    const template = EXAMPLE_BOTS[templateKey];
    if (template) {
      setFormData({
        name: template.name,
        description: template.description,
        welcomeMessage: template.welcomeMessage,
        whatsappToken: formData.whatsappToken,
      });
      alert(`✅ Template "${template.name}" carregado com sucesso!`);
    }
  };

  const handleSendPreviewMessage = (userMessage) => {
    if (!userMessage.trim()) return;

    // Add user message to preview
    setPreviewMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: userMessage,
        sender: 'user',
        timestamp: new Date(),
      },
    ]);

    // Simulate bot response (in real scenario, would call bot response logic)
    setTimeout(() => {
      setPreviewMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: 'Esta é uma resposta de exemplo do bot. Configure respostas personalizadas depois!',
          sender: 'bot',
          timestamp: new Date(),
        },
      ]);
    }, 500);
  };

  const handleSave = async () => {
    try {
      if (!formData.name.trim()) {
        alert(t('errors.botNameRequired'));
        return;
      }

      if (botId) {
        await updateBot(botId, formData);
        alert(t('success.botUpdated'));
      } else {
        const newBot = await createBot(formData);
        alert(t('success.botCreated'));
        navigate(`/bot/${newBot.id}/edit`);
      }
    } catch (error) {
      alert(t('errors.failedToCreate') + ': ' + error.message);
    }
  };

  return (
    <div className="bot-builder-preview">
      <Navigation />

      <div className="builder-with-preview-container">
        {/* Left Side - Form */}
        <div className="builder-form-section">
          <div className="form-header">
            <h1>{botId ? '✏️ Editar Bot' : '🤖 Criar Novo Bot'}</h1>
            <button className="btn btn-secondary" onClick={() => navigate('/bots')}>
              ← Voltar
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {/* Templates */}
          {!botId && (
            <div className="templates-section">
              <h3>📋 Carregar Template (Opcional)</h3>
              <div className="templates-grid-compact">
                {Object.entries(EXAMPLE_BOTS).map(([key, template]) => (
                  <button
                    key={key}
                    onClick={() => handleLoadTemplate(key)}
                    className="template-card-compact"
                    title={template.description}
                  >
                    <div className="template-emoji">🤖</div>
                    <div className="template-name">{template.name}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Form Fields */}
          <div className="form-section">
            <div className="form-group">
              <label>Nome do Bot *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="ex: Suporte ao Cliente"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Descrição</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Descreva o propósito do bot..."
                rows="2"
                className="form-textarea"
              />
            </div>

            <div className="form-group highlight">
              <label>💬 Mensagem de Boas-vindas *</label>
              <textarea
                name="welcomeMessage"
                value={formData.welcomeMessage}
                onChange={handleInputChange}
                placeholder="A primeira mensagem que o bot enviará..."
                rows="3"
                className="form-textarea"
              />
              <small>Esta mensagem aparecerá no preview ao lado</small>
            </div>

            <div className="form-group">
              <label>🔑 Token WhatsApp</label>
              <input
                type="password"
                name="whatsappToken"
                value={formData.whatsappToken}
                onChange={handleInputChange}
                placeholder="Seu token seguro aqui"
                className="form-input"
              />
              <small>
                Obtenha em{' '}
                <a href="https://developers.facebook.com" target="_blank" rel="noreferrer">
                  Meta Console
                </a>
              </small>
            </div>

            <div className="form-actions">
              <button className="btn btn-primary btn-large" onClick={handleSave} disabled={loading}>
                {loading ? '⏳ Salvando...' : botId ? '✅ Atualizar Bot' : '✅ Criar Bot'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Live Preview */}
        <div className="preview-section">
          <div className="preview-header">
            <div className="preview-title">
              <span className="live-indicator">● Live Preview</span>
              <h2>{formData.name || 'Seu Bot'}</h2>
            </div>
          </div>

          <div className="phone-mockup">
            <div className="phone-status-bar">
              <span className="status-time">9:41</span>
              <div className="status-icons">📶 📡 🔋</div>
            </div>

            <div className="phone-whatsapp-header">
              <div className="whatsapp-info">
                <div className="bot-avatar">🤖</div>
                <div className="bot-info">
                  <div className="bot-name">{formData.name || 'Seu Bot'}</div>
                  <div className="bot-status">Online</div>
                </div>
              </div>
            </div>

            <div className="phone-chat-area">
              {previewMessages.length === 0 ? (
                <div className="chat-empty-state">
                  <div className="empty-icon">💬</div>
                  <p>Sua mensagem de boas-vindas aparecerá aqui</p>
                  <small>Digite e veja a mensagem aparecer em tempo real</small>
                </div>
              ) : (
                <div className="chat-messages-container">
                  {previewMessages.map((msg) => (
                    <div key={msg.id} className={`preview-message preview-${msg.sender}`}>
                      <div className="message-bubble">{msg.text}</div>
                      <div className="message-time">
                        {msg.timestamp.toLocaleTimeString('pt-BR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                  ))}
                  <div ref={previewEndRef} />
                </div>
              )}
            </div>

            <div className="phone-input-area">
              <input
                type="text"
                placeholder="Escreva uma mensagem..."
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim()) {
                    handleSendPreviewMessage(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="phone-input"
              />
              <button
                className="phone-send-btn"
                onClick={(e) => {
                  const input = e.target.previousElementSibling;
                  if (input.value.trim()) {
                    handleSendPreviewMessage(input.value);
                    input.value = '';
                  }
                }}
              >
                📤
              </button>
            </div>
          </div>

          <div className="preview-tips">
            <strong>💡 Dicas:</strong>
            <ul>
              <li>Edite a mensagem à esquerda e veja aparecer aqui</li>
              <li>Digite mensagens para testar o bot</li>
              <li>Use emojis para deixar mais visual</li>
              <li>Adicione respostas personalizadas depois</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BotBuilderWithPreview;
