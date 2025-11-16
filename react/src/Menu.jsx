import React from 'react';

const Menu = ({ onNavigate, onLogout }) => {
  const menuItems = [
    { title: "Карта", image: "../assets/map_icon.jpg", navigateTo: 'map' },
    { title: "Свайп", image: "../assets/swipe_icon.jpg", navigateTo: 'swipe' },
    { title: "Дашборд", image: "../assets/dashboard_icon.jpg", navigateTo: 'dashboard' },
  ];

  const backgroundStyle = {
    backgroundImage: 'url(../assets/background.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    width: '100vw',
    height: '100vh'
  };

  const screenStyle = {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(206, 204, 204, 0.7)'
  };

  const headerStyle = {
    padding: '20px',
    display: 'flex',
    justifyContent: 'flex-end'
  };

  const buttonStyle = {
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold'
  };

  const containerStyle = {
    padding: '20px 0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 'calc(100% - 80px)'
  };

  const gridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    maxWidth: '800px',
    width: '100%',
    gap: '20px'
  };

  const cardStyle = {
    width: '45%',
    maxWidth: '200px',
    marginBottom: '20px',
    cursor: 'pointer'
  };

  const imageStyle = {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '10px'
  };

  const overlayStyle = {
    position: 'relative',
    bottom: '25px',
    background: 'rgba(0, 0, 0, 0.5)',
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    padding: '5px 0',
    borderBottomLeftRadius: '10px',
    borderBottomRightRadius: '10px'
  };

  return (
    <div style={backgroundStyle}>
      <div style={screenStyle}>
        <div style={headerStyle}>
          <button style={buttonStyle} onClick={onLogout}>Выйти</button>
        </div>
        
        <div style={containerStyle}>
          <div style={gridStyle}>
            {menuItems.map((item, index) => (
              <div key={index} style={cardStyle} onClick={() => onNavigate(item.navigateTo)}>
                <img src={item.image} alt={item.title} style={imageStyle} />
                <div style={overlayStyle}>
                  <span>{item.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;