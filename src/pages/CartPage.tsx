import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../stores/cartStore';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatPrice } from '../utils/formatters';

export const CartPage = () => {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();
  const [showRemoveConfirm, setShowRemoveConfirm] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    const item = items.find((item) => item.product.id === productId);
    if (item && newQuantity >= item.product.minQuantity && newQuantity <= item.product.stockQuantity) {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId: string) => {
    removeItem(productId);
    setShowRemoveConfirm(null);
  };

  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Anasayfa', path: '/' }, { label: 'Sepet' }]} />
        <div className="bg-white rounded-lg shadow-md p-12 text-center max-w-2xl mx-auto">
          <svg
            className="w-16 h-16 text-gray-400 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Sepetiniz boş</h2>
          <p className="text-gray-600 mb-6">
            Sepetinize henüz ürün eklenmemiş. Alışverişe başlamak için ürünleri keşfedin.
          </p>
          <Link
            to="/"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Alışverişe Başla
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Anasayfa', path: '/' }, { label: 'Sepet' }]} />

      <h1 className="text-2xl font-bold text-gray-900 mb-6">Sepetim ({items.length} ürün)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const canDecrease = item.quantity > item.product.minQuantity;
            const canIncrease = item.quantity < item.product.stockQuantity;

            return (
              <div key={item.product.id} className="bg-white rounded-lg shadow-md p-4">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Product Image */}
                  <Link
                    to={`/urun/${item.product.slug}`}
                    className="w-full md:w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0"
                  >
                    <span className="text-gray-400 text-sm">Görsel</span>
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/urun/${item.product.slug}`}
                      className="hover:text-primary-600 transition-colors"
                    >
                      <h3 className="font-semibold text-gray-900 mb-1">{item.product.name}</h3>
                      <p className="text-sm text-gray-500 mb-2">{item.product.brand}</p>
                    </Link>

                    {/* Minimum Quantity Warning */}
                    {item.quantity === item.product.minQuantity && (
                      <div className="mb-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                        <span className="font-medium">Minimum sipariş: {item.product.minQuantity} adet</span>
                      </div>
                    )}

                    {/* Quantity Selector - Optimistic UI */}
                    <div className="flex items-center space-x-4 mb-2">
                      <label className="text-sm font-medium text-gray-700">Miktar:</label>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                          disabled={!canDecrease}
                          className="w-8 h-8 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                          title={!canDecrease ? `Minimum ${item.product.minQuantity} adet` : 'Azalt'}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => {
                            const newQuantity = parseInt(e.target.value) || item.product.minQuantity;
                            handleQuantityChange(item.product.id, newQuantity);
                          }}
                          min={item.product.minQuantity}
                          max={item.product.stockQuantity}
                          className="w-16 px-2 py-1 border border-gray-300 rounded-lg text-center text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                          disabled={!canIncrease}
                          className="w-8 h-8 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                          title={!canIncrease ? `Maksimum ${item.product.stockQuantity} adet` : 'Artır'}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                      <span className="text-sm text-gray-500">
                        (Min: {item.product.minQuantity}, Max: {item.product.stockQuantity})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-primary-600">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="text-sm text-gray-500 ml-2">
                            ({formatPrice(item.product.price)} / adet)
                          </span>
                        )}
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => setShowRemoveConfirm(item.product.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors"
                      >
                        Kaldır
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Confirmation */}
                {showRemoveConfirm === item.product.id && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800 mb-2">
                      Bu ürünü sepetten kaldırmak istediğinizden emin misiniz?
                    </p>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleRemoveItem(item.product.id)}
                        className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                      >
                        Evet, Kaldır
                      </button>
                      <button
                        onClick={() => setShowRemoveConfirm(null)}
                        className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors"
                      >
                        İptal
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Clear Cart */}
          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors"
          >
            Sepeti Temizle
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Sipariş Özeti</h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Ara Toplam:</span>
                <span className="text-gray-900">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Kargo:</span>
                <span className="text-gray-900">Ücretsiz</span>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-900">Toplam:</span>
                  <span className="text-xl font-bold text-primary-600">{formatPrice(totalPrice)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/odeme')}
              className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold mb-3"
            >
              Ödemeye Geç
            </button>

            <Link
              to="/"
              className="block text-center text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors"
            >
              Alışverişe Devam Et
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

