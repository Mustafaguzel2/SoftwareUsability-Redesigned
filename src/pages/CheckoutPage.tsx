import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkoutSchema } from '../utils/validation';
import { useCartStore } from '../stores/cartStore';
import { useAuthStore } from '../stores/authStore';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatPrice, formatCreditCard, formatExpiryDate, formatCVV, getCreditCardType } from '../utils/formatters';
import type { z } from 'zod';

type CheckoutFormData = z.infer<typeof checkoutSchema>;

type CheckoutStep = 'info' | 'address' | 'payment' | 'review';

export const CheckoutPage = () => {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('info');
  const [paymentMethod, setPaymentMethod] = useState<'credit-card' | 'bank-transfer'>('credit-card');
  const [showBankTransferModal, setShowBankTransferModal] = useState(false);
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onChange',
    defaultValues: user
      ? {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          address: user.address,
        }
      : undefined,
  });

  const cardNumber = watch('cardNumber') || '';
  const expiryDate = watch('expiryDate') || '';
  const cvv = watch('cvv') || '';

  useEffect(() => {
    if (items.length === 0) {
      navigate('/sepet');
    }
    if (!isAuthenticated) {
      navigate('/giris');
    }
  }, [items.length, isAuthenticated, navigate]);

  // Format card number
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCreditCard(e.target.value);
    setValue('cardNumber', formatted, { shouldValidate: true });
  };

  // Format expiry date
  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setValue('expiryDate', formatted, { shouldValidate: true });
  };

  // Format CVV
  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCVV(e.target.value);
    setValue('cvv', formatted, { shouldValidate: true });
  };

  const cardType = cardNumber ? getCreditCardType(cardNumber) : 'unknown';

  const steps: { id: CheckoutStep; label: string }[] = [
    { id: 'info', label: 'Kişisel Bilgiler' },
    { id: 'address', label: 'Adres' },
    { id: 'payment', label: 'Ödeme' },
    { id: 'review', label: 'Özet' },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  const onSubmit = async (data: CheckoutFormData) => {
    if (paymentMethod === 'bank-transfer') {
      setShowBankTransferModal(true);
    } else {
      // Process credit card payment
      clearCart();
      navigate('/siparis-onay', { state: { orderData: data, paymentMethod } });
    }
  };

  const handleBankTransferConfirm = () => {
    clearCart();
    navigate('/siparis-onay', {
      state: { orderData: watch(), paymentMethod: 'bank-transfer', showBankTransferInstructions: true },
    });
  };

  if (items.length === 0) {
    return null;
  }

  const totalPrice = getTotalPrice();

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs
        items={[
          { label: 'Anasayfa', path: '/' },
          { label: 'Sepet', path: '/sepet' },
          { label: 'Ödeme' },
        ]}
      />

      <h1 className="text-2xl font-bold text-gray-900 mb-8">Ödeme</h1>

      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <button
                  onClick={() => {
                    // Allow going back to previous steps
                    if (index <= currentStepIndex) {
                      setCurrentStep(step.id);
                    }
                  }}
                  disabled={index > currentStepIndex}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    index < currentStepIndex
                      ? 'bg-primary-600 text-white'
                      : index === currentStepIndex
                      ? 'bg-primary-600 text-white ring-4 ring-primary-200'
                      : 'bg-gray-200 text-gray-600 cursor-not-allowed'
                  }`}
                >
                  {index < currentStepIndex ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </button>
                <span
                  className={`text-xs mt-2 text-center ${
                    index <= currentStepIndex ? 'text-gray-900 font-medium' : 'text-gray-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    index < currentStepIndex ? 'bg-primary-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Personal Info */}
          {currentStep === 'info' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Kişisel Bilgiler</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ad <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('firstName')}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.firstName
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-primary-500'
                    }`}
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Soyad <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('lastName')}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.lastName
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-primary-500'
                    }`}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-posta <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-primary-500'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-primary-500'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCurrentStep('address')}
                className="mt-6 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Devam Et
              </button>
            </div>
          )}

          {/* Step 2: Address */}
          {currentStep === 'address' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Teslimat Adresi</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adres Satırı <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('address.street')}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      errors.address?.street
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-primary-500'
                    }`}
                  />
                  {errors.address?.street && (
                    <p className="mt-1 text-sm text-red-600">{errors.address.street.message}</p>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Şehir <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('address.city')}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors.address?.city
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-gray-300 focus:ring-primary-500'
                      }`}
                    />
                    {errors.address?.city && (
                      <p className="mt-1 text-sm text-red-600">{errors.address.city.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      İlçe <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('address.district')}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors.address?.district
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-gray-300 focus:ring-primary-500'
                      }`}
                    />
                    {errors.address?.district && (
                      <p className="mt-1 text-sm text-red-600">{errors.address.district.message}</p>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Posta Kodu <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('address.postalCode')}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors.address?.postalCode
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-gray-300 focus:ring-primary-500'
                      }`}
                    />
                    {errors.address?.postalCode && (
                      <p className="mt-1 text-sm text-red-600">{errors.address.postalCode.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ülke <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('address.country')}
                      defaultValue="Türkiye"
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        errors.address?.country
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-gray-300 focus:ring-primary-500'
                      }`}
                    />
                    {errors.address?.country && (
                      <p className="mt-1 text-sm text-red-600">{errors.address.country.message}</p>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex space-x-4 mt-6">
                <button
                  type="button"
                  onClick={() => setCurrentStep('info')}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Geri
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep('payment')}
                  className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Devam Et
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {currentStep === 'payment' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Ödeme Yöntemi</h2>
              <div className="space-y-4">
                <div>
                  <label className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit-card"
                      checked={paymentMethod === 'credit-card'}
                      onChange={() => {
                        setPaymentMethod('credit-card');
                        setValue('paymentMethod', 'credit-card');
                      }}
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <span className="font-medium text-gray-900">Kredi Kartı</span>
                  </label>
                </div>

                {paymentMethod === 'credit-card' && (
                  <div className="ml-8 space-y-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Kart Numarası <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          {...register('cardNumber')}
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 pr-12 ${
                            errors.cardNumber
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-gray-300 focus:ring-primary-500'
                          }`}
                        />
                        {cardType !== 'unknown' && (
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            {cardType === 'visa' && <span className="text-2xl">💳</span>}
                            {cardType === 'mastercard' && <span className="text-2xl">💳</span>}
                            {cardType === 'amex' && <span className="text-2xl">💳</span>}
                          </div>
                        )}
                      </div>
                      {errors.cardNumber && (
                        <p className="mt-1 text-sm text-red-600">{errors.cardNumber.message}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Son Kullanma <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register('expiryDate')}
                          value={expiryDate}
                          onChange={handleExpiryDateChange}
                          placeholder="MM/YY"
                          maxLength={5}
                          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.expiryDate
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-gray-300 focus:ring-primary-500'
                          }`}
                        />
                        {errors.expiryDate && (
                          <p className="mt-1 text-sm text-red-600">{errors.expiryDate.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV <span className="text-red-500">*</span>
                        </label>
                        <input
                          {...register('cvv')}
                          value={cvv}
                          onChange={handleCVVChange}
                          placeholder="123"
                          maxLength={4}
                          type="password"
                          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.cvv
                              ? 'border-red-500 focus:ring-red-500'
                              : 'border-gray-300 focus:ring-primary-500'
                          }`}
                        />
                        {errors.cvv && (
                          <p className="mt-1 text-sm text-red-600">{errors.cvv.message}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Kart Üzerindeki İsim <span className="text-red-500">*</span>
                      </label>
                      <input
                        {...register('cardName')}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                          errors.cardName
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-gray-300 focus:ring-primary-500'
                        }`}
                      />
                      {errors.cardName && (
                        <p className="mt-1 text-sm text-red-600">{errors.cardName.message}</p>
                      )}
                    </div>
                  </div>
                )}

                <div>
                  <label className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank-transfer"
                      checked={paymentMethod === 'bank-transfer'}
                      onChange={() => {
                        setPaymentMethod('bank-transfer');
                        setValue('paymentMethod', 'bank-transfer');
                      }}
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <span className="font-medium text-gray-900">Banka Havalesi / EFT</span>
                  </label>
                </div>

                {paymentMethod === 'bank-transfer' && (
                  <div className="ml-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Önemli:</strong> Banka havalesi / EFT ile ödeme yaptıktan sonra, ödeme
                      onayı için ayrı bir e-posta göndermeniz gerekecektir. Siparişiniz onaylandıktan
                      sonra kargoya verilecektir.
                    </p>
                  </div>
                )}
              </div>
              <div className="flex space-x-4 mt-6">
                <button
                  type="button"
                  onClick={() => setCurrentStep('address')}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Geri
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep('review')}
                  className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Özeti Göster
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 'review' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Sipariş Özeti</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Kişisel Bilgiler</h3>
                  <p className="text-sm text-gray-600">
                    {watch('firstName')} {watch('lastName')}
                  </p>
                  <p className="text-sm text-gray-600">{watch('email')}</p>
                  <p className="text-sm text-gray-600">{watch('phone')}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Teslimat Adresi</h3>
                  <p className="text-sm text-gray-600">{watch('address.street')}</p>
                  <p className="text-sm text-gray-600">
                    {watch('address.district')}, {watch('address.city')} {watch('address.postalCode')}
                  </p>
                  <p className="text-sm text-gray-600">{watch('address.country')}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Ödeme Yöntemi</h3>
                  <p className="text-sm text-gray-600">
                    {paymentMethod === 'credit-card' ? 'Kredi Kartı' : 'Banka Havalesi / EFT'}
                  </p>
                </div>
              </div>
              <div className="flex space-x-4 mt-6">
                <button
                  type="button"
                  onClick={() => setCurrentStep('payment')}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Geri
                </button>
                <button
                  type="submit"
                  className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Siparişi Tamamla
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Sipariş Özeti</h2>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.product.name} x {item.quantity}
                  </span>
                  <span className="text-gray-900">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">Toplam:</span>
                  <span className="text-xl font-bold text-primary-600">{formatPrice(totalPrice)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Bank Transfer Instructions Modal */}
      {showBankTransferModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Banka Havalesi / EFT Talimatları</h2>
            <div className="space-y-4 mb-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800 font-semibold mb-2">⚠️ ÖNEMLİ: E-posta Gönderimi Gerekli</p>
                <p className="text-yellow-800 text-sm">
                  Banka havalesi / EFT işleminizi tamamladıktan sonra, ödeme dekontu ile birlikte{' '}
                  <strong>odeme@zuhalmuzik.com</strong> adresine e-posta göndermeniz gerekmektedir.
                </p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Hesap Bilgileri</h3>
                <div className="text-sm text-blue-800 space-y-1">
                  <p>
                    <strong>Banka:</strong> Zuhal Müzik A.Ş.
                  </p>
                  <p>
                    <strong>IBAN:</strong> TR00 0000 0000 0000 0000 0000 00
                  </p>
                  <p>
                    <strong>Açıklama:</strong> Sipariş No: #{Date.now().toString().slice(-6)}
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">E-posta İçeriği</h3>
                <p className="text-sm text-gray-700">
                  Lütfen e-posta içeriğinde şunları belirtin:
                </p>
                <ul className="text-sm text-gray-700 list-disc list-inside mt-2 space-y-1">
                  <li>Sipariş numarası</li>
                  <li>Adınız ve soyadınız</li>
                  <li>Ödeme tutarı</li>
                  <li>Ödeme dekontu (ekli dosya)</li>
                </ul>
              </div>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowBankTransferModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                İptal
              </button>
              <button
                onClick={handleBankTransferConfirm}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Anladım, Devam Et
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

