// Network connectivity test utility
export const testBackendConnection = async () => {
  const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  
  try {
    // Test basic connectivity
    const response = await fetch('http://localhost:5000/', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (response.ok) {
      const data = await response.json();
      return { success: true, message: 'Backend connected', data };
    } else {
      return { success: false, message: `Server responded with ${response.status}` };
    }
  } catch (error) {
    return { 
      success: false, 
      message: `Connection failed: ${error.message}`,
      details: {
        name: error.name,
        message: error.message,
        baseURL
      }
    };
  }
};

export const testLoginEndpoint = async (credentials) => {
  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    
    const data = await response.json();
    return { success: response.ok, data, status: response.status };
  } catch (error) {
    return { 
      success: false, 
      error: error.message,
      details: error
    };
  }
};