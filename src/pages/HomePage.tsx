import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Carousel } from '../components/Carousel';
import { ProductCard } from '../components/ProductCard';
import { useProductStore } from '../stores/productStore';

export const HomePage = () => {
  const { products } = useProductStore();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['featured', 'bestsellers']));

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  const carouselItems = [
    {
      id: '1',
      title: 'Yeni Koleksiyon 2025',
      description: 'En son çıkan profesyonel müzik aletlerini keşfedin - %30\'a varan indirimler!',
      image: '/images/carousel-1.jpg',
      link: '/kategori/gitarlar',
    },
    {
      id: '2',
      title: 'Black Friday Fırsatları',
      description: 'Tüm kategorilerde özel indirimler - Sınırlı stok!',
      image: '/images/carousel-2.jpg',
      link: '/arama?q=indirim',
    },
    {
      id: '3',
      title: 'Profesyonel Stüdyo Ekipmanları',
      description: 'Profesyonel müzisyenler ve prodüktörler için özel ürünler',
      image: '/images/carousel-3.jpg',
      link: '/kategori/studi-ekipmanlari',
    },
    {
      id: '4',
      title: 'Başlangıç Paketleri',
      description: 'Müziğe yeni başlayanlar için özel hazırlanmış paketler',
      image: '/images/carousel-4.jpg',
      link: '/arama?q=baslangic',
    },
  ];

  const featuredProducts = products.filter(p => p.originalPrice && p.originalPrice > p.price).slice(0, 8);
  const bestSellers = products.sort((a, b) => (b.reviews * b.rating) - (a.reviews * a.rating)).slice(0, 8);
  const newProducts = products.slice().reverse().slice(0, 8);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Carousel - Fixed slow speed (6 seconds) */}
      <div className="mb-12">
        <Carousel items={carouselItems} autoPlayInterval={6000} />
      </div>

      {/* Featured Products Section - Collapsible */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Haftanın Fırsatları</h2>
          <button
            onClick={() => toggleSection('featured')}
            className="text-primary-600 hover:text-primary-700 flex items-center space-x-1"
          >
            <span>{expandedSections.has('featured') ? 'Gizle' : 'Göster'}</span>
            <svg
              className={`w-5 h-5 transition-transform ${
                expandedSections.has('featured') ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        {expandedSections.has('featured') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Best Sellers Section - Collapsible */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">En Çok Satanlar</h2>
          <button
            onClick={() => toggleSection('bestsellers')}
            className="text-primary-600 hover:text-primary-700 flex items-center space-x-1"
          >
            <span>{expandedSections.has('bestsellers') ? 'Gizle' : 'Göster'}</span>
            <svg
              className={`w-5 h-5 transition-transform ${
                expandedSections.has('bestsellers') ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        {expandedSections.has('bestsellers') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* New Products Section - Collapsible */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Yeni Ürünler</h2>
          <button
            onClick={() => toggleSection('new')}
            className="text-primary-600 hover:text-primary-700 flex items-center space-x-1"
          >
            <span>{expandedSections.has('new') ? 'Gizle' : 'Göster'}</span>
            <svg
              className={`w-5 h-5 transition-transform ${
                expandedSections.has('new') ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        {expandedSections.has('new') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Categories Quick Links */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Kategoriler</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/kategori/gitarlar"
            className="bg-primary-50 hover:bg-primary-100 p-6 rounded-lg text-center transition-colors"
          >
            <div className="text-3xl mb-2">🎸</div>
            <h3 className="font-semibold text-gray-900">Gitarlar</h3>
          </Link>
          <Link
            to="/kategori/piyanolar"
            className="bg-primary-50 hover:bg-primary-100 p-6 rounded-lg text-center transition-colors"
          >
            <div className="text-3xl mb-2">🎹</div>
            <h3 className="font-semibold text-gray-900">Piyanolar</h3>
          </Link>
          <Link
            to="/kategori/davullar"
            className="bg-primary-50 hover:bg-primary-100 p-6 rounded-lg text-center transition-colors"
          >
            <div className="text-3xl mb-2">🥁</div>
            <h3 className="font-semibold text-gray-900">Davullar</h3>
          </Link>
          <Link
            to="/kategori/viyolinler"
            className="bg-primary-50 hover:bg-primary-100 p-6 rounded-lg text-center transition-colors"
          >
            <div className="text-3xl mb-2">🎻</div>
            <h3 className="font-semibold text-gray-900">Viyolinler</h3>
          </Link>
        </div>
      </section>
    </div>
  );
};

