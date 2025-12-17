# Admin Login Test Guide

## 🔐 Admin Credentials
- **Email:** admin@admin.com
- **Password:** admin123

## 🚀 How to Test Admin Login

### Method 1: Direct Admin Login Page
1. Go to: `http://localhost:5173/admin/login`
2. Credentials are pre-filled
3. Click "Login as Admin"
4. Should redirect to `/admin/dashboard`

### Method 2: From Customer Login
1. Go to: `http://localhost:5173/login`
2. Click "Admin Login" link at bottom
3. Use admin credentials
4. Login and verify redirect

## ✅ Expected Behavior
- Admin login should redirect to `/admin/dashboard`
- Header should show "Dashboard" link for admin
- Admin should see medicine management options

## 🐛 If Login Fails
1. Check browser console for errors
2. Verify backend server is running
3. Check network tab for API responses
4. Try refreshing the page

## 📊 Admin Features to Test
- Dashboard with statistics
- Manage Medicines (Add/Edit/Delete)
- Admin-only navigation items