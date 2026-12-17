import React from 'react';
import { useNavigate } from 'react-router-dom';
import ConversationalBotBuilder from '../components/ConversationalBotBuilder';
import Navigation from '../components/Navigation';

function ConversationalBotBuilderPage() {
  const navigate = useNavigate();

  const handleComplete = (newBot) => {
    // Redirect to the new bot editor after creation
    setTimeout(() => {
      navigate(`/bot/${newBot.id}/edit`);
    }, 2500);
  };

  return (
    <div>
      <Navigation />
      <ConversationalBotBuilder onComplete={handleComplete} />
    </div>
  );
}

export default ConversationalBotBuilderPage;
