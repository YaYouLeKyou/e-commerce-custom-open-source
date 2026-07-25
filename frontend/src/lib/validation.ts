/**
 * Security utilities for input validation and sanitization
 */

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Postal code validation (French format)
const POSTAL_CODE_REGEX = /^[0-9]{5}$/;

// Phone number validation (French format)
const PHONE_REGEX = /^(?:(?:\+33|0)[1-9](?:[0-9]{2}){4})$/;

/**
 * Validates an email address
 */
export function validateEmail(email: string): { valid: boolean; error?: string } {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Email is required' };
  }
  
  const trimmed = email.trim().toLowerCase();
  
  if (trimmed.length > 254) {
    return { valid: false, error: 'Email is too long' };
  }
  
  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Invalid email format' };
  }
  
  return { valid: true };
}

/**
 * Validates a postal code (French format)
 */
export function validatePostalCode(postalCode: string): { valid: boolean; error?: string } {
  if (!postalCode || typeof postalCode !== 'string') {
    return { valid: false, error: 'Postal code is required' };
  }
  
  const trimmed = postalCode.trim();
  
  if (!POSTAL_CODE_REGEX.test(trimmed)) {
    return { valid: false, error: 'Invalid postal code format (5 digits required)' };
  }
  
  return { valid: true };
}

/**
 * Validates a phone number
 */
export function validatePhone(phone: string): { valid: boolean; error?: string } {
  if (!phone || typeof phone !== 'string') {
    return { valid: false, error: 'Phone number is required' };
  }
  
  const cleaned = phone.replace(/\s/g, '');
  
  if (!PHONE_REGEX.test(cleaned)) {
    return { valid: false, error: 'Invalid phone number format' };
  }
  
  return { valid: true };
}

/**
 * Sanitizes a string by removing HTML tags and special characters
 */
export function sanitizeString(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove < and > to prevent XSS
    .replace(/[&]/g, '&') // Escape &
    .replace(/["]/g, '"') // Escape "
    .replace(/[']/g, '&#39;') // Escape '
    .slice(0, 1000); // Limit length
}

/**
 * Validates and sanitizes address data
 */
export function validateAddress(data: {
  first_name?: string;
  last_name?: string;
  email?: string;
  address?: string;
  city?: string;
  postal_code?: string;
  country_code?: string;
}): { valid: boolean; errors?: Record<string, string>; sanitized?: Record<string, string> } {
  const errors: Record<string, string> = {};
  
  // Validate first name
  const firstName = sanitizeString(data.first_name || '');
  if (!firstName || firstName.length < 2) {
    errors.first_name = 'First name must be at least 2 characters';
  }
  
  // Validate last name
  const lastName = sanitizeString(data.last_name || '');
  if (!lastName || lastName.length < 2) {
    errors.last_name = 'Last name must be at least 2 characters';
  }
  
  // Validate email
  const emailValue = data.email || '';
  const emailValidation = validateEmail(emailValue);
  if (!emailValidation.valid) {
    errors.email = emailValidation.error;
  }
  
  // Validate address
  const address = sanitizeString(data.address || '');
  if (!address || address.length < 5) {
    errors.address = 'Address must be at least 5 characters';
  }
  
  // Validate city
  const city = sanitizeString(data.city || '');
  if (!city || city.length < 2) {
    errors.city = 'City must be at least 2 characters';
  }
  
  // Validate postal code
  const postalValue = data.postal_code || '';
  const postalValidation = validatePostalCode(postalValue);
  if (!postalValidation.valid) {
    errors.postal_code = postalValidation.error;
  }
  
  // Validate country code
  const countryCode = sanitizeString(data.country_code || '').toUpperCase();
  if (!countryCode || countryCode.length !== 2) {
    errors.country_code = 'Invalid country code (2 letters required)';
  }
  
  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }
  
  return {
    valid: true,
    sanitized: {
      first_name: firstName,
      last_name: lastName,
      email: emailValue.trim().toLowerCase() || '',
      address: address || '',
      city: city || '',
      postal_code: postalValue.trim() || '',
      country_code: countryCode || '',
    }
  };
}

/**
 * Validates a quantity parameter
 */
export function validateQuantity(quantity: unknown): { valid: boolean; value?: number; error?: string } {
  const str = typeof quantity === 'string' ? quantity : String(quantity);
  const num = parseInt(str, 10);
  
  if (isNaN(num)) {
    return { valid: false, error: 'Quantity must be a number' };
  }
  
  if (num < 0) {
    return { valid: false, error: 'Quantity cannot be negative' };
  }
  
  if (num > 99) {
    return { valid: false, error: 'Quantity cannot exceed 99' };
  }
  
  return { valid: true, value: num };
}

/**
 * Validates a variant ID
 */
export function validateVariantId(variantId: string): { valid: boolean; error?: string } {
  if (!variantId || typeof variantId !== 'string') {
    return { valid: false, error: 'Variant ID is required' };
  }
  
  // Medusa variant IDs are typically UUIDs or alphanumeric
  const trimmed = variantId.trim();
  
  if (trimmed.length < 1 || trimmed.length > 100) {
    return { valid: false, error: 'Invalid variant ID length' };
  }
  
  // Check for potentially malicious characters
  if (/[<>]/.test(trimmed)) {
    return { valid: false, error: 'Invalid variant ID format' };
  }
  
  return { valid: true };
}

/**
 * Validates a shipping method ID
 */
export function validateShippingMethodId(shippingMethodId: string): { valid: boolean; error?: string } {
  if (!shippingMethodId || typeof shippingMethodId !== 'string') {
    return { valid: false, error: 'Shipping method ID is required' };
  }
  
  const trimmed = shippingMethodId.trim();
  
  if (trimmed.length < 1 || trimmed.length > 100) {
    return { valid: false, error: 'Invalid shipping method ID length' };
  }
  
  if (/[<>]/.test(trimmed)) {
    return { valid: false, error: 'Invalid shipping method ID format' };
  }
  
  return { valid: true };
}