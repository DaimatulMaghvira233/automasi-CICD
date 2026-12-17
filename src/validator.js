function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isStrongPassword(password) {
  if (typeof password !== 'string') {
    return false;
  }
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password)
  );
}

function isValidPhone(phone) {
  return (
    typeof phone === 'string' && /^(\+62|62|0)8[1-9][0-9]{6,10}$/.test(phone)
  );
}

module.exports = { isValidEmail, isStrongPassword, isValidPhone };
