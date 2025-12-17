export const styles = {
  container: {
    minHeight: 'calc(100vh - 200px)'
  },

  hero: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: 'white',
    padding: '6rem 1rem',
    textAlign: 'center'
  },

  heroContent: {
    h1: {
      fontSize: '3rem',
      marginBottom: '1rem',
      color: 'white'
    },
    p: {
      fontSize: '1.25rem',
      marginBottom: '2rem',
      opacity: 0.95
    }
  },

  searchContainer: {
    margin: '2rem 0',
    maxWidth: '600px',
    marginLeft: 'auto',
    marginRight: 'auto'
  },

  searchBox: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  },

  searchIcon: {
    position: 'absolute',
    left: '1rem',
    color: '#6b7280',
    zIndex: 1
  },

  searchInput: {
    width: '100%',
    padding: '1rem 1rem 1rem 3rem',
    border: 'none',
    borderRadius: '2rem',
    fontSize: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    outline: 'none',
    '::placeholder': {
      color: '#9ca3af'
    }
  },

  heroButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: '1rem'
  },

  button: {
    padding: '0.75rem 2rem',
    borderRadius: '0.5rem',
    textDecoration: 'none',
    fontWeight: 600,
    transition: 'all 0.3s',
    display: 'inline-block',
    background: '#10b981',
    color: 'white',
    border: '2px solid #10b981',
    ':hover': {
      background: '#059669',
      borderColor: '#059669'
    }
  },

  buttonOutline: {
    padding: '0.75rem 2rem',
    borderRadius: '0.5rem',
    textDecoration: 'none',
    fontWeight: 600,
    transition: 'all 0.3s',
    display: 'inline-block',
    background: 'transparent',
    color: 'white',
    border: '2px solid white',
    ':hover': {
      background: 'white',
      color: '#10b981'
    }
  },

  medicines: {
    padding: '4rem 1rem 2rem',
    maxWidth: '1280px',
    margin: '0 auto',
    h2: {
      textAlign: 'center',
      fontSize: '2.5rem',
      marginBottom: '3rem',
      color: '#1f2937'
    }
  },

  medicineGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem'
  },

  medicineCard: {
    background: 'white',
    borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    transition: 'all 0.3s',
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
    }
  },

  medicineImage: {
    height: '200px',
    background: '#f3f4f6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  },

  placeholder: {
    fontSize: '4rem',
    color: '#10b981'
  },

  addButton: {
    width: '100%',
    padding: '0.75rem',
    background: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '0.5rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background 0.3s',
    ':hover': {
      background: '#059669'
    }
  },

  medicineInfo: {
    padding: '1.5rem',
    h3: {
      color: '#1f2937',
      marginBottom: '0.5rem',
      fontSize: '1.125rem'
    }
  },

  brand: {
    color: '#10b981',
    fontWeight: 600,
    marginBottom: '0.25rem'
  },

  category: {
    color: '#6b7280',
    fontSize: '0.875rem',
    marginBottom: '1rem'
  },

  priceStock: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem'
  },

  price: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#059669'
  },

  stock: {
    fontSize: '0.875rem',
    color: '#6b7280'
  },

  noResults: {
    textAlign: 'center',
    padding: '2rem',
    color: '#6b7280'
  },

  features: {
    padding: '2rem 1rem 4rem',
    maxWidth: '1280px',
    margin: '0 auto',
    h2: {
      textAlign: 'center',
      fontSize: '2.5rem',
      marginBottom: '3rem',
      color: '#1f2937'
    }
  },

  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem'
  },

  featureCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    transition: 'all 0.3s',
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
    },
    h3: {
      color: '#1f2937',
      marginBottom: '0.5rem'
    },
    p: {
      color: '#6b7280'
    }
  },

  featureIcon: {
    fontSize: '3rem',
    color: '#10b981',
    marginBottom: '1rem'
  },

  cta: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    color: 'white',
    padding: '4rem 1rem',
    textAlign: 'center',
    marginTop: '2rem',
    h2: {
      fontSize: '2.5rem',
      marginBottom: '1rem',
      color: 'white'
    },
    p: {
      fontSize: '1.125rem',
      marginBottom: '2rem',
      opacity: 0.95
    }
  },

  ctaButton: {
    padding: '1rem 2rem',
    background: 'white',
    color: '#3b82f6',
    textDecoration: 'none',
    borderRadius: '0.5rem',
    fontWeight: 600,
    transition: 'all 0.3s',
    display: 'inline-block',
    ':hover': {
      background: '#f3f4f6',
      transform: 'translateY(-2px)'
    }
  },

  // Media queries for responsive design
  '@media (max-width: 768px)': {
    heroContent: {
      h1: {
        fontSize: '2rem'
      },
      p: {
        fontSize: '1rem'
      }
    },
    searchContainer: {
      margin: '1.5rem 0'
    },
    medicines: {
      h2: {
        fontSize: '1.75rem'
      }
    },
    features: {
      h2: {
        fontSize: '1.75rem'
      }
    },
    cta: {
      h2: {
        fontSize: '1.75rem'
      }
    },
    medicineGrid: {
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
      gap: '1.5rem'
    },
    featureGrid: {
      gridTemplateColumns: '1fr'
    }
  }
};