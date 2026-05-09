import { useEffect } from 'react'

export function useScrollAnimation() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.feature-card, .product-card, .testimonial-card, .team-member, .menu-category')
    
    revealElements.forEach(el => {
      el.classList.add('reveal')
    })

    const isElementInViewport = (el) => {
      const rect = el.getBoundingClientRect()
      return rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8
    }

    const handleScrollAnimation = () => {
      revealElements.forEach(el => {
        if (isElementInViewport(el)) {
          el.classList.add('active')
        }
      })
    }

    window.addEventListener('scroll', handleScrollAnimation)
    handleScrollAnimation()

    return () => {
      window.removeEventListener('scroll', handleScrollAnimation)
    }
  }, [])
}

