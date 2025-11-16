import React, { useState, useEffect } from 'react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  useEffect(() => {
    const savedUsername = localStorage.getItem('username');
    const savedPassword = localStorage.getItem('password');
    if (savedUsername && savedPassword) {
      setUsername(savedUsername);
      setPassword(savedPassword);
      setRemember(true);
    }
  }, []);

  const handleLogin = () => {
    if (username === 'all1' && password === 'allPass1') {
      if (remember) {
        localStorage.setItem('username', username);
        localStorage.setItem('password', password);
      } else {
        localStorage.removeItem('username');
        localStorage.removeItem('password');
      }
      onLogin();
    } else {
      alert('Ошибка: Неверное имя пользователя или пароль');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleLogin();
  };

  const backgroundStyle = {
    backgroundImage: 'url(../assets/background.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const containerStyle = {
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)'
  };

  const formStyle = {
    width: '85%',
    maxWidth: '400px',
    backgroundColor: 'rgba(177, 177, 177, 0.95)',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)'
  };

  const inputStyle = {
    width: '100%',
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '12px',
    marginBottom: '16px',
    fontSize: '16px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    boxSizing: 'border-box'
  };

  const buttonStyle = {
    width: '100%',
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    padding: '14px',
    borderRadius: '10px',
    fontWeight: 'bold',
    fontSize: '18px',
    cursor: 'pointer',
    marginTop: '16px'
  };

  return (
    <div style={backgroundStyle}>
      <div style={containerStyle}>
        <div style={formStyle}>
          <h2 style={{textAlign: 'center', marginBottom: '32px', color: '#333'}}>Вход в систему</h2>
          
          <input
            style={inputStyle}
            type="text"
            placeholder="Логин"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          
          <input
            style={inputStyle}
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          
          <div style={{display: 'flex', alignItems: 'center', marginBottom: '10px', cursor: 'pointer'}} 
               onClick={() => setRemember(!remember)}>
            <div style={{
              width: '22px',
              height: '22px',
              borderRadius: '4px',
              border: '1px solid #555',
              marginRight: '10px',
              backgroundColor: remember ? '#FF69B4' : '#fff'
            }} />
            <span style={{fontSize: '16px', color: '#333'}}>Запомнить меня</span>
          </div>
          
          <button style={buttonStyle} onClick={handleLogin}>
            Войти
          </button>
        </div>
      </div>
    </div>
  );
}