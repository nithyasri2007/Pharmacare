import { useState, useEffect } from 'react';
import api from '../../services/api';

const ConnectionTest = () => {
  const [status, setStatus] = useState('testing');
  const [message, setMessage] = useState('');

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      const response = await api.get('/');
      if (response.data.success) {
        setStatus('connected');
        setMessage(response.data.message);
      }
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Connection failed');
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return '#4CAF50';
      case 'error': return '#f44336';
      default: return '#ff9800';
    }
  };

  return (
    <div style={{
      padding: '10px',
      margin: '10px',
      border: `2px solid ${getStatusColor()}`,
      borderRadius: '5px',
      backgroundColor: '#f9f9f9'
    }}>
      <h4>Backend Connection Status</h4>
      <p style={{ color: getStatusColor() }}>
        Status: {status.toUpperCase()}
      </p>
      <p>{message}</p>
      <button onClick={testConnection}>Test Again</button>
    </div>
  );
};

export default ConnectionTest;