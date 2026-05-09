# Sweet Ethiopia - Full-Stack Cafe Website

A beautiful full-stack web application for Sweet Ethiopia Cake & Pastry Shop, built with React, Node.js, and SQLite.

## 🏗️ Architecture

- **Frontend (React)**: Modern React application with Vite
- **Backend (Node.js)**: RESTful API server using native Node.js http module
- **Database (SQLite)**: Lightweight, file-based database for data persistence

## 📁 Project Structure

```
project-root/
│
├─ README.md                    # This file
├─ .gitignore                   # Git ignore rules
│
├─ react-frontend/              # React Application (Frontend)
│  ├─ src/
│  │  ├─ components/           # Reusable UI components
│  │  │  ├─ Header.jsx
│  │  │  ├─ Footer.jsx
│  │  │  ├─ ShoppingCart.jsx
│  │  │  └─ NewsletterSignup.jsx
│  │  ├─ pages/                # Page components
│  │  │  ├─ Home.jsx
│  │  │  ├─ About.jsx
│  │  │  ├─ Menu.jsx
│  │  │  └─ Contact.jsx
│  │  ├─ hooks/                # Custom React hooks
│  │  │  ├─ useCart.js
│  │  │  ├─ useMobileMenu.js
│  │  │  └─ useScrollAnimation.js
│  │  ├─ api/                  # API client functions
│  │  │  └─ index.js
│  │  ├─ utils/                # Utility functions
│  │  │  ├─ validation.js
│  │  │  └─ notifications.js
│  │  ├─ App.jsx               # Main app component
│  │  └─ main.jsx              # Entry point
│  ├─ public/                  # Static assets
│  ├─ package.json
│  └─ vite.config.js
│
├─ backend/                     # Node.js Server (Backend)
│  ├─ src/
│  │  ├─ app.js                # Server entry point
│  │  ├─ config/               # Configuration files
│  │  │  └─ db.js              # Database connection
│  │  ├─ routes/               # API route handlers
│  │  │  ├─ orders.js
│  │  │  ├─ contact.js
│  │  │  └─ products.js
│  │  ├─ models/               # Database models
│  │  │  └─ database.js        # Database initialization
│  │  └─ utils/                # Utility functions
│  │     ├─ cors.js            # CORS middleware
│  │     ├─ parseBody.js       # Request body parser
│  │     └─ response.js        # Response helpers
│  ├─ data/                    # Database files
│  │  └─ orders.db
│  ├─ package.json
│  └─ .env.example
│
└─ database/                    # Legacy database (optional)
   └─ data.sqlite
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation & Setup

#### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies (if not already installed)
npm install

# Start the backend server
npm start
```

The backend server will run on `http://localhost:5000`

#### 2. Frontend Setup

```bash
# Navigate to react-frontend directory
cd react-frontend

# Install dependencies (if not already installed)
npm install

# Create .env file (optional - defaults to localhost:5000)
# Copy .env.example to .env and adjust if needed

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📡 API Endpoints

### Orders

- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create a new order

**Order Request Body:**
```json
{
  "name": "Customer Name",
  "email": "customer@example.com",
  "phone": "+251 123 456 789",
  "items": [
    {
      "id": 1,
      "name": "Traditional Honey Cake",
      "price": 500,
      "quantity": 2
    }
  ],
  "total": 1000
}
```

### Contact Messages

- `GET /api/contact` - Get all contact messages
- `POST /api/contact` - Create a new contact message

**Contact Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+251 123 456 789",
  "subject": "Order Inquiry",
  "message": "I would like to place an order..."
}
```

### Products

- `GET /api/products` - Get all products

## 🗄️ Database Schema

### Orders Table
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT NOT NULL)
- `email` (TEXT NOT NULL)
- `phone` (TEXT)
- `items` (TEXT NOT NULL) - JSON string
- `total` (REAL NOT NULL)
- `order_time` (TEXT NOT NULL)

### Contact Messages Table
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT NOT NULL)
- `email` (TEXT NOT NULL)
- `phone` (TEXT)
- `subject` (TEXT)
- `message` (TEXT NOT NULL)
- `created_at` (TEXT NOT NULL)

### Products Table (Optional)
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT NOT NULL)
- `description` (TEXT)
- `price` (REAL NOT NULL)
- `category` (TEXT NOT NULL)
- `image` (TEXT)

## ✨ Features

### Frontend
- ✅ Beautiful, responsive UI
- ✅ Shopping cart with localStorage persistence
- ✅ Contact form with validation
- ✅ Menu with category filtering
- ✅ Smooth animations and transitions
- ✅ Mobile-friendly navigation
- ✅ Newsletter signup

### Backend
- ✅ RESTful API endpoints
- ✅ CORS support for frontend communication
- ✅ SQLite database integration
- ✅ Error handling and validation
- ✅ Native Node.js http module (no Express)

### Database
- ✅ Persistent data storage
- ✅ Automatic table creation
- ✅ Order and contact message storage

## 🔧 Development

### Running Both Servers

You'll need to run both the backend and frontend servers:

**Terminal 1 (Backend):**
```bash
cd backend
npm start
```

**Terminal 2 (Frontend):**
```bash
cd react-frontend
npm run dev
```

### Environment Variables

#### Backend (.env)
```env
PORT=5000
NODE_ENV=development
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📝 Project Evolution

1. ✅ **Step 1**: HTML & CSS website
2. ✅ **Step 2**: Added JavaScript for interactivity
3. ✅ **Step 3**: Converted to React application
4. ✅ **Step 4**: Built Node.js backend with native http module
5. ✅ **Step 5**: Integrated SQLite database

## 🎯 Next Steps (Optional Enhancements)

- [ ] User authentication
- [ ] Admin dashboard
- [ ] Order tracking
- [ ] Payment integration
- [ ] Email notifications
- [ ] Product management system
- [ ] Image upload functionality
- [ ] Search functionality
- [ ] Reviews and ratings

## 📄 License

© 2026 Sweet Ethiopia Cake & Pastry Shop. All rights reserved.

## 🤝 Contributing

This is a learning project following the upgrade path from HTML/CSS → JavaScript → React → Node.js → Database.

