# Network Error Troubleshooting Guide

## Quick Fix Steps

### 1. Start Backend Server
```bash
cd backend
npm run dev
```
**Expected output:** `Server running in development mode on port 5000`

### 2. Verify Backend is Running
Open browser and go to: `http://localhost:5000`
**Expected response:** JSON with "Welcome to Pharmacy Management System API"

### 3. Check Database Connection
Ensure MongoDB is running:
- **Local MongoDB:** Start MongoDB service
- **MongoDB Atlas:** Check connection string in `.env`

### 4. Test API Endpoint
```bash
curl http://localhost:5000/api/auth/login -X POST -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"test123"}'
```

## Common Issues & Solutions

### Issue 1: "Cannot connect to server"
**Cause:** Backend server not running
**Solution:** 
```bash
cd backend
npm install
npm run dev
```

### Issue 2: "CORS Error"
**Cause:** Frontend URL not in CORS whitelist
**Solution:** Check `backend/.env` has `FRONTEND_URL=http://localhost:5173`

### Issue 3: "Database Connection Error"
**Cause:** MongoDB not connected
**Solution:** 
- Start local MongoDB: `mongod`
- Or update `MONGODB_URI` in `backend/.env`

### Issue 4: "Port Already in Use"
**Cause:** Port 5000 occupied
**Solution:** 
- Kill process: `taskkill /f /im node.exe`
- Or change port in `backend/.env`: `PORT=5001`

## Environment Check

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pharmacy-ecommerce
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Test Commands

### Test Backend Health
```bash
curl http://localhost:5000/
```

### Test Login Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@admin.com","password":"admin123"}'
```

## Server Status Indicator

The app now shows a server status indicator in the top-right corner:
- 🟢 Green: Server online
- 🔴 Red: Server offline  
- 🟡 Yellow: Server error

## Need Help?

1. Check the server status indicator
2. Open browser console (F12) for detailed errors
3. Verify both servers are running on correct ports
4. Check network tab in browser dev tools