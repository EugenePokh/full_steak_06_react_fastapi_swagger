import React, { useState, useEffect } from 'react';
import Login from './Login.jsx';
import Menu from './Menu.jsx';
import Swipe from './Swipe.jsx';
import Map from './Map.jsx';
import Dashboard from './Dashboard.jsx';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('menu');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    setAuthenticated(!!token);
    setLoading(false);
  }, []);

  const handleLogin = () => {
    setAuthenticated(true);
    setCurrentScreen('menu');
    localStorage.setItem('auth_token', 'authenticated');
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setCurrentScreen('menu');
    localStorage.removeItem('auth_token');
  };

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
  };

  const navigateToMenu = () => {
    setCurrentScreen('menu');
  };

  if (loading) {
    return <div className="loading text-center mt-5">Загрузка...</div>;
  }

  if (!authenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // Рендерим соответствующий экран
  switch (currentScreen) {
    case 'swipe':
      return <Swipe onBack={navigateToMenu} onLogout={handleLogout} />;
    case 'dashboard':
      return <Dashboard onBack={navigateToMenu} onLogout={handleLogout} />;
    case 'map':
      return <Map onBack={navigateToMenu} onLogout={handleLogout} />;
    default:
      return <Menu onNavigate={navigateTo} onLogout={handleLogout} />;
  }
}

export default App;