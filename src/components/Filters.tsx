import { useState } from 'react';
import { useProductStore } from '../stores/productStore';

interface FiltersProps {
  brands: string[];
  brandSearch: string;
  onBrandSearchChange: (value: string) => void;
}

export const Filters = ({ brands, brandSearch, onBrandSearchChange }: FiltersProps) => {
  const { selectedBrand, setSelectedBrand, filters, setFilters } = useProductStore();
  const [showMoreBrands, setShowMoreBrands] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['brands', 'price', 'stock'])
  );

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

  const displayedBrands = showMoreBrands ? brands : brands.slice(0, 10);

  return (
    <div className="space-y-4">
      {/* Brand Filter - Searchable */}
      <div>
        <button
          onClick={() => toggleSection('brands')}
          className="w-full flex items-center justify-between text-left font-semibold text-gray-900 mb-3"
        >
          <span>Marka</span>
          <svg
            className={`w-5 h-5 transition-transform ${
              expandedSections.has('brands') ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {expandedSections.has('brands') && (
          <div className="space-y-2">
            <input
              type="text"
              value={brandSearch}
              onChange={(e) => onBrandSearchChange(e.target.value)}
              placeholder="Marka ara..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <div className="max-h-64 overflow-y-auto space-y-2">
              {displayedBrands.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                >
                  <input
                    type="radio"
                    name="brand"
                    checked={selectedBrand === brand}
                    onChange={() => setSelectedBrand(selectedBrand === brand ? null : brand)}
                    className="text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">{brand}</span>
                </label>
              ))}
              {brands.length > 10 && (
                <button
                  onClick={() => setShowMoreBrands(!showMoreBrands)}
                  className="w-full text-sm text-primary-600 hover:text-primary-700 py-2"
                >
                  {showMoreBrands ? 'Daha Az Göster' : `Daha Fazla Göster (${brands.length - 10} marka)`}
                </button>
              )}
              {selectedBrand && (
                <button
                  onClick={() => setSelectedBrand(null)}
                  className="w-full text-sm text-red-600 hover:text-red-700 py-2"
                >
                  Filtreyi Temizle
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Price Range Filter */}
      <div>
        <button
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between text-left font-semibold text-gray-900 mb-3"
        >
          <span>Fiyat Aralığı</span>
          <svg
            className={`w-5 h-5 transition-transform ${
              expandedSections.has('price') ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {expandedSections.has('price') && (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                onChange={(e) => {
                  const min = parseInt(e.target.value) || 0;
                  const max = filters.priceRange?.[1] || 50000;
                  setFilters({ priceRange: [min, max] });
                }}
              />
              <span className="text-gray-500">-</span>
              <input
                type="number"
                placeholder="Max"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                onChange={(e) => {
                  const min = filters.priceRange?.[0] || 0;
                  const max = parseInt(e.target.value) || 50000;
                  setFilters({ priceRange: [min, max] });
                }}
              />
            </div>
            {filters.priceRange && (
              <button
                onClick={() => setFilters({ priceRange: null })}
                className="w-full text-sm text-red-600 hover:text-red-700 py-2"
              >
                Filtreyi Temizle
              </button>
            )}
          </div>
        )}
      </div>

      {/* Stock Filter */}
      <div>
        <button
          onClick={() => toggleSection('stock')}
          className="w-full flex items-center justify-between text-left font-semibold text-gray-900 mb-3"
        >
          <span>Stok Durumu</span>
          <svg
            className={`w-5 h-5 transition-transform ${
              expandedSections.has('stock') ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {expandedSections.has('stock') && (
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
              <input
                type="radio"
                name="stock"
                checked={filters.inStock === null}
                onChange={() => setFilters({ inStock: null })}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Tümü</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
              <input
                type="radio"
                name="stock"
                checked={filters.inStock === true}
                onChange={() => setFilters({ inStock: true })}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Stokta Var</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
              <input
                type="radio"
                name="stock"
                checked={filters.inStock === false}
                onChange={() => setFilters({ inStock: false })}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Stokta Yok</span>
            </label>
          </div>
        )}
      </div>
    </div>
  );
};

