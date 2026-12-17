import React, { useState } from 'react';
import {
  RESPONSE_TYPES,
  createTextResponse,
  createButtonResponse,
  createListResponse,
  createQuickReplyResponse,
  createMenuResponse,
  ResponseUtils,
} from '../utils/responseTypes';
import '../styles/AdvancedResponseBuilder.css';

export default function AdvancedResponseBuilder({ onAddResponse, onCancel }) {
  const [responseType, setResponseType] = useState(RESPONSE_TYPES.TEXT);
  const [formData, setFormData] = useState({
    trigger: '',
    textBody: '',
    buttons: [{ title: '', type: 'reply', payload: '' }],
    quickReplies: [''],
    listSections: [{ title: 'Options', rows: [{ title: '', description: '' }] }],
    menuOptions: [{ label: '', description: '', icon: '•' }],
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddButton = () => {
    setFormData((prev) => ({
      ...prev,
      buttons: [...prev.buttons, { title: '', type: 'reply', payload: '' }],
    }));
  };

  const handleUpdateButton = (idx, field, value) => {
    setFormData((prev) => ({
      ...prev,
      buttons: prev.buttons.map((btn, i) =>
        i === idx ? { ...btn, [field]: value } : btn
      ),
    }));
  };

  const handleRemoveButton = (idx) => {
    setFormData((prev) => ({
      ...prev,
      buttons: prev.buttons.filter((_, i) => i !== idx),
    }));
  };

  const handleAddQuickReply = () => {
    setFormData((prev) => ({
      ...prev,
      quickReplies: [...prev.quickReplies, ''],
    }));
  };

  const handleUpdateQuickReply = (idx, value) => {
    setFormData((prev) => ({
      ...prev,
      quickReplies: prev.quickReplies.map((reply, i) => (i === idx ? value : reply)),
    }));
  };

  const handleRemoveQuickReply = (idx) => {
    setFormData((prev) => ({
      ...prev,
      quickReplies: prev.quickReplies.filter((_, i) => i !== idx),
    }));
  };

  const handleAddMenuOption = () => {
    setFormData((prev) => ({
      ...prev,
      menuOptions: [
        ...prev.menuOptions,
        { label: '', description: '', icon: '•' },
      ],
    }));
  };

  const handleUpdateMenuOption = (idx, field, value) => {
    setFormData((prev) => ({
      ...prev,
      menuOptions: prev.menuOptions.map((opt, i) =>
        i === idx ? { ...opt, [field]: value } : opt
      ),
    }));
  };

  const handleRemoveMenuOption = (idx) => {
    setFormData((prev) => ({
      ...prev,
      menuOptions: prev.menuOptions.filter((_, i) => i !== idx),
    }));
  };

  const buildResponse = () => {
    if (!formData.trigger.trim()) {
      alert('Please enter a trigger phrase');
      return null;
    }

    let response;
    switch (responseType) {
      case RESPONSE_TYPES.TEXT:
        response = createTextResponse(formData.textBody);
        break;
      case RESPONSE_TYPES.BUTTON:
        response = createButtonResponse(formData.textBody, formData.buttons);
        break;
      case RESPONSE_TYPES.QUICK_REPLY:
        response = createQuickReplyResponse(
          formData.textBody,
          formData.quickReplies.filter((r) => r.trim())
        );
        break;
      case RESPONSE_TYPES.MENU:
        response = createMenuResponse(formData.textBody, formData.menuOptions);
        break;
      default:
        response = createTextResponse(formData.textBody);
    }

    return {
      id: `resp_${Date.now()}`,
      trigger: formData.trigger,
      ...response,
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const response = buildResponse();
    if (response) {
      onAddResponse(response);
      setFormData({
        trigger: '',
        textBody: '',
        buttons: [{ title: '', type: 'reply', payload: '' }],
        quickReplies: [''],
        listSections: [{ title: 'Options', rows: [{ title: '', description: '' }] }],
        menuOptions: [{ label: '', description: '', icon: '•' }],
      });
      setResponseType(RESPONSE_TYPES.TEXT);
    }
  };

  return (
    <div className="advanced-response-builder">
      <h3>Add Advanced Response</h3>
      <form onSubmit={handleSubmit}>
        {/* Trigger */}
        <div className="form-group">
          <label>Trigger Phrase(s) *</label>
          <input
            type="text"
            name="trigger"
            value={formData.trigger}
            onChange={handleInputChange}
            placeholder="e.g., 'help|support|hello' (use | to separate multiple triggers)"
          />
          <small>Use pipe (|) to separate multiple trigger phrases</small>
        </div>

        {/* Response Type */}
        <div className="form-group">
          <label>Response Type</label>
          <div className="response-type-selector">
            {Object.entries(RESPONSE_TYPES).map(([key, value]) => (
              <label key={value} className="radio-label">
                <input
                  type="radio"
                  value={value}
                  checked={responseType === value}
                  onChange={(e) => setResponseType(e.target.value)}
                />
                {key.charAt(0).toUpperCase() + key.slice(1).toLowerCase()}
              </label>
            ))}
          </div>
        </div>

        {/* Response Body */}
        <div className="form-group">
          <label>Message Body</label>
          <textarea
            name="textBody"
            value={formData.textBody}
            onChange={handleInputChange}
            placeholder="Enter the main message text"
            rows="3"
          />
        </div>

        {/* Buttons */}
        {responseType === RESPONSE_TYPES.BUTTON && (
          <div className="form-group">
            <label>Buttons (Max 3)</label>
            {formData.buttons.map((btn, idx) => (
              <div key={idx} className="button-item">
                <input
                  type="text"
                  placeholder="Button title"
                  value={btn.title}
                  onChange={(e) => handleUpdateButton(idx, 'title', e.target.value)}
                />
                <select
                  value={btn.type}
                  onChange={(e) => handleUpdateButton(idx, 'type', e.target.value)}
                >
                  <option value="reply">Reply</option>
                  <option value="url">URL</option>
                  <option value="phone_number">Phone</option>
                </select>
                <input
                  type="text"
                  placeholder="Payload/URL"
                  value={btn.payload}
                  onChange={(e) => handleUpdateButton(idx, 'payload', e.target.value)}
                />
                {formData.buttons.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveButton(idx)}
                    className="btn-remove"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            {formData.buttons.length < 3 && (
              <button
                type="button"
                onClick={handleAddButton}
                className="btn-add-secondary"
              >
                + Add Button
              </button>
            )}
          </div>
        )}

        {/* Quick Replies */}
        {responseType === RESPONSE_TYPES.QUICK_REPLY && (
          <div className="form-group">
            <label>Quick Reply Options</label>
            {formData.quickReplies.map((reply, idx) => (
              <div key={idx} className="quick-reply-item">
                <input
                  type="text"
                  placeholder="Quick reply option"
                  value={reply}
                  onChange={(e) => handleUpdateQuickReply(idx, e.target.value)}
                />
                {formData.quickReplies.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveQuickReply(idx)}
                    className="btn-remove"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddQuickReply}
              className="btn-add-secondary"
            >
              + Add Quick Reply
            </button>
          </div>
        )}

        {/* Menu Options */}
        {responseType === RESPONSE_TYPES.MENU && (
          <div className="form-group">
            <label>Menu Options</label>
            {formData.menuOptions.map((opt, idx) => (
              <div key={idx} className="menu-option-item">
                <input
                  type="text"
                  placeholder="Option label"
                  value={opt.label}
                  onChange={(e) => handleUpdateMenuOption(idx, 'label', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={opt.description}
                  onChange={(e) =>
                    handleUpdateMenuOption(idx, 'description', e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Icon"
                  value={opt.icon}
                  maxLength="2"
                  onChange={(e) => handleUpdateMenuOption(idx, 'icon', e.target.value)}
                />
                {formData.menuOptions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveMenuOption(idx)}
                    className="btn-remove"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddMenuOption}
              className="btn-add-secondary"
            >
              + Add Option
            </button>
          </div>
        )}

        {/* Actions */}
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Add Response
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
