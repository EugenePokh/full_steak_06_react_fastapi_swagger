import React, { useState, useEffect, useRef } from 'react';

const Map = ({ onBack, onLogout }) => {
  const [mapReady, setMapReady] = useState(false);
  const [error, setError] = useState(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    initWebMap();
  }, []);

  const initWebMap = () => {
    if (window.L && document.getElementById('map-container')) {
      createWebMap();
      return;
    }
    loadLeaflet();
  };

  const loadLeaflet = () => {
    if (window.L) {
      createWebMap();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.onload = () => setTimeout(createWebMap, 100);
    script.onerror = () => setError('Не удалось загрузить карту');
    document.head.appendChild(script);

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(link);
  };

  const createWebMap = () => {
    const mapContainer = document.getElementById('map-container');
    if (!mapContainer || !window.L) {
      setTimeout(createWebMap, 100);
      return;
    }

    try {
      if (mapInstanceRef.current) mapInstanceRef.current.remove();
      const map = window.L.map('map-container').setView([53.1959, 45.0183], 13);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);
      mapInstanceRef.current = map;
      setMapReady(true);
      setError(null);
    } catch (err) {
      setError('Ошибка инициализации карты');
    }
  };

  const handleFindMe = () => {
    if (!navigator.geolocation) {
      alert("Геолокация не поддерживается браузером");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        centerWebMap(latitude, longitude);
      },
      () => alert('Не удалось получить местоположение')
    );
  };

  const centerWebMap = (lat, lng) => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.setView([lat, lng], 15);
    
    if (window.currentMarker) mapInstanceRef.current.removeLayer(window.currentMarker);
    window.currentMarker = window.L.marker([lat, lng])
      .addTo(mapInstanceRef.current)
      .bindPopup(`<div style="text-align:center"><strong>Вы здесь!</strong><br>Широта: ${lat.toFixed(6)}<br>Долгота: ${lng.toFixed(6)}</div>`)
      .openPopup();
  };

  const containerStyle = {
    width: '100vw',
    height: '100vh',
    position: 'relative'
  };

  const headerStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'space-between',
    padding: '20px',
    zIndex: 1000
  };

  const buttonStyle = {
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    zIndex: 1001
  };

  const mapStyle = {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f0f0'
  };

  const findMeStyle = {
    position: 'absolute',
    bottom: '40px',
    right: '20px',
    backgroundColor: mapReady ? '#007AFF' : '#ccc',
    color: 'white',
    border: 'none',
    padding: '14px 25px',
    borderRadius: '25px',
    fontWeight: 'bold',
    cursor: mapReady ? 'pointer' : 'not-allowed',
    zIndex: 1000
  };

  return (
    <div style={containerStyle}>
      <div id="map-container" style={mapStyle} />
      
      {!mapReady && !error && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(255,255,255,0.9)',
          zIndex: 1000
        }}>
          <div>Загрузка карты...</div>
        </div>
      )}

      <button style={findMeStyle} onClick={handleFindMe} disabled={!mapReady}>
        Найти меня
      </button>

      {error && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          right: '20px',
          backgroundColor: 'rgba(255,255,255,0.95)',
          padding: '15px',
          borderRadius: '10px',
          border: '1px solid #FF3B30',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <div style={{color: '#FF3B30', marginBottom: '10px'}}>{error}</div>
          <button style={{...buttonStyle, backgroundColor: '#FF3B30'}} onClick={initWebMap}>
            Повторить
          </button>
        </div>
      )}
    </div>
  );
};

export default Map;