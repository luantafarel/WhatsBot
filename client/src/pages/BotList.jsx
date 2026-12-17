import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBotStore } from '../store/botStore';
import Navigation from '../components/Navigation';
import '../styles/BotList.css';

function BotList() {
  const navigate = useNavigate();
  const { bots, fetchBots, deleteBot, activateBot, deactivateBot, loading } =
    useBotStore();

  useEffect(() => {
    fetchBots();
  }, [fetchBots]);

  const handleDelete = async (botId) => {
    if (window.confirm('Are you sure you want to delete this bot?')) {
      await deleteBot(botId);
    }
  };

  const handleToggleActive = async (botId, isActive) => {
    if (isActive) {
      await deactivateBot(botId);
    } else {
      try {
        await activateBot(botId);
      } catch (error) {
        alert('Error activating bot: ' + error.message);
      }
    }
  };

  return (
    <div className="bot-list-page">
      <Navigation />
      <div className="bot-list-container">
        <div className="bot-list-header">
          <h1>All Bots</h1>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/bot/new')}
          >
            + Create New Bot
          </button>
        </div>

        {loading && <p>Loading...</p>}

        {!loading && bots.length === 0 && (
          <div className="empty-state">
            <p>No bots created yet</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/bot/new')}
            >
              Create your first bot
            </button>
          </div>
        )}

        {!loading && bots.length > 0 && (
          <div className="bots-table">
            <div className="table-header">
              <div>Name</div>
              <div>Description</div>
              <div>Status</div>
              <div>Responses</div>
              <div>Actions</div>
            </div>
            {bots.map((bot) => (
              <div key={bot.id} className="table-row">
                <div className="col-name">{bot.name}</div>
                <div className="col-description">{bot.description || '-'}</div>
                <div className="col-status">
                  <span className={`status ${bot.active ? 'active' : 'inactive'}`}>
                    {bot.active ? '🟢 Active' : '🔴 Inactive'}
                  </span>
                </div>
                <div className="col-responses">{bot.responses?.length || 0}</div>
                <div className="col-actions">
                  <button
                    className="btn btn-small btn-secondary"
                    onClick={() => navigate(`/bot/${bot.id}/edit`)}
                  >
                    Edit
                  </button>
                  <button
                    className={`btn btn-small ${bot.active ? 'btn-danger' : 'btn-success'}`}
                    onClick={() => handleToggleActive(bot.id, bot.active)}
                  >
                    {bot.active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    className="btn btn-small btn-danger"
                    onClick={() => handleDelete(bot.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BotList;
