import React, { useState } from 'react';
import TerminalMonitor from './components/Terminal/TerminalMonitor';
import BootSequence from './components/Boot/BootSequence';
import Dashboard from './components/Dashboard/Dashboard';
import './App.css';

function App() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <TerminalMonitor>
      {!bootComplete ? (
        <BootSequence onComplete={() => setBootComplete(true)} />
      ) : (
        <Dashboard />
      )}
    </TerminalMonitor>
  );
}

export default App;
