import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useBotStore } from './store/botStore';
import io from 'socket.io-client';
import './App.css';

// Pages
import Dashboard from './pages/Dashboard';
import BotBuilder from './pages/BotBuilder';
import BotList from './pages/BotList';
import Settings from './pages/Settings';

function App() {
  const { setBots, addBot, updateBot } = useBotStore();

  useEffect(() => {
    // Connect to WebSocket
    const socket = io('http://localhost:5000');

    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('bot-activated', (data) => {
      console.log('Bot activated:', data);
      updateBot(data.botId, data.config);
    });

    socket.on('bot-deactivated', (data) => {
      console.log('Bot deactivated:', data);
    });

    socket.on('new-message', (data) => {
      console.log('New message:', data);
    });

    return () => socket.disconnect();
  }, [updateBot]);

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bots" element={<BotList />} />
          <Route path="/bot/new" element={<BotBuilder />} />
          <Route path="/bot/:botId/edit" element={<BotBuilder />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
