import React from 'react';
import About from './About.jsx';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Habit Tracker</h1>
      </header>
      <main>
        <About />
      </main>
      <footer className="App-footer">
        <p>&copy; 2025 Habit Tracker. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
