# Sweet Ethiopia Backend API

Node.js backend server for Sweet Ethiopia cafe website using native http module.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start server
npm start
```

Server runs on `http://localhost:5000`

## 📡 API Endpoints

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order

### Contact
- `GET /api/contact` - Get all contact messages
- `POST /api/contact` - Create new contact message

### Products
- `GET /api/products` - Get all products

## 🗄️ Database

SQLite database stored in `data/orders.db`

Tables:
- `orders` - Customer orders
- `contact_messages` - Contact form submissions
- `products` - Product catalog (optional)

## 📁 Structure

```
src/
├── app.js           # Server entry point
├── config/
│   └── db.js       # Database connection
├── routes/
│   ├── orders.js   # Order endpoints
│   ├── contact.js  # Contact endpoints
│   └── products.js # Product endpoints
├── models/
│   └── database.js # Database initialization
└── utils/
    ├── cors.js     # CORS middleware
    ├── parseBody.js # Request body parser
    └── response.js # Response utilities
```

## 🔧 Configuration

Create `.env` file (optional):
```
PORT=5000
NODE_ENV=development
```

## 📝 Notes

- Uses native Node.js http module (no Express)
- CORS enabled for frontend communication
- Automatic database table creation
- SQLite for lightweight, file-based storage

