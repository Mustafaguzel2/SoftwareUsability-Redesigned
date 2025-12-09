export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatPhoneNumber = (value: string): string => {
  // Remove all non-digit characters
  const digits = value.replace(/\D/g, '');
  
  // Format as (XXX) XXX XX XX
  if (digits.length <= 3) {
    return digits;
  } else if (digits.length <= 6) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  } else if (digits.length <= 8) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)} ${digits.slice(6)}`;
  } else {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)} ${digits.slice(6, 8)} ${digits.slice(8, 10)}`;
  }
};

export const formatTCKimlikNo = (value: string): string => {
  // Remove all non-digit characters
  const digits = value.replace(/\D/g, '');
  // Limit to 11 digits
  return digits.slice(0, 11);
};

export const formatCreditCard = (value: string): string => {
  // Remove all non-digit characters
  const digits = value.replace(/\D/g, '');
  // Format as XXXX XXXX XXXX XXXX
  const parts = [];
  for (let i = 0; i < digits.length; i += 4) {
    parts.push(digits.slice(i, i + 4));
  }
  return parts.join(' ').slice(0, 19); // Max 16 digits + 3 spaces
};

export const getCreditCardType = (cardNumber: string): 'visa' | 'mastercard' | 'amex' | 'unknown' => {
  const digits = cardNumber.replace(/\D/g, '');
  
  if (digits.startsWith('4')) {
    return 'visa';
  } else if (digits.startsWith('5') || digits.startsWith('2')) {
    return 'mastercard';
  } else if (digits.startsWith('3')) {
    return 'amex';
  }
  
  return 'unknown';
};

export const formatExpiryDate = (value: string): string => {
  // Remove all non-digit characters
  const digits = value.replace(/\D/g, '');
  
  if (digits.length <= 2) {
    return digits;
  } else {
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
  }
};

export const formatCVV = (value: string): string => {
  // Remove all non-digit characters and limit to 3-4 digits
  const digits = value.replace(/\D/g, '');
  return digits.slice(0, 4);
};

