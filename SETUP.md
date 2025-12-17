# Pharmacy Management System - Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

## Quick Start

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Environment Setup

**Backend (.env):**
- Copy `.env.example` to `.env`
- Update MongoDB connection string
- Set JWT secret

**Frontend (.env):**
- Already configured for local development
- API URL: `http://localhost:5000/api`

### 3. Start Development Servers

**Option 1: Use the batch script (Windows)**
```bash
# From project root
start-dev.bat
```

**Option 2: Manual start**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

## Connection Details

- **Backend Server:** http://localhost:5000
- **Frontend Server:** http://localhost:5173
- **API Base URL:** http://localhost:5000/api

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register user
- POST `/api/auth/login` - Login user
- GET `/api/auth/profile` - Get profile

### Medicines
- GET `/api/medicines` - Search medicines
- GET `/api/medicines/:id` - Get medicine details

### Cart
- GET `/api/cart` - Get cart
- POST `/api/cart/add` - Add to cart
- PUT `/api/cart/update/:id` - Update cart item

### Orders
- POST `/api/orders` - Place order
- GET `/api/orders` - Get user orders

### Admin Routes
- `/api/admin/medicines` - Medicine management
- `/api/admin/orders` - Order management
- `/api/admin/customers` - Customer management

## Testing Connection

Add the ConnectionTest component to your app to verify the connection:

```jsx
import ConnectionTest from './components/common/ConnectionTest';

// Add to your main component
<ConnectionTest />
```

## Troubleshooting

1. **CORS Issues:** Backend is configured for `http://localhost:5173`
2. **Port Conflicts:** Change ports in `.env` files if needed
3. **Database Connection:** Ensure MongoDB is running
4. **Token Issues:** Check localStorage for authentication tokens

## Project Structure

```
pharmacy-management/
├── backend/          # Express.js API
├── frontend/         # React + Vite
├── start-dev.bat     # Development startup script
└── SETUP.md         # This file
```