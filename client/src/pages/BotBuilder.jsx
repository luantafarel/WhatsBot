import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useBotStore } from '../store/botStore';
import Navigation from '../components/Navigation';
import AdvancedResponseBuilder2 from '../components/AdvancedResponseBuilder2';
import { t } from '../utils/translations';
import { EXAMPLE_BOTS } from '../utils/advancedResponseTypes';
import '../styles/BotBuilder.css';

function BotBuilder() {
  const navigate = useNavigate();
  const { botId } = useParams();
  const {
    currentBot,
    fetchBot,
    createBot,
    updateBot,
    addResponseHandler,
    updateResponseHandler,
    deleteResponseHandler,
    loading,
    error,
  } = useBotStore();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    welcomeMessage: 'Olá! 👋 Como posso ajudá-lo?',
    whatsappToken: '',
  });

  const [responses, setResponses] = useState([]);
  const [showAdvancedBuilder, setShowAdvancedBuilder] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('');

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
      setResponses(currentBot.responses || []);
    }
  }, [currentBot]);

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
      setResponses(template.responses);
      setSelectedTemplate(templateKey);
      alert(`✅ Template "${template.name}" carregado com sucesso!`);
    }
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

  const handleAddResponse = async (responseData) => {
    if (!botId) {
      alert('Por favor, salve o bot primeiro');
      return;
    }
    try {
      await addResponseHandler(botId, responseData.trigger, responseData.response);
      alert(t('success.responseSaved'));
      setShowAdvancedBuilder(false);
    } catch (error) {
      alert('Erro ao adicionar resposta: ' + error.message);
    }
  };

  const handleDeleteResponse = async (responseId) => {
    if (!botId) return;
    if (window.confirm(t('common.confirmDelete'))) {
      try {
        await deleteResponseHandler(botId, responseId);
        alert(t('success.botUpdated'));
      } catch (error) {
        alert(t('errors.failedToDelete') + ': ' + error.message);
      }
    }
  };

  return (
    <div className="bot-builder">
      <Navigation />
      <div className="builder-container">
        <div className="builder-header">
          <h1>{botId ? t('botBuilder.editTitle') : t('botBuilder.title')}</h1>
          <button className="btn btn-secondary" onClick={() => navigate('/bots')}>
            {t('common.back')}
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="builder-content">
          <div className="builder-form">
            <h2>{t('botBuilder.configuration')}</h2>

            {/* Templates */}
            {!botId && (
              <div className="templates-section">
                <label>{t('common.optional')} - Carregar Template:</label>
                <div className="templates-grid">
                  {Object.entries(EXAMPLE_BOTS).map(([key, template]) => (
                    <button
                      key={key}
                      onClick={() => handleLoadTemplate(key)}
                      className={`template-card ${selectedTemplate === key ? 'active' : ''}`}
                    >
                      <div className="template-name">{template.name}</div>
                      <div className="template-desc">{template.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="form-group">
              <label>{t('botBuilder.botName')} *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t('botBuilder.botNamePlaceholder')}
                required
              />
            </div>

            <div className="form-group">
              <label>{t('botBuilder.description')}</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder={t('botBuilder.descriptionPlaceholder')}
                rows="3"
              ></textarea>
            </div>

            <div className="form-group">
              <label>{t('botBuilder.welcomeMessage')}</label>
              <textarea
                name="welcomeMessage"
                value={formData.welcomeMessage}
                onChange={handleInputChange}
                placeholder={t('botBuilder.welcomePlaceholder')}
                rows="3"
              ></textarea>
            </div>

            <div className="form-group">
              <label>{t('botBuilder.whatsappToken')}</label>
              <input
                type="password"
                name="whatsappToken"
                value={formData.whatsappToken}
                onChange={handleInputChange}
                placeholder={t('botBuilder.tokenPlaceholder')}
              />
              <small>
                {t('botBuilder.getToken')}{' '}
                <a href="https://developers.facebook.com" target="_blank" rel="noreferrer">
                  {t('botBuilder.metaConsole')}
                </a>
              </small>
            </div>

            <div className="form-actions">
              <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
                {loading ? t('common.loading') : botId ? t('botBuilder.updateBot') : t('botBuilder.createBot')}
              </button>
            </div>
          </div>

          {botId && (
            <div className="builder-responses">
              <div className="responses-header">
                <h2>{t('botBuilder.responses')}</h2>
                <button className="btn btn-primary" onClick={() => setShowAdvancedBuilder(!showAdvancedBuilder)}>
                  {showAdvancedBuilder ? '✕ Cancelar' : '+ ' + t('botBuilder.addResponse')}
                </button>
              </div>

              {showAdvancedBuilder && (
                <div className="advanced-builder-section">
                  <AdvancedResponseBuilder2 onSave={handleAddResponse} />
                </div>
              )}

              {responses && responses.length > 0 ? (
                <div className="responses-list">
                  {responses.map((response, idx) => (
                    <div key={idx} className="response-item">
                      <div className="response-trigger">
                        <strong>🔑 {
                          typeof response.trigger === 'string' 
                            ? response.trigger 
                            : Array.isArray(response.trigger)
                            ? response.trigger.join(' | ')
                            : 'Sem palavra-chave'
                        }</strong>
                      </div>
                      <div className="response-preview">
                        <span>{response.response?.type || 'unknown'}</span>
                      </div>
                      <button
                        onClick={() => handleDeleteResponse(response.id)}
                        className="btn-delete"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-responses">{t('botBuilder.noResponses')}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BotBuilder;
