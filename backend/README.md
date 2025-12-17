# Pharmacy Management System - Backend

A comprehensive REST API for managing a pharmacy system with customer and admin modules.

## Features

### Customer Module

- User registration and authentication
- Medicine search and filtering
- Shopping cart management
- Order placement and tracking
- Payment processing
- Order history, cancellation, and returns

### Admin Module

- Medicine CRUD operations
- Category and brand management
- Stock and price management
- Order management
- Customer management
- Sales and inventory reports

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## Installation

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

4. Update `.env` with your configuration:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pharmacy_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=30d
BCRYPT_ROUNDS=10
FRONTEND_URL=http://localhost:3000
```

5. Start MongoDB (make sure MongoDB is installed and running)

6. Start the server:

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new customer
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Medicines (Customer)

- `GET /api/medicines` - Search medicines
- `GET /api/medicines/:id` - Get medicine details
- `GET /api/medicines/categories` - Get all categories
- `GET /api/medicines/brands` - Get all brands

### Cart

- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update/:itemId` - Update cart item
- `DELETE /api/cart/remove/:itemId` - Remove from cart
- `DELETE /api/cart/clear` - Clear cart

### Orders

- `POST /api/orders` - Place order
- `GET /api/orders` - Get order history
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/cancel` - Cancel order
- `PUT /api/orders/:id/return` - Return order

### Payments

- `POST /api/payments` - Process payment
- `GET /api/payments/:orderId` - Get payment status
- `POST /api/payments/verify` - Verify payment

### Admin - Medicines

- `GET /api/admin/medicines` - Get all medicines
- `POST /api/admin/medicines` - Add medicine
- `PUT /api/admin/medicines/:id` - Update medicine
- `DELETE /api/admin/medicines/:id` - Delete medicine
- `PUT /api/admin/medicines/:id/stock` - Update stock
- `PUT /api/admin/medicines/:id/price` - Update price
- `GET /api/admin/medicines/expiring` - Get expiring medicines

### Admin - Categories

- `GET /api/admin/categories` - Get all categories
- `POST /api/admin/categories` - Add category
- `PUT /api/admin/categories/:id` - Update category
- `DELETE /api/admin/categories/:id` - Delete category

### Admin - Brands

- `GET /api/admin/brands` - Get all brands
- `POST /api/admin/brands` - Add brand
- `PUT /api/admin/brands/:id` - Update brand
- `DELETE /api/admin/brands/:id` - Delete brand

### Admin - Orders

- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id/status` - Update order status
- `GET /api/admin/orders/stats` - Get order statistics

### Admin - Customers

- `GET /api/admin/customers` - Get all customers
- `GET /api/admin/customers/:id` - Get customer details
- `PUT /api/admin/customers/:id/status` - Update customer status
- `GET /api/admin/customers/:id/orders` - Get customer orders

### Admin - Reports

- `GET /api/admin/reports/sales` - Sales report
- `GET /api/admin/reports/stock` - Stock report
- `GET /api/admin/reports/revenue` - Revenue analytics
- `GET /api/admin/reports/top-medicines` - Top medicines

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

Admin routes require both authentication and admin role.

## Testing

You can test the API using:

- Postman
- Thunder Client (VS Code extension)
- cURL

## License

ISC
