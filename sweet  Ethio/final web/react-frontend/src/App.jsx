import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ShoppingCart from './components/ShoppingCart'
import Home from './pages/Home'
import About from './pages/About'
import Menu from './pages/Menu'
import Contact from './pages/Contact'
import AdminFeedback from './pages/AdminFeedback';
import AdminDashboard from './pages/AdminDashboard';

// 1. IMPORT your new CartProvider here
// (Make sure the path matches where you saved the Context file)
import { CartProvider } from './context/CartContext' 

function App() {
  return (
    <Router>
      {/* 2. WRAP everything inside the CartProvider */}
      <CartProvider>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin/feedback" element={<AdminFeedback />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
          <Footer />
          <ShoppingCart />
        </div>
      </CartProvider>
    </Router>
  )
}

export default App