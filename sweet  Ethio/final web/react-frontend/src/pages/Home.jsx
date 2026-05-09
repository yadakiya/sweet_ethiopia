import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useCart } from '../context/CartContext'
import { showNotification } from '../utils/notifications'

function Home() {
  useScrollAnimation()

  const products = [
    {
      id: 1,
      name: 'Traditional Honey Cake',
      description: 'A delicious cake made with pure Ethiopian honey and spices',
      price: 400,
      image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80'
    },
    {
      id: 2,
      name: 'Ethiopian Spiced Pastries',
      description: 'Flaky pastries filled with traditional spices and nuts',
      price: 600,
      image: '/c3.jpg'
    },
    {
      id: 3,
      name: 'Artisan Cupcakes',
      description: 'Moist cupcakes with Ethiopian coffee frosting',
      price: 350,
      image: '/c4.jpg'
    },
    {
      id: 4,
      name: 'Custom Celebration Cakes',
      description: 'Beautiful cakes designed for your special occasions',
      price: 2000,
      image: '/C5.jpg'
    }
  ]

  const features = [
    {
      icon: 'fas fa-heart',
      title: 'Made with Love',
      description: 'Every pastry is crafted with passion and attention to detail, using the finest ingredients.'
    },
    {
      icon: 'fas fa-seedling',
      title: 'Fresh Ingredients',
      description: 'We use only the freshest, locally sourced ingredients to create our delicious treats.'
    },
    {
      icon: 'fas fa-award',
      title: 'Traditional Recipes',
      description: 'Our recipes blend traditional Ethiopian flavors with modern pastry techniques.'
    }
  ]

  const testimonials = [
    {
      text: "The honey cake is absolutely divine! It reminds me of my grandmother's baking back in Ethiopia.",
      author: 'Meseret A.',
      stars: 5
    },
    {
      text: "I ordered a custom cake for my daughter's birthday and it was both beautiful and delicious!",
      author: 'Abebe T.',
      stars: 4.5
    }
  ]

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="slide-up">Welcome to Sweet Ethiopia</h1>
          <p className="slide-up delay-1">Indulge in the finest artisan pastries, cakes, and desserts made with love and traditional Ethiopian flavors.</p>
          <Link to="/menu" className="btn pulse-animation">View Our Menu</Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title fade-in">Why Choose Sweet Ethiopia</h2>
          <div className="features-container">
            {features.map((feature, index) => (
              <div key={index} className="feature-card fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="products">
        <div className="container">
          <h2 className="section-title fade-in">Our Specialties</h2>
          <div className="products-container">
            {products.map((product, index) => (
              <div key={product.id} className="product-card fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="product-img" style={{ backgroundImage: `url(${product.image})` }}></div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="price">{product.price} ETB</div>
                  <AddToCartButton product={product} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2 className="section-title fade-in">What Our Customers Say</h2>
          <div className="testimonials-container">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="testimonial-content">
                  <p>{testimonial.text}</p>
                </div>
                <div className="testimonial-author">
                  <h4>{testimonial.author}</h4>
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <i 
                        key={i} 
                        className={i < Math.floor(testimonial.stars) ? 'fas fa-star' : i < testimonial.stars ? 'fas fa-star-half-alt' : 'far fa-star'}
                      ></i>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function AddToCartButton({ product }) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product)
    showNotification(`${product.name} added to cart!`)
  }

  return (
    <button className="add-to-cart-btn" onClick={handleAddToCart}>
      <i className="fas fa-plus"></i> Add to Cart
    </button>
  )
}

export default Home

