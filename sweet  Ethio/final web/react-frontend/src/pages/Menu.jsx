import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useCart } from '../context/CartContext'
import { showNotification } from '../utils/notifications'

function Menu() {
  useScrollAnimation()
  const { addToCart } = useCart()
  const [filter, setFilter] = useState('all')

  const menuCategories = [
    {
      id: 'cake',
      name: 'Cakes',
      icon: 'fas fa-cookie-bite',
      items: [
        { name: 'Traditional Honey Cake', description: 'Moist cake made with pure Ethiopian honey and aromatic spices', price: 500 },
        { name: 'Ethiopian Coffee Chocolate Cake', description: 'Rich chocolate cake infused with authentic Ethiopian coffee', price: 300 },
        { name: 'Berbere Spice Cake', description: 'Unique cake with a hint of traditional berbere spice blend', price: 260 },
        { name: 'Teff Flour Cake', description: 'Gluten-free cake made with nutritious Ethiopian teff flour', price: 150 }
      ]
    },
    {
      id: 'pastry',
      name: 'Pastries',
      icon: 'fas fa-bread-slice',
      items: [
        { name: 'Spiced Baklava', description: 'Flaky pastry with nuts, honey, and Ethiopian spices', price: 180 },
        { name: 'Injera-inspired Crepes', description: 'Thin crepes with traditional Ethiopian filling options', price: 900 },
        { name: 'Honey Drizzle Pastries', description: 'Buttery pastries drizzled with Ethiopian honey', price: 700 }
      ]
    },
    {
      id: 'dessert',
      name: 'Desserts',
      icon: 'fas fa-ice-cream',
      items: [
        { name: 'Artisan Cupcakes', description: 'Moist cupcakes with Ethiopian coffee or honey frosting', price: 80 },
        { name: 'Teff Flour Cookies', description: 'Delicious cookies made with nutritious Ethiopian teff flour', price: 1200 },
        { name: 'Coffee Tiramisu', description: 'Classic tiramisu made with strong Ethiopian coffee', price: 650 }
      ]
    },
    {
      id: 'beverage',
      name: 'Beverages',
      icon: 'fas fa-mug-hot',
      items: [
        { name: 'Traditional Ethiopian Coffee', description: 'Freshly brewed coffee prepared in traditional style', price: 100 },
        { name: 'Spiced Tea', description: 'Herbal tea with traditional Ethiopian spices', price: 50 },
        { name: 'Fresh Fruit Juices', description: 'Seasonal fruits blended into refreshing juices', price: 250 }
      ]
    }
  ]

  const handleAddToCart = (item, categoryName) => {
    const product = {
      id: `${categoryName}-${item.name}`,
      name: item.name,
      price: item.price
    }
    addToCart(product)
    showNotification(`${item.name} added to cart!`)
  }

  const filteredCategories = filter === 'all' 
    ? menuCategories 
    : menuCategories.filter(cat => cat.id === filter)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="slide-up">Our Delicious Menu</h1>
          <p className="slide-up delay-1">Discover our selection of cakes, pastries, and desserts made with traditional Ethiopian flavors.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="container">
          <div className="menu-filters">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Items
            </button>
            {menuCategories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${filter === category.id ? 'active' : ''}`}
                onClick={() => setFilter(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {filteredCategories.map((category, categoryIndex) => (
            <div key={category.id} className="menu-category fade-in" style={{ animationDelay: `${categoryIndex * 0.2}s` }}>
              <h2><i className={category.icon}></i> {category.name}</h2>
              {category.items.map((item, itemIndex) => (
                <div key={itemIndex} className="menu-item">
                  <div className="menu-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="menu-item-price">{item.price} ETB</div>
                  <button 
                    className="menu-add-to-cart"
                    onClick={() => handleAddToCart(item, category.name)}
                    title="Add to cart"
                  >
                    <i className="fas fa-cart-plus"></i>
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Menu

