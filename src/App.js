import React from 'react';
import CircuitEditor from './components/CircuitEditor';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Circuit Simulator MVP</h1>
        <div className="header-controls">
          <button className="header-btn">Save</button>
          <button className="header-btn">Load</button>
          <button className="header-btn">Share</button>
        </div>
      </header>
      <CircuitEditor />
    </div>
  );
}

export default App;
