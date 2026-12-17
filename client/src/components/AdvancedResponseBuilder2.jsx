import React, { useState } from 'react';
import { RESPONSE_TYPES, ResponseUtils, createTextResponse, createMultipleChoiceResponse, createButtonResponse, createListResponse, createImageResponse, createDocumentResponse, createLocationResponse, createConditionalResponse, createSequenceResponse, createMenuResponse } from '../utils/advancedResponseTypes';
import { t } from '../utils/translations';
import '../styles/AdvancedResponseBuilder.css';

function AdvancedResponseBuilder({ onSave, initialResponse = null }) {
  const [trigger, setTrigger] = useState(initialResponse?.trigger || '');
  const [responseType, setResponseType] = useState(initialResponse?.response?.type || RESPONSE_TYPES.TEXT);
  
  // Estados específicos para cada tipo
  const [textBody, setTextBody] = useState(initialResponse?.response?.body || '');
  const [question, setQuestion] = useState(initialResponse?.response?.question || '');
  const [options, setOptions] = useState(initialResponse?.response?.options || [{ id: 'opt_0', text: '', nextResponse: '', emoji: '•' }]);
  const [buttons, setButtons] = useState(initialResponse?.response?.buttons || [{ id: 'btn_0', title: '', type: 'reply', payload: '' }]);
  const [listBody, setListBody] = useState(initialResponse?.response?.body || '');
  const [sections, setSections] = useState(initialResponse?.response?.sections || [{ title: 'Seção 1', rows: [{ id: 'row_0', title: '', description: '', emoji: '' }] }]);
  const [imageUrl, setImageUrl] = useState(initialResponse?.response?.url || '');
  const [imageCaption, setImageCaption] = useState(initialResponse?.response?.caption || '');
  const [docUrl, setDocUrl] = useState(initialResponse?.response?.url || '');
  const [docFilename, setDocFilename] = useState(initialResponse?.response?.filename || '');
  const [latitude, setLatitude] = useState(initialResponse?.response?.latitude || '');
  const [longitude, setLongitude] = useState(initialResponse?.response?.longitude || '');
  const [locationName, setLocationName] = useState(initialResponse?.response?.name || '');
  const [conditions, setConditions] = useState(initialResponse?.response?.conditions || [{ variable: '', operator: 'equals', value: '', response: '' }]);
  const [defaultConditionResponse, setDefaultConditionResponse] = useState(initialResponse?.response?.defaultResponse || '');
  const [sequences, setSequences] = useState(initialResponse?.response?.messages || [{ id: 'msg_0', content: '', delay: 0, type: 'text' }]);
  const [menuTitle, setMenuTitle] = useState(initialResponse?.response?.title || '');
  const [menuItems, setMenuItems] = useState(initialResponse?.response?.items || [{ id: 'item_0', name: '', description: '', emoji: '•', action: '' }]);

  const handleSave = () => {
    if (!trigger.trim()) {
      alert(t('errors.triggerRequired'));
      return;
    }

    let response;
    try {
      switch (responseType) {
        case RESPONSE_TYPES.TEXT:
          if (!textBody.trim()) {
            alert(t('errors.messageRequired'));
            return;
          }
          response = createTextResponse(textBody);
          break;

        case RESPONSE_TYPES.MULTIPLE_CHOICE:
          if (!question.trim() || options.filter(o => o.text.trim()).length === 0) {
            alert(t('responseBuilder.optionPlaceholder'));
            return;
          }
          response = createMultipleChoiceResponse(question, options.filter(o => o.text.trim()));
          break;

        case RESPONSE_TYPES.BUTTON:
          if (!listBody.trim() || buttons.filter(b => b.title.trim()).length === 0) {
            alert('Adicione pelo menos um botão');
            return;
          }
          response = createButtonResponse(listBody, buttons.filter(b => b.title.trim()));
          break;

        case RESPONSE_TYPES.LIST:
          if (!listBody.trim()) {
            alert(t('errors.messageRequired'));
            return;
          }
          response = createListResponse(listBody, sections);
          break;

        case RESPONSE_TYPES.IMAGE:
          if (!imageUrl.trim()) {
            alert('URL da imagem é obrigatória');
            return;
          }
          response = createImageResponse(imageUrl, imageCaption);
          break;

        case RESPONSE_TYPES.DOCUMENT:
          if (!docUrl.trim()) {
            alert('URL do documento é obrigatória');
            return;
          }
          response = createDocumentResponse(docUrl, docFilename, imageCaption);
          break;

        case RESPONSE_TYPES.LOCATION:
          if (!latitude || !longitude) {
            alert('Latitude e Longitude são obrigatórias');
            return;
          }
          response = createLocationResponse(latitude, longitude, locationName);
          break;

        case RESPONSE_TYPES.CONDITIONAL:
          if (conditions.filter(c => c.variable && c.value).length === 0) {
            alert('Adicione pelo menos uma condição');
            return;
          }
          response = createConditionalResponse(conditions.filter(c => c.variable && c.value));
          break;

        case RESPONSE_TYPES.SEQUENCE:
          if (sequences.filter(s => s.content.trim()).length === 0) {
            alert('Adicione pelo menos uma mensagem');
            return;
          }
          response = createSequenceResponse(sequences.filter(s => s.content.trim()));
          break;

        case RESPONSE_TYPES.MENU:
          if (!menuTitle.trim() || menuItems.filter(i => i.name.trim()).length === 0) {
            alert('Adicione título e itens ao menu');
            return;
          }
          response = createMenuResponse(menuTitle, menuItems.filter(i => i.name.trim()));
          break;

        default:
          alert('Tipo de resposta inválido');
          return;
      }

      onSave({
        trigger: trigger.split('|').map(t => t.trim()).filter(t => t),
        response,
      });
    } catch (error) {
      console.error('Erro ao salvar resposta:', error);
      alert('Erro ao salvar resposta');
    }
  };

  const addOption = () => {
    setOptions([...options, { id: `opt_${options.length}`, text: '', nextResponse: '', emoji: '•' }]);
  };

  const removeOption = (idx) => {
    setOptions(options.filter((_, i) => i !== idx));
  };

  const updateOption = (idx, field, value) => {
    const newOptions = [...options];
    newOptions[idx][field] = value;
    setOptions(newOptions);
  };

  const addButton = () => {
    setButtons([...buttons, { id: `btn_${buttons.length}`, title: '', type: 'reply', payload: '' }]);
  };

  const removeButton = (idx) => {
    setButtons(buttons.filter((_, i) => i !== idx));
  };

  const updateButton = (idx, field, value) => {
    const newButtons = [...buttons];
    newButtons[idx][field] = value;
    setButtons(newButtons);
  };

  const addCondition = () => {
    setConditions([...conditions, { variable: '', operator: 'equals', value: '', response: '' }]);
  };

  const removeCondition = (idx) => {
    setConditions(conditions.filter((_, i) => i !== idx));
  };

  const updateCondition = (idx, field, value) => {
    const newConditions = [...conditions];
    newConditions[idx][field] = value;
    setConditions(newConditions);
  };

  const addSequence = () => {
    setSequences([...sequences, { id: `msg_${sequences.length}`, content: '', delay: 0, type: 'text' }]);
  };

  const removeSequence = (idx) => {
    setSequences(sequences.filter((_, i) => i !== idx));
  };

  const updateSequence = (idx, field, value) => {
    const newSequences = [...sequences];
    newSequences[idx][field] = value;
    setSequences(newSequences);
  };

  const addMenuItem = () => {
    setMenuItems([...menuItems, { id: `item_${menuItems.length}`, name: '', description: '', emoji: '•', action: '' }]);
  };

  const removeMenuItem = (idx) => {
    setMenuItems(menuItems.filter((_, i) => i !== idx));
  };

  const updateMenuItem = (idx, field, value) => {
    const newItems = [...menuItems];
    newItems[idx][field] = value;
    setMenuItems(newItems);
  };

  return (
    <div className="response-builder">
      <h2>{t('responseBuilder.title')}</h2>

      {/* Palavra-chave de Trigger */}
      <div className="form-group">
        <label>{t('responseBuilder.trigger')} *</label>
        <input
          type="text"
          value={trigger}
          onChange={(e) => setTrigger(e.target.value)}
          placeholder={t('responseBuilder.triggerPlaceholder')}
          className="form-input"
        />
        <small>{t('responseBuilder.triggerHint')}</small>
      </div>

      {/* Tipo de Resposta */}
      <div className="form-group">
        <label>{t('responseBuilder.responseType')} *</label>
        <select
          value={responseType}
          onChange={(e) => setResponseType(e.target.value)}
          className="form-select"
        >
          <option value="">{t('responseBuilder.selectType')}</option>
          <option value={RESPONSE_TYPES.TEXT}>💬 Texto Simples</option>
          <option value={RESPONSE_TYPES.MULTIPLE_CHOICE}>📋 Múltipla Escolha</option>
          <option value={RESPONSE_TYPES.BUTTON}>🔘 Botões</option>
          <option value={RESPONSE_TYPES.LIST}>📱 Lista</option>
          <option value={RESPONSE_TYPES.IMAGE}>🖼️ Imagem</option>
          <option value={RESPONSE_TYPES.DOCUMENT}>📄 Documento</option>
          <option value={RESPONSE_TYPES.LOCATION}>📍 Localização</option>
          <option value={RESPONSE_TYPES.CONDITIONAL}>🔀 Condicional</option>
          <option value={RESPONSE_TYPES.SEQUENCE}>⏱️ Sequência</option>
          <option value={RESPONSE_TYPES.MENU}>📐 Menu</option>
        </select>
      </div>

      {/* Resposta de Texto */}
      {responseType === RESPONSE_TYPES.TEXT && (
        <div className="form-group">
          <label>{t('responseBuilder.message')} *</label>
          <textarea
            value={textBody}
            onChange={(e) => setTextBody(e.target.value)}
            placeholder={t('responseBuilder.messagePlaceholder')}
            className="form-textarea"
            rows={4}
          />
        </div>
      )}

      {/* Resposta de Múltipla Escolha */}
      {responseType === RESPONSE_TYPES.MULTIPLE_CHOICE && (
        <div className="response-section">
          <div className="form-group">
            <label>Pergunta *</label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Digite a pergunta..."
              className="form-textarea"
              rows={2}
            />
          </div>

          <div className="options-list">
            <h4>Opções:</h4>
            {options.map((option, idx) => (
              <div key={idx} className="option-item">
                <input
                  type="text"
                  value={option.text}
                  onChange={(e) => updateOption(idx, 'text', e.target.value)}
                  placeholder="Texto da opção"
                  className="form-input"
                />
                <input
                  type="text"
                  value={option.nextResponse}
                  onChange={(e) => updateOption(idx, 'nextResponse', e.target.value)}
                  placeholder="Resposta quando clicado"
                  className="form-input"
                />
                <select
                  value={option.emoji}
                  onChange={(e) => updateOption(idx, 'emoji', e.target.value)}
                  className="form-select"
                >
                  <option value="•">•</option>
                  <option value="✅">✅</option>
                  <option value="❓">❓</option>
                  <option value="📦">📦</option>
                  <option value="💳">💳</option>
                  <option value="📞">📞</option>
                  <option value="✂️">✂️</option>
                  <option value="💅">💅</option>
                  <option value="🧖">🧖</option>
                  <option value="🦷">🦷</option>
                </select>
                <button
                  onClick={() => removeOption(idx)}
                  className="btn-remove"
                >
                  Remover
                </button>
              </div>
            ))}
            <button onClick={addOption} className="btn-add">
              + Adicionar Opção
            </button>
          </div>
        </div>
      )}

      {/* Resposta de Botões */}
      {responseType === RESPONSE_TYPES.BUTTON && (
        <div className="response-section">
          <div className="form-group">
            <label>{t('responseBuilder.message')} *</label>
            <textarea
              value={listBody}
              onChange={(e) => setListBody(e.target.value)}
              placeholder="Texto antes dos botões"
              className="form-textarea"
              rows={2}
            />
          </div>

          <div className="buttons-list">
            <h4>Botões (máximo 3):</h4>
            {buttons.map((button, idx) => (
              <div key={idx} className="button-item">
                <input
                  type="text"
                  value={button.title}
                  onChange={(e) => updateButton(idx, 'title', e.target.value)}
                  placeholder="Texto do botão"
                  className="form-input"
                />
                <select
                  value={button.type}
                  onChange={(e) => updateButton(idx, 'type', e.target.value)}
                  className="form-select"
                >
                  <option value="reply">Resposta</option>
                  <option value="url">URL</option>
                  <option value="phone_number">Telefone</option>
                </select>
                <input
                  type="text"
                  value={button.payload}
                  onChange={(e) => updateButton(idx, 'payload', e.target.value)}
                  placeholder="Valor/URL do botão"
                  className="form-input"
                />
                <button
                  onClick={() => removeButton(idx)}
                  className="btn-remove"
                >
                  Remover
                </button>
              </div>
            ))}
            {buttons.length < 3 && (
              <button onClick={addButton} className="btn-add">
                + Adicionar Botão
              </button>
            )}
          </div>
        </div>
      )}

      {/* Resposta com Imagem */}
      {responseType === RESPONSE_TYPES.IMAGE && (
        <div className="response-section">
          <div className="form-group">
            <label>URL da Imagem *</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://exemplo.com/imagem.jpg"
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Legenda</label>
            <textarea
              value={imageCaption}
              onChange={(e) => setImageCaption(e.target.value)}
              placeholder="Legenda da imagem (opcional)"
              className="form-textarea"
              rows={2}
            />
          </div>
        </div>
      )}

      {/* Resposta com Documento */}
      {responseType === RESPONSE_TYPES.DOCUMENT && (
        <div className="response-section">
          <div className="form-group">
            <label>URL do Documento *</label>
            <input
              type="url"
              value={docUrl}
              onChange={(e) => setDocUrl(e.target.value)}
              placeholder="https://exemplo.com/documento.pdf"
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Nome do Arquivo</label>
            <input
              type="text"
              value={docFilename}
              onChange={(e) => setDocFilename(e.target.value)}
              placeholder="documento.pdf"
              className="form-input"
            />
          </div>
        </div>
      )}

      {/* Resposta Condicional */}
      {responseType === RESPONSE_TYPES.CONDITIONAL && (
        <div className="response-section">
          <div className="conditions-list">
            <h4>Condições:</h4>
            {conditions.map((condition, idx) => (
              <div key={idx} className="condition-item">
                <input
                  type="text"
                  value={condition.variable}
                  onChange={(e) => updateCondition(idx, 'variable', e.target.value)}
                  placeholder="Variável"
                  className="form-input"
                />
                <select
                  value={condition.operator}
                  onChange={(e) => updateCondition(idx, 'operator', e.target.value)}
                  className="form-select"
                >
                  <option value="equals">Igual</option>
                  <option value="contains">Contém</option>
                  <option value="startsWith">Começa com</option>
                  <option value="endsWith">Termina com</option>
                </select>
                <input
                  type="text"
                  value={condition.value}
                  onChange={(e) => updateCondition(idx, 'value', e.target.value)}
                  placeholder="Valor"
                  className="form-input"
                />
                <textarea
                  value={condition.response}
                  onChange={(e) => updateCondition(idx, 'response', e.target.value)}
                  placeholder="Resposta"
                  className="form-textarea"
                  rows={2}
                />
                <button
                  onClick={() => removeCondition(idx)}
                  className="btn-remove"
                >
                  Remover
                </button>
              </div>
            ))}
            <button onClick={addCondition} className="btn-add">
              + Adicionar Condição
            </button>
          </div>

          <div className="form-group">
            <label>Resposta Padrão</label>
            <textarea
              value={defaultConditionResponse}
              onChange={(e) => setDefaultConditionResponse(e.target.value)}
              placeholder="Resposta se nenhuma condição for atendida"
              className="form-textarea"
              rows={2}
            />
          </div>
        </div>
      )}

      {/* Resposta em Sequência */}
      {responseType === RESPONSE_TYPES.SEQUENCE && (
        <div className="response-section">
          <div className="sequences-list">
            <h4>Mensagens na Sequência:</h4>
            {sequences.map((seq, idx) => (
              <div key={idx} className="sequence-item">
                <textarea
                  value={seq.content}
                  onChange={(e) => updateSequence(idx, 'content', e.target.value)}
                  placeholder="Conteúdo da mensagem"
                  className="form-textarea"
                  rows={2}
                />
                <input
                  type="number"
                  value={seq.delay}
                  onChange={(e) => updateSequence(idx, 'delay', parseInt(e.target.value))}
                  placeholder="Intervalo (segundos)"
                  className="form-input"
                  min="0"
                />
                <button
                  onClick={() => removeSequence(idx)}
                  className="btn-remove"
                >
                  Remover
                </button>
              </div>
            ))}
            <button onClick={addSequence} className="btn-add">
              + Adicionar Mensagem
            </button>
          </div>
        </div>
      )}

      {/* Resposta de Menu */}
      {responseType === RESPONSE_TYPES.MENU && (
        <div className="response-section">
          <div className="form-group">
            <label>Título do Menu *</label>
            <input
              type="text"
              value={menuTitle}
              onChange={(e) => setMenuTitle(e.target.value)}
              placeholder="Nome do menu"
              className="form-input"
            />
          </div>

          <div className="menu-items-list">
            <h4>Itens do Menu:</h4>
            {menuItems.map((item, idx) => (
              <div key={idx} className="menu-item">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => updateMenuItem(idx, 'name', e.target.value)}
                  placeholder="Nome do item"
                  className="form-input"
                />
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateMenuItem(idx, 'description', e.target.value)}
                  placeholder="Descrição (opcional)"
                  className="form-input"
                />
                <select
                  value={item.emoji}
                  onChange={(e) => updateMenuItem(idx, 'emoji', e.target.value)}
                  className="form-select"
                >
                  <option value="•">•</option>
                  <option value="📦">📦</option>
                  <option value="⚙️">⚙️</option>
                  <option value="📞">📞</option>
                  <option value="📊">📊</option>
                </select>
                <button
                  onClick={() => removeMenuItem(idx)}
                  className="btn-remove"
                >
                  Remover
                </button>
              </div>
            ))}
            <button onClick={addMenuItem} className="btn-add">
              + Adicionar Item
            </button>
          </div>
        </div>
      )}

      {/* Botões de Ação */}
      <div className="form-actions">
        <button onClick={handleSave} className="btn-primary">
          💾 {t('responseBuilder.save')}
        </button>
        <button onClick={() => window.history.back()} className="btn-secondary">
          ✕ {t('common.cancel')}
        </button>
      </div>
    </div>
  );
}

export default AdvancedResponseBuilder;
