# Network Error Fix Guide

## 🔧 Quick Fix Steps

### 1. Check Backend Server
Make sure backend is running:
```bash
cd backend
node server-simple.js
```

Should show:
```
Simple server running on port 5000
Test credentials:
Admin: admin@admin.com / admin123
User: user@user.com / user123
```

### 2. Test Backend API
Open browser and go to: `http://localhost:5000`
Should show JSON response with "Pharmacy Management System API"

### 3. Check Frontend Connection
1. Open browser console (F12)
2. Try adding item to cart
3. Look for debug messages showing:
   - Cart service calls
   - Backend responses
   - Any error messages

### 4. Common Issues

**Backend not running:**
- Start with: `node server-simple.js`

**Port conflict:**
- Kill existing process: `taskkill /f /im node.exe`
- Restart backend

**CORS issues:**
- Backend allows localhost:5173
- Check browser console for CORS errors

**API endpoint issues:**
- Backend has `/api/cart/add` endpoint
- Frontend calls correct URL

### 5. Debug Steps

1. **Check network tab** in browser dev tools
2. **Look for failed requests** to localhost:5000
3. **Check console logs** for detailed error messages
4. **Verify backend logs** for incoming requests

The debug logging will now show exactly where the issue occurs!