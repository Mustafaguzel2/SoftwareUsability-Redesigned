import { z } from 'zod';

export const emailSchema = z.string().email('Geçerli bir e-posta adresi giriniz');

export const phoneSchema = z
  .string()
  .min(10, 'Telefon numarası en az 10 haneli olmalıdır')
  .regex(/^\(\d{3}\) \d{3} \d{2} \d{2}$/, 'Telefon numarası formatı: (XXX) XXX XX XX');

export const tcKimlikNoSchema = z
  .string()
  .length(11, 'T.C. Kimlik No 11 haneli olmalıdır')
  .regex(/^\d{11}$/, 'T.C. Kimlik No sadece rakamlardan oluşmalıdır');

export const creditCardSchema = z
  .string()
  .min(16, 'Kart numarası 16 haneli olmalıdır')
  .regex(/^\d{16}$/, 'Geçerli bir kart numarası giriniz');

export const expiryDateSchema = z
  .string()
  .regex(/^\d{2}\/\d{2}$/, 'Son kullanma tarihi formatı: MM/YY')
  .refine(
    (date) => {
      const [month, year] = date.split('/');
      const expDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
      return expDate > new Date();
    },
    { message: 'Kartın son kullanma tarihi geçmiş olamaz' }
  );

export const cvvSchema = z
  .string()
  .min(3, 'CVV en az 3 haneli olmalıdır')
  .max(4, 'CVV en fazla 4 haneli olmalıdır')
  .regex(/^\d+$/, 'CVV sadece rakamlardan oluşmalıdır');

export const registrationSchema = z.object({
  email: emailSchema,
  password: z.string().min(8, 'Şifre en az 8 karakter olmalıdır'),
  confirmPassword: z.string(),
  firstName: z.string().min(2, 'Ad en az 2 karakter olmalıdır'),
  lastName: z.string().min(2, 'Soyad en az 2 karakter olmalıdır'),
  phone: phoneSchema,
  tcKimlikNo: tcKimlikNoSchema.optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Şifreler eşleşmiyor',
  path: ['confirmPassword'],
});

export const profileUpdateSchema = z.object({
  email: emailSchema,
  firstName: z.string().min(2, 'Ad en az 2 karakter olmalıdır'),
  lastName: z.string().min(2, 'Soyad en az 2 karakter olmalıdır'),
  phone: phoneSchema,
  tcKimlikNo: tcKimlikNoSchema.optional(),
});

export const addressSchema = z.object({
  street: z.string().min(5, 'Adres satırı en az 5 karakter olmalıdır'),
  city: z.string().min(2, 'Şehir en az 2 karakter olmalıdır'),
  district: z.string().min(2, 'İlçe en az 2 karakter olmalıdır'),
  postalCode: z.string().regex(/^\d{5}$/, 'Posta kodu 5 haneli olmalıdır'),
  country: z.string().min(2, 'Ülke en az 2 karakter olmalıdır'),
});

export const checkoutSchema = z.object({
  firstName: z.string().min(2, 'Ad en az 2 karakter olmalıdır'),
  lastName: z.string().min(2, 'Soyad en az 2 karakter olmalıdır'),
  email: emailSchema,
  phone: phoneSchema,
  address: addressSchema,
  paymentMethod: z.enum(['credit-card', 'bank-transfer']),
  cardNumber: z.string().optional(),
  expiryDate: z.string().optional(),
  cvv: z.string().optional(),
  cardName: z.string().optional(),
}).refine((data) => {
  if (data.paymentMethod === 'credit-card') {
    return data.cardNumber && data.expiryDate && data.cvv && data.cardName;
  }
  return true;
}, {
  message: 'Kredi kartı bilgileri eksik',
  path: ['cardNumber'],
});

