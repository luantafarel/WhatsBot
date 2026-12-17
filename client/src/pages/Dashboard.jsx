import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBotStore } from '../store/botStore';
import Navigation from '../components/Navigation';
import '../styles/Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const { bots, fetchBots, loading } = useBotStore();

  useEffect(() => {
    fetchBots();
  }, [fetchBots]);

  return (
    <div className="dashboard">
      <Navigation />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>🤖 WhatsApp Bot Builder</h1>
          <p>Create and manage your custom WhatsApp bots with ease</p>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-grid">
            <div className="stat-card">
              <div className="stat-icon">🔧</div>
              <div className="stat-info">
                <h3>Total Bots</h3>
                <p className="stat-number">{bots.length}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-info">
                <h3>Active Bots</h3>
                <p className="stat-number">{bots.filter((b) => b.active).length}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">💬</div>
              <div className="stat-info">
                <h3>Total Responses</h3>
                <p className="stat-number">
                  {bots.reduce((sum, b) => sum + (b.responses?.length || 0), 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="dashboard-actions">
            <button
              className="btn btn-primary btn-large"
              onClick={() => navigate('/bot/new')}
            >
              + Create New Bot
            </button>
            <button
              className="btn btn-secondary btn-large"
              onClick={() => navigate('/bots')}
            >
              View All Bots
            </button>
          </div>

          {bots.length > 0 && (
            <div className="recent-bots">
              <h2>Recent Bots</h2>
              <div className="bots-preview">
                {bots.slice(0, 3).map((bot) => (
                  <div key={bot.id} className="bot-card-preview">
                    <h3>{bot.name}</h3>
                    <p>{bot.description || 'No description'}</p>
                    <div className="bot-status">
                      <span className={`status ${bot.active ? 'active' : 'inactive'}`}>
                        {bot.active ? '🟢 Active' : '🔴 Inactive'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
