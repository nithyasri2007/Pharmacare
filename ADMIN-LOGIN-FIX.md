# Admin Login - Quick Test

## 🔐 Test Admin Login

1. **Go to:** http://localhost:5173/login
2. **Enter:**
   - Email: admin@admin.com
   - Password: admin123
3. **Click Login**
4. **Should redirect to:** /admin/dashboard

## 🚀 Alternative Method

1. **Go to:** http://localhost:5173/admin/login
2. **Credentials are pre-filled**
3. **Click "Login as Admin"**

## ✅ What Should Happen

- Login successful
- Redirect to admin dashboard
- Header shows admin navigation
- Can access /admin/medicines

## 🐛 If Still Not Working

Check browser console for:
- User login data
- Role information
- Any JavaScript errors

The fix ensures role detection works properly by checking both user state and localStorage.