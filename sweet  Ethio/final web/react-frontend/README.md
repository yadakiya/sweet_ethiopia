# Sweet Ethiopia - React Website

A beautiful React-based website for Sweet Ethiopia Cake & Pastry Shop, converted from HTML/CSS/JS to a modern React application.

## Features

- 🎨 Beautiful, modern UI with animations
- 🛒 Shopping cart functionality
- 📱 Fully responsive design
- 🎯 React Router for navigation
- 🎭 Smooth animations and transitions
- 📝 Contact form with validation
- 🍰 Menu with category filtering
- 💾 Local storage for cart persistence

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the react-frontend directory:
```bash
cd react-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
react-frontend/
├── public/          # Static assets (images)
├── src/
│   ├── components/  # Reusable React components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ShoppingCart.jsx
│   │   └── NewsletterSignup.jsx
│   ├── pages/       # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Menu.jsx
│   │   └── Contact.jsx
│   ├── hooks/       # Custom React hooks
│   │   ├── useCart.js
│   │   ├── useMobileMenu.js
│   │   └── useScrollAnimation.js
│   ├── utils/       # Utility functions
│   │   ├── validation.js
│   │   └── notifications.js
│   ├── App.jsx      # Main app component
│   ├── main.jsx     # Entry point
│   ├── style.css    # Main styles
│   └── animations.css # Animation styles
├── index.html
├── package.json
└── vite.config.js
```

## Technologies Used

- **React 18** - UI library
- **React Router DOM** - Routing
- **Vite** - Build tool and dev server
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Poppins, Dancing Script)

## Features Breakdown

### Shopping Cart
- Add items to cart from product cards and menu
- Update quantities
- Remove items
- Persistent storage using localStorage
- Total calculation

### Navigation
- Responsive mobile menu
- Active route highlighting
- Smooth page transitions

### Forms
- Contact form with validation
- Newsletter signup
- Real-time error messages

### Menu
- Category filtering
- Add to cart from menu items
- Beautiful layout

## Development Notes

- The original HTML/CSS/JS files are preserved in the `frontend/` directory
- All styling has been preserved from the original design
- JavaScript functionality has been converted to React hooks and components
- Images are stored in the `public/` directory and referenced with `/` prefix

## License

© 2026 Sweet Ethiopia Cake & Pastry Shop. All rights reserved.

