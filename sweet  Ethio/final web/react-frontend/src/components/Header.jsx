import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useMobileMenu } from '../hooks/useMobileMenu'

function Header() {
  const location = useLocation()
  const { isOpen, toggleMenu, closeMenu } = useMobileMenu()

  const isActive = (path) => location.pathname === path

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <i className="fas fa-birthday-cake"></i>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span>Sweet Ethiopia</span>
          </Link>
        </div>
        
        <nav className="desktop-nav">
          <ul>
            <li>
              <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
            </li>
            <li>
              <Link to="/menu" className={isActive('/menu') ? 'active' : ''}>Menu</Link>
            </li>
            <li>
              <Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
            </li>
            <li>
              <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link>
            </li>
          </ul>
        </nav>
        
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          <i className={isOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
        </button>
      </div>
      
      <nav className={`mobile-nav ${isOpen ? 'active' : ''}`}>
        <ul>
          <li>
            <Link to="/" className={isActive('/') ? 'active' : ''} onClick={closeMenu}>Home</Link>
          </li>
          <li>
            <Link to="/menu" className={isActive('/menu') ? 'active' : ''} onClick={closeMenu}>Menu</Link>
          </li>
          <li>
            <Link to="/about" className={isActive('/about') ? 'active' : ''} onClick={closeMenu}>About</Link>
          </li>
          <li>
            <Link to="/contact" className={isActive('/contact') ? 'active' : ''} onClick={closeMenu}>Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header

