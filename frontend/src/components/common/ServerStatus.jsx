import { useState, useEffect } from 'react';

const ServerStatus = () => {
  const [status, setStatus] = useState('checking');
  const [message, setMessage] = useState('Checking server...');

  useEffect(() => {
    checkServerStatus();
    const interval = setInterval(checkServerStatus, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const checkServerStatus = async () => {
    try {
      const response = await fetch('http://localhost:5000/', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const data = await response.json();
        setStatus('online');
        setMessage(`Server online: ${data.message}`);
      } else {
        setStatus('error');
        setMessage(`Server error: ${response.status}`);
      }
    } catch (error) {
      setStatus('offline');
      setMessage('Server offline - Please start backend server');
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'online': return '#4CAF50';
      case 'offline': return '#f44336';
      case 'error': return '#ff9800';
      default: return '#2196F3';
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      padding: '8px 12px',
      backgroundColor: 'white',
      border: `2px solid ${getStatusColor()}`,
      borderRadius: '4px',
      fontSize: '12px',
      zIndex: 1000,
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <div style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: getStatusColor()
        }}></div>
        <span>{message}</span>
      </div>
    </div>
  );
};

export default ServerStatus;