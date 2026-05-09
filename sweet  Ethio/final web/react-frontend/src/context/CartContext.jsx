import { createContext, useContext, useState, useEffect } from 'react';

// This creates the "Shared Space" for your data
const CartContext = createContext();

export function CartProvider({ children }) {
  // Your state logic
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('sweetEthiopiaCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save to localStorage automatically whenever the cart changes
  useEffect(() => {
    localStorage.setItem('sweetEthiopiaCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (index) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, change) => {
    setCart(prevCart => {
      const newCart = [...prevCart];
      if (!newCart[index]) return prevCart;
      newCart[index].quantity += change;
      if (newCart[index].quantity <= 0) return newCart.filter((_, i) => i !== index);
      return newCart;
    });
  };

  const clearCart = () => setCart([]);
  const getTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, 
      clearCart, getTotalItems, getTotalPrice 
    }}>
      {children}
    </CartContext.Provider>
  );
}

// This is the custom hook you will import in your other files
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};