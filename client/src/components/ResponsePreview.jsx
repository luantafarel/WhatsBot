import React from 'react';
import { RESPONSE_TYPES } from '../utils/responseTypes';
import '../styles/ResponsePreview.css';

export default function ResponsePreview({ response, onDelete, onEdit }) {
  if (!response) return null;

  const renderResponseContent = () => {
    switch (response.type) {
      case RESPONSE_TYPES.TEXT:
        return (
          <div className="preview-text">
            <p>{response.body}</p>
          </div>
        );

      case RESPONSE_TYPES.BUTTON:
        return (
          <div className="preview-button-response">
            <div className="preview-text">
              <p>{response.body}</p>
            </div>
            <div className="preview-buttons">
              {response.buttons?.map((btn, idx) => (
                <button key={idx} className="preview-btn" disabled>
                  {btn.title}
                </button>
              ))}
            </div>
          </div>
        );

      case RESPONSE_TYPES.QUICK_REPLY:
        return (
          <div className="preview-quick-reply">
            <div className="preview-text">
              <p>{response.body}</p>
            </div>
            <div className="preview-quick-replies">
              {response.quickReplies?.map((reply, idx) => (
                <button key={idx} className="preview-qr" disabled>
                  {reply.title}
                </button>
              ))}
            </div>
          </div>
        );

      case RESPONSE_TYPES.LIST:
        return (
          <div className="preview-list">
            <div className="preview-text">
              <p>{response.body}</p>
            </div>
            {response.sections?.map((section, sidx) => (
              <div key={sidx} className="list-section">
                <div className="section-title">{section.title}</div>
                {section.rows?.map((row, ridx) => (
                  <div key={ridx} className="list-row">
                    <div className="row-title">{row.title}</div>
                    {row.description && (
                      <div className="row-description">{row.description}</div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        );

      case RESPONSE_TYPES.MENU:
        return (
          <div className="preview-menu">
            <div className="preview-text">
              <p>{response.body}</p>
            </div>
            <div className="menu-options">
              {response.options?.map((opt, idx) => (
                <div key={idx} className="menu-option">
                  <span className="menu-icon">{opt.icon}</span>
                  <div className="menu-text">
                    <div className="menu-label">{opt.label}</div>
                    {opt.description && (
                      <div className="menu-desc">{opt.description}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case RESPONSE_TYPES.SEQUENCE:
        return (
          <div className="preview-sequence">
            <div className="preview-text">
              <p>📋 Sequence Response</p>
            </div>
            <div className="sequence-messages">
              {response.messages?.map((msg, idx) => (
                <div key={idx} className="seq-message">
                  <span className="seq-num">{idx + 1}</span>
                  <div className="seq-content">
                    {typeof msg.content === 'string' ? (
                      <p>{msg.content}</p>
                    ) : (
                      <p>Message {idx + 1}</p>
                    )}
                    {msg.delay > 0 && (
                      <small className="seq-delay">Delay: {msg.delay}ms</small>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return <div className="preview-text"><p>{response.body || response.type}</p></div>;
    }
  };

  const getTypeIcon = () => {
    const icons = {
      [RESPONSE_TYPES.TEXT]: '💬',
      [RESPONSE_TYPES.BUTTON]: '🔘',
      [RESPONSE_TYPES.QUICK_REPLY]: '⚡',
      [RESPONSE_TYPES.LIST]: '📋',
      [RESPONSE_TYPES.MENU]: '📱',
      [RESPONSE_TYPES.SEQUENCE]: '⏱️',
      [RESPONSE_TYPES.IMAGE]: '🖼️',
      [RESPONSE_TYPES.DOCUMENT]: '📄',
      [RESPONSE_TYPES.LOCATION]: '📍',
    };
    return icons[response.type] || '📨';
  };

  return (
    <div className="response-preview-card">
      <div className="preview-header">
        <div className="preview-title">
          <span className="type-icon">{getTypeIcon()}</span>
          <div className="title-text">
            <div className="type-label">
              {response.type.charAt(0).toUpperCase() + response.type.slice(1)}
            </div>
            <div className="trigger-phrase">
              {response.trigger?.split('|')[0] || 'No trigger'}
            </div>
          </div>
        </div>
        <div className="preview-actions">
          {onEdit && (
            <button
              className="action-btn edit-btn"
              onClick={() => onEdit(response)}
              title="Edit response"
            >
              ✏️
            </button>
          )}
          {onDelete && (
            <button
              className="action-btn delete-btn"
              onClick={() => onDelete(response.id)}
              title="Delete response"
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      <div className="preview-content">
        {renderResponseContent()}
      </div>

      {response.trigger && (
        <div className="preview-footer">
          <span className="trigger-label">Triggers:</span>
          <span className="trigger-values">
            {response.trigger.split('|').map((t, idx) => (
              <span key={idx} className="trigger-tag">
                {t.trim()}
              </span>
            ))}
          </span>
        </div>
      )}
    </div>
  );
}
