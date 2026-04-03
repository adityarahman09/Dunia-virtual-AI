import React, { useState } from 'react';
import SetupScreen from './components/SetupScreen';
import GameInterface from './components/GameInterface';
import ErrorBoundary from './components/ErrorBoundary';

const App = () => {
  const [gameConfig, setGameConfig] = useState<any>(null);

  const handleStartGame = (config: any) => {
    setGameConfig(config);
  };

  const handleBackToSetup = () => {
    setGameConfig(null);
  };

  if (!gameConfig) {
    return <SetupScreen onStart={handleStartGame} />;
  }

  return (
    <ErrorBoundary>
      <GameInterface 
        config={gameConfig} 
        onBack={handleBackToSetup} 
      />
    </ErrorBoundary>
  );
};

export default App;
