export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export function isValidPhone(phone) {
  const re = /^[\+]?[0-9\s\-\(\)]+$/
  return re.test(phone)
}

