import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext' // Make sure this path is correct!
import { ordersAPI } from '../api'
import { showNotification } from '../utils/notifications'

function ShoppingCart() {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalItems, getTotalPrice } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // 1. New State for the Form fields
  const [showCheckoutForm, setShowCheckoutForm] = useState(false)
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    phone: ''
  })

  const toggleCart = () => setIsOpen(prev => !prev)
  const closeCart = () => {
    setIsOpen(false)
    setShowCheckoutForm(false) // Reset form view when closing
  }

  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCheckout = async (e) => {
    e.preventDefault() // Prevent page reload
    
    if (cart.length === 0) return
    setIsSubmitting(true)

    try {
      // 2. Use formData instead of prompt()
      const orderData = {
        customerName: formData.customerName.trim(),
        customerEmail: formData.customerEmail.trim(),
        phone: formData.phone.trim() || null,
        items: cart.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: getTotalPrice()
      }

      const response = await ordersAPI.create(orderData)
      
      if (response.success) {
        showNotification(`Order placed successfully!`)
        clearCart()
        closeCart()
        setFormData({ customerName: '', customerEmail: '', phone: '' }) // Clear form
      }
    } catch (error) {
      console.error('Checkout error:', error)
      showNotification('Failed to place order. Please try again.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const totalItems = getTotalItems()
  const totalPrice = getTotalPrice()

  return (
    <>
      <button className="cart-btn" onClick={toggleCart}>
        <i className="fas fa-shopping-cart"></i>
        {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
      </button>

      <div className={`cart-sidebar ${isOpen ? 'active' : ''}`}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="cart-close" onClick={closeCart}>&times;</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>{item.price} ETB × {item.quantity}</p>
                </div>
                <div className="cart-item-actions">
                  <button className="remove-item" onClick={() => removeFromCart(index)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            Total: <span>{totalPrice.toFixed(2)} ETB</span>
          </div>

          {/* 3. Conditional UI: Show Form OR Checkout Button */}
          {cart.length > 0 && (
            !showCheckoutForm ? (
              <button className="btn checkout-btn" onClick={() => setShowCheckoutForm(true)}>
                Proceed to Checkout
              </button>
            ) : (
              <form onSubmit={handleCheckout} className="checkout-form">
                <h4>Customer Details</h4>
                <input 
                  type="text" name="customerName" placeholder="Full Name" 
                  required value={formData.customerName} onChange={handleInputChange} 
                />
                <input 
                  type="email" name="customerEmail" placeholder="Email Address" 
                  required value={formData.customerEmail} onChange={handleInputChange} 
                />
                <input 
                  type="tel" name="phone" placeholder="Phone Number" 
                  value={formData.phone} onChange={handleInputChange} 
                />
                
                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={() => setShowCheckoutForm(false)}>Back</button>
                  <button type="submit" className="btn-confirm" disabled={isSubmitting}>
                    {isSubmitting ? 'Ordering...' : 'Confirm Order'}
                  </button>
                </div>
              </form>
            )
          )}
        </div>
      </div>
    </>
  )
}

export default ShoppingCart