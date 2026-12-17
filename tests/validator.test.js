const {
  isValidEmail,
  isStrongPassword,
  isValidPhone,
} = require('../src/validator');

describe('isValidEmail', () => {
  test('should return true when email format is valid', () => {
    // Arrange
    const email = 'dai@polije.ac.id';
    // Act
    const result = isValidEmail(email);
    // Assert
    expect(result).toBe(true);
  });

  test('should return false when email has no @', () => {
    // Arrange
    const email = 'daipolije.ac.id';
    // Act
    const result = isValidEmail(email);
    // Assert
    expect(result).toBe(false);
  });

  test('should return false when input is not a string', () => {
    // Arrange
    const email = null;
    // Act
    const result = isValidEmail(email);
    // Assert
    expect(result).toBe(false);
  });
});

describe('isStrongPassword', () => {
  test('should return true when password meets all rules', () => {
    // Arrange
    const password = 'Abcdefg1';
    // Act
    const result = isStrongPassword(password);
    // Assert
    expect(result).toBe(true);
  });

  test('should return false when password is shorter than 8 characters', () => {
    // Arrange
    const password = 'Abc1';
    // Act
    const result = isStrongPassword(password);
    // Assert
    expect(result).toBe(false);
  });

  test('should return false when password has no uppercase letter', () => {
    // Arrange
    const password = 'abcdefg1';
    // Act
    const result = isStrongPassword(password);
    // Assert
    expect(result).toBe(false);
  });

  test('should return false when password has no lowercase letter', () => {
    // Arrange
    const password = 'ABCDEFG1';
    // Act
    const result = isStrongPassword(password);
    // Assert
    expect(result).toBe(false);
  });

  test('should return false when password has no digit', () => {
    // Arrange
    const password = 'Abcdefgh';
    // Act
    const result = isStrongPassword(password);
    // Assert
    expect(result).toBe(false);
  });

  test('should return false when input is not a string', () => {
    // Arrange
    const password = 12345678;
    // Act
    const result = isStrongPassword(password);
    // Assert
    expect(result).toBe(false);
  });
});

describe('isValidPhone', () => {
  test('should return true when phone starts with 08', () => {
    // Arrange
    const phone = '081234567890';
    // Act
    const result = isValidPhone(phone);
    // Assert
    expect(result).toBe(true);
  });

  test('should return true when phone starts with +62', () => {
    // Arrange
    const phone = '+6281234567890';
    // Act
    const result = isValidPhone(phone);
    // Assert
    expect(result).toBe(true);
  });

  test('should return false when phone format is invalid', () => {
    // Arrange
    const phone = '12345';
    // Act
    const result = isValidPhone(phone);
    // Assert
    expect(result).toBe(false);
  });

  test('should return false when input is not a string', () => {
    // Arrange
    const phone = 81234567890;
    // Act
    const result = isValidPhone(phone);
    // Assert
    expect(result).toBe(false);
  });
});
