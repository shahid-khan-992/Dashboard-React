import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import './App.css';

const App = () => {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div className="app">
      <Sidebar show={showSidebar} toggle={() => setShowSidebar(!showSidebar)} />
      <div className="main">
        <Header toggleSidebar={() => setShowSidebar(!showSidebar)} />
        <Dashboard />
      </div>
    </div>
  );
};

export default App;
