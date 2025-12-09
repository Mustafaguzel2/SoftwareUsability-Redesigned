import { create } from 'zustand';
import type { Product } from '../types';
import productsData from '../data/products.json';

interface ProductStore {
  products: Product[];
  searchQuery: string;
  selectedCategory: string | null;
  selectedSubCategory: string | null;
  selectedBrand: string | null;
  filters: {
    priceRange: [number, number] | null;
    inStock: boolean | null;
  };
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  setSelectedSubCategory: (subCategory: string | null) => void;
  setSelectedBrand: (brand: string | null) => void;
  setFilters: (filters: Partial<ProductStore['filters']>) => void;
  getFilteredProducts: () => Product[];
  getProductBySlug: (slug: string) => Product | undefined;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: productsData as unknown as Product[],
  searchQuery: '',
  selectedCategory: null,
  selectedSubCategory: null,
  selectedBrand: null,
  filters: {
    priceRange: null,
    inStock: null,
  },
  setSearchQuery: (query) => set({ searchQuery: query, selectedSubCategory: null }),
  setSelectedCategory: (category) => set({ selectedCategory: category, selectedSubCategory: null }),
  setSelectedSubCategory: (subCategory) => set({ selectedSubCategory: subCategory }),
  setSelectedBrand: (brand) => set({ selectedBrand: brand }),
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  getFilteredProducts: () => {
    const { products, searchQuery, selectedCategory, selectedSubCategory, selectedBrand, filters } = get();
    
    return products.filter((product) => {
      // Search query
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Subcategory filter (more specific - takes priority)
      if (selectedSubCategory) {
        if (product.subCategory !== selectedSubCategory) {
          return false;
        }
      } 
      // Category filter (if no specific subcategory selected)
      else if (selectedCategory) {
        if (product.category !== selectedCategory) {
          return false;
        }
      }
      
      // Brand filter
      if (selectedBrand && product.brand !== selectedBrand) {
        return false;
      }
      
      // Price range filter
      if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        if (product.price < min || product.price > max) {
          return false;
        }
      }
      
      // Stock filter
      if (filters.inStock !== null && product.inStock !== filters.inStock) {
        return false;
      }
      
      return true;
    });
  },
  getProductBySlug: (slug) => {
    return get().products.find((product) => product.slug === slug);
  },
}));

