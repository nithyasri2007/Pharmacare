# Pharmacy Management System - Frontend

Modern React-based frontend for the Pharmacy Management System with customer and admin modules.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Icons** - Icon library
- **CSS Modules** - Styling

## Features

### Customer Module

- User authentication (login/register)
- Medicine browsing and search
- Shopping cart management
- Order placement and tracking
- Profile management

### Admin Module

- Admin dashboard with analytics
- Medicine CRUD operations
- Category and brand management
- Order management
- Customer management
- Sales and stock reports

## Installation

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies (if not already installed):

```bash
npm install
```

3. Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:

```bash
npm run dev
```

The application will run on http://localhost:5173

## Project Structure

```
frontend/
├── src/
│   ├── components/       # Reusable components
│   │   ├── common/       # Shared UI components
│   │   ├── customer/     # Customer-specific components
│   │   └── admin/        # Admin-specific components
│   ├── pages/            # Page components
│   │   ├── customer/     # Customer pages
│   │   └── admin/        # Admin pages
│   ├── context/          # React Context providers
│   ├── services/         # API service layer
│   ├── styles/           # Global styles
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Design System

### Colors

- Primary: Green gradient (#10b981 - #059669)
- Secondary: Blue gradient (#3b82f6 - #2563eb)
- Success: #10b981
- Warning: #f59e0b
- Error: #ef4444

### Components

- Modern glassmorphism effects
- Smooth animations and transitions
- Responsive design (mobile-first)
- Accessible forms with validation

## API Integration

The frontend communicates with the backend API using Axios. All API calls are centralized in the `services/` directory with automatic token handling.

## State Management

- **AuthContext**: User authentication state
- **CartContext**: Shopping cart state
- **React Hooks**: Local component state

## Routing

Protected routes require authentication. Admin routes require admin role. Unauthorized users are redirected to login.

## Development

Make sure the backend server is running on port 5000 before starting the frontend development server.

## License

ISC
