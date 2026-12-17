import React from 'react';
import Navigation from '../components/Navigation';
import '../styles/Settings.css';

function Settings() {
  return (
    <div className="settings-page">
      <Navigation />
      <div className="settings-container">
        <h1>Settings</h1>
        <div className="settings-content">
          <div className="settings-section">
            <h2>API Configuration</h2>
            <p>Configure your WhatsApp API credentials here.</p>
            <div className="settings-group">
              <label>WhatsApp API URL</label>
              <input
                type="text"
                placeholder="https://graph.instagram.com/v18.0"
                disabled
              />
            </div>
          </div>

          <div className="settings-section">
            <h2>Documentation</h2>
            <p>Learn how to set up and configure your WhatsApp bot:</p>
            <a href="https://developers.facebook.com/docs/whatsapp/cloud-api/get-started" target="_blank" rel="noreferrer">
              View WhatsApp API Documentation →
            </a>
          </div>

          <div className="settings-section">
            <h2>Quick Start Guide</h2>
            <ol>
              <li>Create a bot on the dashboard</li>
              <li>Get your WhatsApp API token from Meta Developer Console</li>
              <li>Add response handlers for different keywords</li>
              <li>Activate your bot</li>
              <li>Start receiving and responding to messages</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
