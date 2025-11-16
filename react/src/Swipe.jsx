import React, { useState, useRef } from 'react';

const cards = [
  { id: "01", image: "../assets/robot_01.jpg" },
  { id: "02", image: "../assets/robot_02.jpg" },
  { id: "03", image: "../assets/robot_03.jpg" },
  { id: "04", image: "../assets/robot_04.jpg" },
  { id: "05", image: "../assets/robot_05.jpg" },
];

const swipeMap = {
  "01": { left: "03", right: "02" },
  "02": { left: "04", right: "05" },
  "03": { left: "04", right: "05" },
  "04": { left: "01", right: "02" },
  "05": { left: "02", right: "01" },
};

const Swipe = ({ onBack, onLogout }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const startPos = useRef({ x: 0, y: 0 });

  // --- мышь ---
  const handleMouseDown = (e) => {
    setIsDragging(true);
    startPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - startPos.current.x,
      y: e.clientY - startPos.current.y,
    });
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    handleSwipeEnd();
  };

  // --- touch ---
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    startPos.current = { x: touch.clientX, y: touch.clientY };
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - startPos.current.x;
    const deltaY = touch.clientY - startPos.current.y;
    if (Math.abs(deltaX) > Math.abs(deltaY)) e.preventDefault(); // блокируем скролл
    setPosition({ x: deltaX, y: deltaY });
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    handleSwipeEnd();
  };

  // --- завершение свайпа ---
  const handleSwipeEnd = () => {
    const direction =
      position.x > 80 ? 'right' : position.x < -80 ? 'left' : null;

    if (direction) {
      const cardId = cards[currentIndex].id;
      const nextId = swipeMap[cardId][direction];
      const nextIndex = cards.findIndex((c) => c.id === nextId);

      setPosition({
        x: direction === 'right' ? window.innerWidth : -window.innerWidth,
        y: 0,
      });

      setTimeout(() => {
        setCurrentIndex(nextIndex >= 0 ? nextIndex : 0);
        setPosition({ x: 0, y: 0 });
        setIsDragging(false);
      }, 300);
    } else {
      setPosition({ x: 0, y: 0 });
      setIsDragging(false);
    }
  };

  // --- стили ---
  const backgroundStyle = {
    backgroundImage: 'url(../assets/background.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    width: '100vw',
    height: '100vh',
    position: 'relative',
    overflow: 'hidden',
  };

  const cardStyle = {
    position: 'absolute',
    width: '80%',
    maxWidth: '400px',
    height: '60%',
    maxHeight: '500px',
    borderRadius: '20px',
    backgroundColor: 'rgba(177, 177, 177, 0.95)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: isDragging ? 'grabbing' : 'grab',
    transform: `translateX(${position.x}px) translateY(${position.y}px) rotate(${position.x / 20}deg)`,
    transition: isDragging ? 'none' : 'transform 0.3s ease-out',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    userSelect: 'none',
  };

  const buttonStyle = {
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
  };

  const bottomBarStyle = {
    position: 'absolute',
    bottom: '60px',
    display: 'flex',
    justifyContent: 'space-around',
    width: '80%',
    maxWidth: '400px',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: '25px',
    padding: '12px 20px',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
  };

  return (
    <div
      style={backgroundStyle}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* верхняя панель */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          padding: '20px',
          zIndex: 1000,
        }}
      >
        <button style={buttonStyle} onClick={onBack}>← Назад</button>
      </div>

      {/* карточка */}
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        <div
          style={cardStyle}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={cards[currentIndex].image}
            alt={`Robot ${cards[currentIndex].id}`}
            style={{
              width: '75%',
              height: '75%',
              objectFit: 'contain',
              borderRadius: '10px',
              pointerEvents: 'none',
            }}
            onDragStart={(e) => e.preventDefault()}
          />
          <div style={{ marginTop: '15px', fontSize: '28px', fontWeight: 'bold', color: '#333' }}>
            {cards[currentIndex].id}
          </div>
        </div>

        {/* индикаторы */}
        <div style={bottomBarStyle}>
          {cards.map((card, idx) => (
            <span
              key={card.id}
              style={{
                fontSize: idx === currentIndex ? '22px' : '18px',
                color: idx === currentIndex ? '#FF69B4' : '#666',
                fontWeight: idx === currentIndex ? 'bold' : '600',
                transition: 'all 0.3s ease',
              }}
            >
              {card.id}
            </span>
          ))}
        </div>

        {/* подсказка */}
        <div
          style={{
            position: 'absolute',
            top: '80px',
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            padding: '10px 20px',
            borderRadius: '20px',
            fontSize: '16px',
            color: '#333',
            fontWeight: '600',
          }}
        >
          Свайпните влево или вправо
        </div>
      </div>
    </div>
  );
};

export default Swipe;
