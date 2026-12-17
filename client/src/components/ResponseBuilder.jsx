import React, { useState } from 'react';
import '../styles/ResponseBuilder.css';

function ResponseBuilder({
  botId,
  responses = [],
  onAddResponse,
  onUpdateResponse,
  onDeleteResponse,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    trigger: '',
    response: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.trigger || !formData.response) {
      alert('Please fill in all fields');
      return;
    }

    if (editingId) {
      onUpdateResponse(editingId, formData.trigger, formData.response);
      setEditingId(null);
    } else {
      onAddResponse(formData.trigger, formData.response);
    }

    setFormData({ trigger: '', response: '' });
    setShowForm(false);
  };

  const handleEdit = (response) => {
    setEditingId(response.id);
    setFormData({
      trigger: response.trigger,
      response: response.response,
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ trigger: '', response: '' });
  };

  return (
    <div className="response-builder">
      <div className="response-header">
        <h2>Response Handlers</h2>
        <button
          className="btn btn-primary btn-small"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Response'}
        </button>
      </div>

      {showForm && (
        <div className="response-form">
          <div className="form-group">
            <label>Trigger Keyword *</label>
            <input
              type="text"
              name="trigger"
              value={formData.trigger}
              onChange={handleInputChange}
              placeholder="e.g., hello, help, support"
            />
            <small>The keyword that triggers this response</small>
          </div>

          <div className="form-group">
            <label>Response Message *</label>
            <textarea
              name="response"
              value={formData.response}
              onChange={handleInputChange}
              placeholder="Your bot's response"
              rows="4"
            ></textarea>
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSubmit}>
              {editingId ? 'Update Response' : 'Add Response'}
            </button>
            <button className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="responses-list">
        {responses.length === 0 ? (
          <p className="empty-message">No responses added yet</p>
        ) : (
          responses.map((resp) => (
            <div key={resp.id} className="response-item">
              <div className="response-content">
                <div className="trigger">
                  <strong>Trigger:</strong> <code>{resp.trigger}</code>
                </div>
                <div className="response-text">
                  <strong>Response:</strong> {resp.response}
                </div>
              </div>
              <div className="response-actions">
                <button
                  className="btn btn-small btn-secondary"
                  onClick={() => handleEdit(resp)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-small btn-danger"
                  onClick={() => onDeleteResponse(resp.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ResponseBuilder;
