export function showNotification(message, type = 'success') {
  // Remove existing notification
  const existingNotification = document.querySelector('.notification')
  if (existingNotification) {
    existingNotification.remove()
  }
  
  // Create notification
  const notification = document.createElement('div')
  notification.className = `notification ${type}`
  notification.textContent = message
  
  // Style notification
  notification.style.position = 'fixed'
  notification.style.top = '20px'
  notification.style.right = '20px'
  notification.style.padding = '15px 20px'
  notification.style.borderRadius = '8px'
  notification.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)'
  notification.style.zIndex = '2000'
  notification.style.fontWeight = '500'
  notification.style.maxWidth = '300px'
  notification.style.animation = 'slideIn 0.3s ease'
  
  if (type === 'success') {
    notification.style.backgroundColor = '#d4edda'
    notification.style.color = '#155724'
    notification.style.borderLeft = '4px solid #155724'
  } else {
    notification.style.backgroundColor = '#f8d7da'
    notification.style.color = '#721c24'
    notification.style.borderLeft = '4px solid #721c24'
  }
  
  document.body.appendChild(notification)
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = 'slideOut 0.3s ease'
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove()
        }
      }, 300)
    }
  }, 5000)
  
  // Add animation keyframes if not already present
  if (!document.querySelector('#notification-animations')) {
    const animationStyle = document.createElement('style')
    animationStyle.id = 'notification-animations'
    animationStyle.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(100%);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(animationStyle)
  }
}

