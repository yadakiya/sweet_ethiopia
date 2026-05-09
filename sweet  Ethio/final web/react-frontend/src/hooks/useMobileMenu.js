import { useState, useEffect } from 'react'

export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(prev => !prev)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      const mobileNav = document.querySelector('.mobile-nav')
      const mobileBtn = document.querySelector('.mobile-menu-btn')
      
      if (isOpen && 
          mobileNav && 
          !mobileNav.contains(e.target) && 
          mobileBtn && 
          !mobileBtn.contains(e.target)) {
        closeMenu()
      }
    }

    if (isOpen) {
      document.addEventListener('click', handleClickOutside)
    }

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [isOpen])

  return { isOpen, toggleMenu, closeMenu }
}

