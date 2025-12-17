export const styles = {
  container: {
    minHeight: 'calc(100vh - 200px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem 1rem',
    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)'
  },

  card: {
    background: 'white',
    padding: '2.5rem',
    borderRadius: '1rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    maxWidth: '500px',
    width: '100%',
    h1: {
      color: '#1f2937',
      marginBottom: '0.5rem',
      textAlign: 'center'
    }
  },

  subtitle: {
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: '2rem'
  },

  error: {
    background: '#fee2e2',
    color: '#ef4444',
    padding: '0.75rem',
    borderRadius: '0.5rem',
    marginBottom: '1rem',
    textAlign: 'center',
    fontSize: '0.875rem'
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },

  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    label: {
      fontWeight: 600,
      color: '#374151'
    },
    input: {
      width: '100%',
      padding: '0.75rem 1rem',
      border: '2px solid #e5e7eb',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      transition: 'all 0.3s',
      fontFamily: 'inherit',
      ':focus': {
        outline: 'none',
        borderColor: '#10b981',
        boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.1)'
      }
    },
    textarea: {
      width: '100%',
      padding: '0.75rem 1rem',
      border: '2px solid #e5e7eb',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      transition: 'all 0.3s',
      fontFamily: 'inherit',
      resize: 'vertical',
      minHeight: '80px',
      ':focus': {
        outline: 'none',
        borderColor: '#10b981',
        boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.1)'
      }
    }
  },

  switchAuth: {
    textAlign: 'center',
    color: '#6b7280',
    marginTop: '1rem',
    a: {
      color: '#10b981',
      fontWeight: 600
    }
  },

  '@media (max-width: 480px)': {
    card: {
      padding: '1.5rem'
    }
  }
};