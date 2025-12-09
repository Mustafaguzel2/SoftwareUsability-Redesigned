import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../stores/cartStore';
import { useAuthStore } from '../stores/authStore';
import { SearchBar } from './SearchBar';
import categoriesData from '../data/categories.json';

export const Header = () => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [dropdownPosition, setDropdownPosition] = useState<{ left: number; top: number } | null>(null);
  const categoryRefs = useRef<Record<string, HTMLElement | null>>({});
  const { getTotalItems } = useCartStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();
  const cartItemsCount = getTotalItems();

  const toggleCategory = (categoryId: string, e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        // Only expand one category at a time
        newSet.clear();
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  const handleCategoryClick = (categorySlug: string) => {
    if (expandedCategories.size === 0) {
      // If no category is expanded, navigate to category page
      navigate(`/kategori/${categorySlug}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Update dropdown position when category is hovered or expanded
  useEffect(() => {
    const updateDropdownPosition = () => {
      const activeCategoryId = hoveredCategory || Array.from(expandedCategories)[0];
      if (activeCategoryId && categoryRefs.current[activeCategoryId]) {
        const element = categoryRefs.current[activeCategoryId];
        if (element) {
          const rect = element.getBoundingClientRect();
          // Fixed positioning is relative to viewport, so use rect.bottom directly
          setDropdownPosition({
            left: rect.left,
            top: rect.bottom, // No need to add scrollY for fixed positioning
          });
        }
      } else {
        setDropdownPosition(null);
      }
    };

    updateDropdownPosition();
    const handleScroll = () => updateDropdownPosition();
    const handleResize = () => updateDropdownPosition();
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [hoveredCategory, expandedCategories]);

  const activeCategory = hoveredCategory || Array.from(expandedCategories)[0];
  const activeCategoryData = activeCategory ? categoriesData.find(cat => cat.id === activeCategory) : null;

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 relative">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary-600">Zuhal Müzik</div>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:block flex-1 max-w-2xl mx-8">
            <SearchBar />
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profil"
                  className="text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <div className="flex items-center space-x-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="hidden sm:inline">{user?.firstName}</span>
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Çıkış
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/giris"
                  className="text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Giriş Yap
                </Link>
                <Link
                  to="/kayit"
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Üye Ol
                </Link>
              </>
            )}

            <Link
              to="/sepet"
              className="relative text-gray-700 hover:text-primary-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <SearchBar />
        </div>

        {/* Navigation */}
        <nav className="border-t border-gray-200 relative">
          <ul className="flex items-center space-x-6 overflow-x-auto overflow-y-visible">
            <li>
              <Link
                to="/"
                className="block py-4 px-2 text-gray-700 hover:text-primary-600 transition-colors whitespace-nowrap"
              >
                Anasayfa
              </Link>
            </li>
            {categoriesData.map((category) => (
              <li
                key={category.id}
                ref={(el) => {
                  categoryRefs.current[category.id] = el;
                }}
                className="relative z-50"
                onMouseEnter={() => {
                  // On desktop, show menu on hover
                  setHoveredCategory(category.id);
                }}
                onMouseLeave={(e) => {
                  // Only hide if mouse leaves both the button and dropdown
                  const relatedTarget = e.relatedTarget as HTMLElement;
                  if (relatedTarget && !e.currentTarget.contains(relatedTarget)) {
                    // Check if mouse is moving to dropdown
                    const dropdownElement = document.querySelector(`[data-dropdown-for="${category.id}"]`);
                    if (!dropdownElement?.contains(relatedTarget)) {
                      if (!expandedCategories.has(category.id)) {
                        setHoveredCategory(null);
                      }
                    }
                  }
                }}
              >
                {/* Category Button - Click to expand or navigate */}
                <div className="flex items-center">
                  <Link
                    to={`/kategori/${category.slug}`}
                    className="block py-4 px-2 text-gray-700 hover:text-primary-600 transition-colors whitespace-nowrap"
                    onClick={(e) => {
                      // If category is expanded, don't navigate
                      if (expandedCategories.has(category.id)) {
                        e.preventDefault();
                      } else {
                        handleCategoryClick(category.slug);
                      }
                    }}
                  >
                    {category.name}
                  </Link>
                  {/* Expand/Collapse Button */}
                  <button
                    className="p-2 text-gray-700 hover:text-primary-600 transition-colors"
                    onClick={(e) => toggleCategory(category.id, e)}
                    aria-label={`${expandedCategories.has(category.id) ? 'Kapat' : 'Aç'} ${category.name}`}
                  >
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        expandedCategories.has(category.id) || hoveredCategory === category.id ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>

              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>

    {/* Mega Menu - Positioned below header using fixed positioning */}
    {activeCategoryData && (hoveredCategory === activeCategory || expandedCategories.has(activeCategory)) && activeCategoryData.subCategories.length > 0 && dropdownPosition && (
      <div 
        data-dropdown-for={activeCategory}
        className="fixed w-72 bg-white border-2 border-primary-300 rounded-lg shadow-2xl py-4 z-[60] animate-fadeIn min-w-max"
        style={{
          left: `${dropdownPosition.left}px`,
          top: `${dropdownPosition.top}px`,
        }}
        onMouseEnter={() => setHoveredCategory(activeCategory)}
        onMouseLeave={() => {
          if (!expandedCategories.has(activeCategory)) {
            setHoveredCategory(null);
          }
        }}
      >
        <div className="px-4 pb-3 mb-3 border-b-2 border-primary-100">
          <Link
            to={`/kategori/${activeCategoryData.slug}`}
            className="font-bold text-primary-600 hover:text-primary-700 transition-colors text-sm uppercase flex items-center space-x-2"
            onClick={() => {
              setHoveredCategory(null);
              setExpandedCategories(new Set());
            }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span>Tüm {activeCategoryData.name}</span>
          </Link>
        </div>
        <ul className="space-y-0">
          {activeCategoryData.subCategories.map((subCategory) => (
            <li key={subCategory.id}>
              <Link
                to={`/kategori/${subCategory.slug}`}
                className="block px-4 py-3 text-sm font-medium text-gray-800 hover:bg-primary-50 hover:text-primary-600 transition-colors flex items-center space-x-3 border-b border-gray-100 last:border-b-0"
                onClick={() => {
                  setHoveredCategory(null);
                  setExpandedCategories(new Set());
                }}
              >
                <div className="w-1.5 h-1.5 bg-primary-400 rounded-full"></div>
                <span>{subCategory.name}</span>
                <svg className="w-4 h-4 text-primary-400 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )}
    </>
  );
};

