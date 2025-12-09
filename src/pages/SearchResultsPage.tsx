import { useEffect, useState, useMemo } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import { useProductStore } from '../stores/productStore';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Filters } from '../components/Filters';
import categoriesData from '../data/categories.json';
import brandsData from '../data/brands.json';

export const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const { slug } = useParams();
  const [showFilters, setShowFilters] = useState(true);
  const [brandSearch, setBrandSearch] = useState('');
  
  const { setSearchQuery, setSelectedCategory, setSelectedSubCategory, setSelectedBrand, getFilteredProducts } = useProductStore();
  const products = getFilteredProducts();

  const searchQuery = searchParams.get('q') || '';

  useEffect(() => {
    if (searchQuery) {
      setSearchQuery(searchQuery);
      setSelectedCategory(null);
      setSelectedSubCategory(null);
      setSelectedBrand(null);
    } else if (slug) {
      // Find category or subcategory by slug
      const category = categoriesData.find((cat) => cat.slug === slug);
      const subCategory = categoriesData
        .flatMap((cat) => cat.subCategories.map((sub) => ({ ...sub, parentId: cat.id })))
        .find((sub) => sub.slug === slug);
      
      if (category) {
        // Main category selected
        setSelectedCategory(category.id);
        setSelectedSubCategory(null);
        setSearchQuery('');
      } else if (subCategory) {
        // Subcategory selected - filter by specific subcategory
        setSelectedCategory(subCategory.parentId);
        setSelectedSubCategory(subCategory.id);
        setSearchQuery('');
      }
    }
  }, [searchQuery, slug, setSearchQuery, setSelectedCategory, setSelectedSubCategory, setSelectedBrand]);

  const filteredBrands = useMemo(() => {
    if (!brandSearch) return brandsData;
    return brandsData.filter((brand) =>
      brand.toLowerCase().includes(brandSearch.toLowerCase())
    );
  }, [brandSearch]);

  const categoryName = useMemo(() => {
    if (slug) {
      const category = categoriesData.find((cat) => cat.slug === slug);
      if (category) return category.name;
      const subCategory = categoriesData
        .flatMap((cat) => cat.subCategories)
        .find((sub) => sub.slug === slug);
      if (subCategory) return subCategory.name;
    }
    return null;
  }, [slug]);

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumbs
        items={[
          { label: 'Anasayfa', path: '/' },
          { label: searchQuery ? `Arama: ${searchQuery}` : categoryName || 'Ürünler' },
        ]}
      />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside
          className={`lg:w-64 ${
            showFilters ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="bg-white rounded-lg shadow-md p-4 sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Filtreler</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="lg:hidden text-gray-500 hover:text-gray-700"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <Filters
              brands={filteredBrands}
              brandSearch={brandSearch}
              onBrandSearchChange={setBrandSearch}
            />
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {searchQuery
                  ? `"${searchQuery}" için sonuçlar`
                  : categoryName || 'Tüm Ürünler'}
              </h1>
              <p className="text-gray-600 mt-1">{products.length} ürün bulundu</p>
            </div>
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Filtreler
            </button>
          </div>

          {products.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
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
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Ürün bulunamadı
              </h3>
              <p className="text-gray-600">
                Aradığınız kriterlere uygun ürün bulunamadı. Lütfen farklı bir arama deneyin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

