import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const API_BASE_URL = 'http://localhost:8000/api';

const Dashboard = ({ onBack, onLogout }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({ upload: false, analysis: false });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/dashboard/data`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      alert('Ошибка: Не удалось загрузить данные с сервера');
    } finally {
      setLoading(false);
    }
  };

  const runScript = async (endpoint, actionName) => {
    try {
      setActionLoading(prev => ({ ...prev, [actionName]: true }));
      
      const response = await fetch(`${API_BASE_URL}/dashboard/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      alert('Успех: ' + result.message);
      
      setTimeout(() => {
        fetchDashboardData();
      }, 2000);
      
    } catch (error) {
      console.error(`Error running script ${actionName}:`, error);
      alert(`Ошибка: Не удалось выполнить ${actionName}`);
    } finally {
      setActionLoading(prev => ({ ...prev, [actionName]: false }));
    }
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
        }
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(255,255,255,0.1)'
        },
        ticks: {
          color: '#333'
        }
      },
      x: {
        grid: {
          color: 'rgba(255,255,255,0.1)'
        },
        ticks: {
          color: '#333'
        }
      }
    },
  };

  const getComparisonChartData = () => {
    if (!data?.comparison_data) return null;

    return {
      labels: data.comparison_data.map(item => item.year.toString()),
      datasets: [
        {
          label: 'Linear Regression',
          data: data.comparison_data.map(item => item.linear),
          borderColor: '#FF69B4',
          backgroundColor: 'rgba(255, 105, 180, 0.1)',
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Gradient Boosting',
          data: data.comparison_data.map(item => item.gradient_boosting),
          borderColor: '#E91E63',
          backgroundColor: 'rgba(233, 30, 99, 0.1)',
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Neural Network',
          data: data.comparison_data.map(item => item.neural_network),
          borderColor: '#F8BBD0',
          backgroundColor: 'rgba(248, 187, 208, 0.1)',
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Random Forest',
          data: data.comparison_data.map(item => item.random_forest),
          borderColor: '#AD1457',
          backgroundColor: 'rgba(173, 20, 87, 0.1)',
          tension: 0.4,
          fill: true,
        },
      ],
    };
  };

  const getForecastChartData = () => {
    if (!data?.historical_data || !data?.comparison_data) return null;

    const historicalYears = data.historical_data.slice(-5).map(item => item.year);
    const historicalValues = data.historical_data.slice(-5).map(item => item.crude_oil);
    const forecastYears = data.comparison_data.map(item => item.year);
    const forecastValues = data.comparison_data.map(item => item.linear);

    return {
      labels: [...historicalYears, ...forecastYears],
      datasets: [
        {
          label: 'Historical Data',
          data: [...historicalValues, ...forecastValues.map((_, i) => i === 0 ? historicalValues[historicalValues.length - 1] : null)],
          borderColor: '#4CAF50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          tension: 0.4,
          fill: false,
        },
        {
          label: 'Linear Regression Forecast',
          data: [...historicalValues.map(() => null), ...forecastValues],
          borderColor: '#FF69B4',
          backgroundColor: 'rgba(255, 105, 180, 0.1)',
          tension: 0.4,
          fill: '+1',
          borderDash: [5, 5],
        },
      ],
    };
  };

  const renderForecastTable = (title, forecastData) => (
    <div key={title} style={{
      backgroundColor: 'rgba(177, 177, 177, 0.95)',
      borderRadius: '10px',
      padding: '15px',
      marginBottom: '15px',
      width: '48%',
      minWidth: '280px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
    }}>
      <div style={{
        fontSize: '16px',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: '12px',
        color: 'white'
      }}>{title}</div>
      
      <div style={{
        display: 'flex',
        borderBottom: '2px solid #BDBDBD',
        paddingBottom: '8px',
        marginBottom: '8px'
      }}>
        <div style={{flex: 1, fontWeight: 'bold', fontSize: '12px', textAlign: 'center', color: '#424242'}}>Год</div>
        <div style={{flex: 1, fontWeight: 'bold', fontSize: '12px', textAlign: 'center', color: '#424242'}}>Прогноз</div>
        <div style={{flex: 1, fontWeight: 'bold', fontSize: '12px', textAlign: 'center', color: '#424242'}}>R²</div>
      </div>
      
      {forecastData?.map((item, index) => (
        <div key={index} style={{
          display: 'flex',
          padding: '8px 0',
          borderBottom: '1px solid #EEEEEE',
          backgroundColor: index % 2 === 0 ? 'rgba(255,255,255,0.1)' : 'transparent'
        }}>
          <div style={{flex: 1, fontSize: '12px', textAlign: 'center', fontWeight: '600', color: '#212121'}}>{item.year}</div>
          <div style={{flex: 1, fontSize: '12px', textAlign: 'center', color: '#212121'}}>
            {item.crude_oil_forecast?.toFixed(2)}
          </div>
          <div style={{
            flex: 1,
            fontSize: '12px',
            textAlign: 'center',
            color: item.r2 > 0 ? '#FF69B4' : '#E91E63',
            fontWeight: 'bold'
          }}>
            {item.r2?.toFixed(4)}
          </div>
        </div>
      ))}
    </div>
  );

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
    backgroundColor: 'rgba(128, 128, 128, 0.7)',
    overflowY: 'auto'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '20px',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backgroundColor: 'rgba(128, 128, 128, 0.9)',
    backdropFilter: 'blur(10px)'
  };

  const buttonStyle = {
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
    transition: 'background-color 0.3s'
  };

  const actionButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    padding: '15px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
    flex: '0 1 45%',
    minWidth: '250px',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
    transition: 'all 0.3s'
  };

  if (loading) {
    return (
      <div style={backgroundStyle}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
          backgroundColor: 'rgba(128, 128, 128, 0.7)'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #FF69B4',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <div style={{color: 'white', marginTop: '20px', fontSize: '18px', fontWeight: 'bold'}}>
            Загрузка данных с сервера...
          </div>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  const comparisonChartData = getComparisonChartData();
  const forecastChartData = getForecastChartData();

  return (
    <div style={backgroundStyle}>
      <div style={screenStyle}>
        <div style={headerStyle}>
          <button 
            style={buttonStyle}
            onMouseOver={(e) => e.target.style.backgroundColor = '#e55a9d'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#FF69B4'}
            onClick={onBack}
          >
            ← Назад в меню
          </button>
        </div>
        
        <div style={{
          padding: '20px',
          flexGrow: 1,
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            marginBottom: '30px',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <button 
              style={{
                ...actionButtonStyle,
                backgroundColor: actionLoading.upload ? '#9E9E9E' : '#FF69B4'
              }}
              onMouseOver={(e) => !actionLoading.upload && (e.target.style.backgroundColor = '#e55a9d')}
              onMouseOut={(e) => !actionLoading.upload && (e.target.style.backgroundColor = '#FF69B4')}
              onClick={() => runScript('upload-data', 'upload')}
              disabled={actionLoading.upload}
            >
              {actionLoading.upload ? (
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid transparent',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginRight: '10px'
                }} />
              ) : (
                <span style={{marginRight: '10px', fontSize: '18px'}}>📤</span>
              )}
              <span style={{fontWeight: 'bold', fontSize: '14px'}}>
                {actionLoading.upload ? 'Выгрузка...' : 'Выгрузить данные в PostgreSQL'}
              </span>
            </button>

            <button 
              style={{
                ...actionButtonStyle,
                backgroundColor: actionLoading.analysis ? '#9E9E9E' : '#FF69B4'
              }}
              onMouseOver={(e) => !actionLoading.analysis && (e.target.style.backgroundColor = '#e55a9d')}
              onMouseOut={(e) => !actionLoading.analysis && (e.target.style.backgroundColor = '#FF69B4')}
              onClick={() => runScript('run-analysis', 'analysis')}
              disabled={actionLoading.analysis}
            >
              {actionLoading.analysis ? (
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid transparent',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginRight: '10px'
                }} />
              ) : (
                <span style={{marginRight: '10px', fontSize: '18px'}}>📊</span>
              )}
              <span style={{fontWeight: 'bold', fontSize: '14px'}}>
                {actionLoading.analysis ? 'Анализ...' : 'Выполнить анализ (ИИ)'}
              </span>
            </button>
          </div>

          {comparisonChartData && (
            <div style={{
              backgroundColor: 'rgba(177, 177, 177, 0.95)',
              borderRadius: '15px',
              padding: '25px',
              marginBottom: '25px',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
            }}>
              <div style={{
                fontSize: '20px',
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: '20px',
                color: 'white'
              }}>
                Сравнение прогнозов разных моделей
              </div>
              <div style={{ height: '400px' }}>
                <Line data={comparisonChartData} options={chartOptions} />
              </div>
            </div>
          )}

          {forecastChartData && (
            <div style={{
              backgroundColor: 'rgba(177, 177, 177, 0.95)',
              borderRadius: '15px',
              padding: '25px',
              marginBottom: '25px',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
            }}>
              <div style={{
                fontSize: '20px',
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: '20px',
                color: 'white'
              }}>
                Исторические данные и прогноз Crude Oil
              </div>
              <div style={{ height: '400px' }}>
                <Line data={forecastChartData} options={chartOptions} />
              </div>
            </div>
          )}

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '20px',
            marginTop: '30px'
          }}>
            {data?.improved_linear && renderForecastTable('Linear Regression', data.improved_linear)}
            {data?.gradient_boosting && renderForecastTable('Gradient Boosting', data.gradient_boosting)}
            {data?.improved_nn && renderForecastTable('Neural Network', data.improved_nn)}
            {data?.improved_rf && renderForecastTable('Random Forest', data.improved_rf)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;