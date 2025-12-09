import { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const OrderConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state?.orderData;
  const paymentMethod = location.state?.paymentMethod;
  const showBankTransferInstructions = location.state?.showBankTransferInstructions;

  useEffect(() => {
    if (!orderData) {
      navigate('/');
    }
  }, [orderData, navigate]);

  if (!orderData) {
    return null;
  }

  const orderNumber = Date.now().toString().slice(-8);

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs
        items={[
          { label: 'Anasayfa', path: '/' },
          { label: 'Sipariş Onayı' },
        ]}
      />

      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8 text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Siparişiniz Alındı!</h1>
          <p className="text-gray-600 mb-4">
            Sipariş numaranız: <span className="font-semibold text-primary-600">#{orderNumber}</span>
          </p>
          <p className="text-gray-600">
            Siparişinizle ilgili tüm bilgileri e-posta adresinize gönderdik.
          </p>
        </div>

        {/* Bank Transfer Instructions - Highlighted */}
        {showBankTransferInstructions && (
          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6 mb-8">
            <div className="flex items-start space-x-3 mb-4">
              <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <h2 className="text-xl font-bold text-yellow-900 mb-2">
                  Ödeme Onayı İçin E-posta Gönderin
                </h2>
                <p className="text-yellow-800 mb-4">
                  Banka havalesi / EFT işleminizi tamamladıktan sonra, aşağıdaki bilgileri içeren bir e-posta göndermeniz gerekmektedir:
                </p>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <p className="text-sm text-gray-700 mb-2">
                    <strong>E-posta Adresi:</strong> odeme@zuhalmuzik.com
                  </p>
                  <p className="text-sm text-gray-700 mb-2">
                    <strong>Konu:</strong> Sipariş Ödemesi - #{orderNumber}
                  </p>
                  <div className="text-sm text-gray-700">
                    <strong>E-posta İçeriğinde Belirtmeniz Gerekenler:</strong>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                      <li>Sipariş numarası: #{orderNumber}</li>
                      <li>Adınız ve soyadınız: {orderData.firstName} {orderData.lastName}</li>
                      <li>Ödeme tutarı</li>
                      <li>Ödeme dekontu (ekli dosya olarak)</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>Hesap Bilgileri:</strong>
                  </p>
                  <p className="text-sm text-blue-800 mt-1">
                    IBAN: TR00 0000 0000 0000 0000 0000 00
                  </p>
                  <p className="text-sm text-blue-800">
                    Açıklama: Sipariş No: #{orderNumber}
                  </p>
                </div>
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800 font-semibold">
                    ⚠️ Siparişiniz, e-posta göndermeniz ve ödemenizin onaylanmasından sonra hazırlanacaktır.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Order Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Sipariş Detayları</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Teslimat Adresi</h3>
              <p className="text-sm text-gray-600">{orderData.address?.street}</p>
              <p className="text-sm text-gray-600">
                {orderData.address?.district}, {orderData.address?.city} {orderData.address?.postalCode}
              </p>
              <p className="text-sm text-gray-600">{orderData.address?.country}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">İletişim Bilgileri</h3>
              <p className="text-sm text-gray-600">{orderData.email}</p>
              <p className="text-sm text-gray-600">{orderData.phone}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Ödeme Yöntemi</h3>
              <p className="text-sm text-gray-600">
                {paymentMethod === 'credit-card' ? 'Kredi Kartı' : 'Banka Havalesi / EFT'}
              </p>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Sıradaki Adımlar</h2>
          <div className="space-y-3">
            {paymentMethod === 'bank-transfer' ? (
              <>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    1
                  </div>
                  <p className="text-sm text-gray-700 pt-0.5">
                    Banka havalesi / EFT işleminizi tamamlayın (hesap bilgileri yukarıda)
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    2
                  </div>
                  <p className="text-sm text-gray-700 pt-0.5">
                    Ödeme dekontu ile birlikte odeme@zuhalmuzik.com adresine e-posta gönderin
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    3
                  </div>
                  <p className="text-sm text-gray-700 pt-0.5">
                    Ödeme onaylandıktan sonra siparişiniz hazırlanacak ve kargoya verilecektir
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    1
                  </div>
                  <p className="text-sm text-gray-700 pt-0.5">
                    Siparişiniz hazırlanacak ve kargoya verilecektir
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    2
                  </div>
                  <p className="text-sm text-gray-700 pt-0.5">
                    Kargo takip numaranızı e-posta adresinize göndereceğiz
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    3
                  </div>
                  <p className="text-sm text-gray-700 pt-0.5">
                    Ürününüz 2-3 iş günü içinde adresinize teslim edilecektir
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors text-center font-semibold"
          >
            Alışverişe Devam Et
          </Link>
          <Link
            to="/profil"
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors text-center font-semibold"
          >
            Hesabıma Git
          </Link>
        </div>
      </div>
    </div>
  );
};

