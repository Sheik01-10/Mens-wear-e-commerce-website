import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, Grid2X2, LayoutList, Search } from 'lucide-react';
import { ProductCard } from '../components/ui/ProductCard';
import { AnimatedDiv } from '../components/ui/AnimatedSection';
import { products, categories } from '../data/products';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortValue, setSortValue] = useState('featured');
  const [gridView, setGridView] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState([0, 1200]);
  const [localSearch, setLocalSearch] = useState('');
  const [expandedFilter, setExpandedFilter] = useState<string | null>('category');

  const categoryParam = searchParams.get('category') || '';
  const filterParam = searchParams.get('filter') || '';
  const searchParam = searchParams.get('search') || '';

  const selectedCategories = categoryParam ? [categoryParam] : [];

  const toggleCategory = (slug: string) => {
    if (categoryParam === slug) {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  const filteredAndSorted = useMemo(() => {
    let list = [...products];

    if (categoryParam) list = list.filter((p) => p.category === categoryParam);
    if (filterParam === 'new') list = list.filter((p) => p.isNew);
    if (filterParam === 'bestsellers') list = list.filter((p) => p.isBestSeller);
    if (filterParam === 'featured') list = list.filter((p) => p.isFeatured);
    if (filterParam === 'sale') list = list.filter((p) => p.originalPrice);

    const q = (localSearch || searchParam).toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }

    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortValue) {
      case 'newest':
        return [...list].sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return [...list].sort((a, b) => (a.isFeatured === b.isFeatured ? 0 : a.isFeatured ? -1 : 1));
    }
  }, [categoryParam, filterParam, sortValue, priceRange, localSearch, searchParam]);

  const pageTitle = categoryParam
    ? categories.find((c) => c.slug === categoryParam)?.name || 'Collection'
    : filterParam === 'new' ? 'New Arrivals'
    : filterParam === 'bestsellers' ? 'Best Sellers'
    : filterParam === 'featured' ? 'Featured Collection'
    : filterParam === 'sale' ? 'Sale'
    : 'All Collections';

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <div className="flex items-center gap-2 border border-noir-200 dark:border-noir-700 px-3 py-2.5">
          <Search size={14} className="text-noir-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm font-dm text-noir-900 dark:text-white focus:outline-none placeholder:text-noir-400"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <button
          onClick={() => setExpandedFilter(expandedFilter === 'category' ? null : 'category')}
          className="w-full flex items-center justify-between pb-3 border-b border-noir-200 dark:border-noir-700"
        >
          <span className="font-montserrat text-xs tracking-[0.2em] uppercase text-noir-900 dark:text-white">
            Category
          </span>
          <ChevronDown size={14} className={`text-noir-400 transition-transform ${expandedFilter === 'category' ? 'rotate-180' : ''}`} />
        </button>
        {expandedFilter === 'category' && (
          <div className="pt-3 space-y-2">
            <button
              onClick={() => { searchParams.delete('category'); setSearchParams(searchParams); }}
              className={`block w-full text-left font-dm text-sm py-1.5 transition-colors ${!categoryParam ? 'text-gold-500 font-medium' : 'text-noir-600 dark:text-noir-400 hover:text-noir-900 dark:hover:text-white'}`}
            >
              All ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.slug)}
                className={`block w-full text-left font-dm text-sm py-1.5 transition-colors ${
                  categoryParam === cat.slug
                    ? 'text-gold-500 font-medium'
                    : 'text-noir-600 dark:text-noir-400 hover:text-noir-900 dark:hover:text-white'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div>
        <button
          onClick={() => setExpandedFilter(expandedFilter === 'price' ? null : 'price')}
          className="w-full flex items-center justify-between pb-3 border-b border-noir-200 dark:border-noir-700"
        >
          <span className="font-montserrat text-xs tracking-[0.2em] uppercase text-noir-900 dark:text-white">
            Price Range
          </span>
          <ChevronDown size={14} className={`text-noir-400 transition-transform ${expandedFilter === 'price' ? 'rotate-180' : ''}`} />
        </button>
        {expandedFilter === 'price' && (
          <div className="pt-4 space-y-4">
            <div className="flex items-center justify-between text-sm font-dm">
              <span className="text-noir-600 dark:text-noir-400">${priceRange[0]}</span>
              <span className="text-noir-600 dark:text-noir-400">${priceRange[1]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1200}
              step={50}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full"
            />
          </div>
        )}
      </div>

      {/* Filter tags */}
      <div>
        <button
          onClick={() => setExpandedFilter(expandedFilter === 'filter' ? null : 'filter')}
          className="w-full flex items-center justify-between pb-3 border-b border-noir-200 dark:border-noir-700"
        >
          <span className="font-montserrat text-xs tracking-[0.2em] uppercase text-noir-900 dark:text-white">
            Filter By
          </span>
          <ChevronDown size={14} className={`text-noir-400 transition-transform ${expandedFilter === 'filter' ? 'rotate-180' : ''}`} />
        </button>
        {expandedFilter === 'filter' && (
          <div className="pt-3 space-y-2">
            {[
              { label: 'New Arrivals', value: 'new' },
              { label: 'Best Sellers', value: 'bestsellers' },
              { label: 'Featured', value: 'featured' },
              { label: 'On Sale', value: 'sale' },
            ].map((f) => (
              <button
                key={f.value}
                onClick={() => {
                  if (filterParam === f.value) {
                    searchParams.delete('filter');
                  } else {
                    searchParams.set('filter', f.value);
                  }
                  setSearchParams(searchParams);
                }}
                className={`block w-full text-left font-dm text-sm py-1.5 transition-colors ${
                  filterParam === f.value
                    ? 'text-gold-500 font-medium'
                    : 'text-noir-600 dark:text-noir-400 hover:text-noir-900 dark:hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-dm text-xs text-noir-400 dark:text-noir-500 mb-8">
          <Link to="/" className="hover:text-gold-500 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-noir-700 dark:text-noir-300">{pageTitle}</span>
        </div>

        {/* Header */}
        <AnimatedDiv className="mb-10">
          <p className="section-subtitle mb-3">Maison Noir</p>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h1 className="section-title">{pageTitle}</h1>
            <p className="font-dm text-sm text-noir-400 dark:text-noir-500">
              {filteredAndSorted.length} {filteredAndSorted.length === 1 ? 'style' : 'styles'}
            </p>
          </div>
        </AnimatedDiv>

        <div className="flex gap-8">
          {/* Desktop sidebar filter */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-28">
              <FilterPanel />
            </div>
          </aside>

          {/* Products area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-noir-100 dark:border-noir-800">
              <button
                onClick={() => setFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 font-montserrat text-xs tracking-[0.15em] uppercase text-noir-700 dark:text-noir-300 hover:text-noir-950 dark:hover:text-white transition-colors"
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>
              <div className="hidden lg:block" />

              <div className="flex items-center gap-4">
                {/* Grid toggle */}
                <div className="hidden sm:flex items-center gap-1 border border-noir-200 dark:border-noir-700 p-1">
                  <button
                    onClick={() => setGridView('grid')}
                    className={`p-1.5 transition-colors ${gridView === 'grid' ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950' : 'text-noir-400 hover:text-noir-700'}`}
                  >
                    <Grid2X2 size={14} />
                  </button>
                  <button
                    onClick={() => setGridView('list')}
                    className={`p-1.5 transition-colors ${gridView === 'list' ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950' : 'text-noir-400 hover:text-noir-700'}`}
                  >
                    <LayoutList size={14} />
                  </button>
                </div>

                {/* Sort */}
                <select
                  value={sortValue}
                  onChange={(e) => setSortValue(e.target.value)}
                  className="input-luxury py-2 text-xs font-montserrat tracking-[0.1em] uppercase cursor-pointer pr-8 bg-white dark:bg-noir-950"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active filters */}
            {(categoryParam || filterParam) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {categoryParam && (
                  <button
                    onClick={() => { searchParams.delete('category'); setSearchParams(searchParams); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-noir-950 dark:bg-white text-white dark:text-noir-950 font-montserrat text-[10px] tracking-[0.15em] uppercase hover:bg-gold-500 transition-colors"
                  >
                    {categories.find((c) => c.slug === categoryParam)?.name}
                    <X size={10} />
                  </button>
                )}
                {filterParam && (
                  <button
                    onClick={() => { searchParams.delete('filter'); setSearchParams(searchParams); }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-noir-950 dark:bg-white text-white dark:text-noir-950 font-montserrat text-[10px] tracking-[0.15em] uppercase hover:bg-gold-500 transition-colors"
                  >
                    {filterParam}
                    <X size={10} />
                  </button>
                )}
              </div>
            )}

            {filteredAndSorted.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-cormorant text-3xl text-noir-400 dark:text-noir-600 mb-4">No products found</p>
                <p className="font-dm text-sm text-noir-400 mb-6">Try adjusting your filters</p>
                <button
                  onClick={() => { searchParams.delete('category'); searchParams.delete('filter'); setSearchParams(searchParams); setLocalSearch(''); }}
                  className="btn-outline text-xs"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className={
                gridView === 'grid'
                  ? 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4 md:gap-6'
                  : 'flex flex-col gap-4'
              }>
                {filteredAndSorted.map((product, i) => (
                  <AnimatedDiv key={product.id} delay={i * 40} animation="fadeInUp">
                    {gridView === 'grid' ? (
                      <ProductCard product={product} />
                    ) : (
                      <div className="flex gap-4 bg-noir-50 dark:bg-noir-900 p-4 group hover:bg-noir-100 dark:hover:bg-noir-800 transition-colors">
                        <img src={product.images[0]} alt={product.name} className="w-24 h-32 object-cover flex-shrink-0" />
                        <div className="flex-1">
                          <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-gold-500 mb-1">{product.category}</p>
                          <h3 className="font-cormorant font-medium text-lg text-noir-900 dark:text-white mb-1">{product.name}</h3>
                          <p className="font-dm text-xs text-noir-400 dark:text-noir-500 mb-3 line-clamp-2">{product.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-cormorant font-semibold text-xl text-noir-950 dark:text-white">${product.price}</span>
                            <Link to={`/product/${product.id}`} className="btn-primary text-xs py-2">View</Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </AnimatedDiv>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-noir-950/50 backdrop-blur-sm" onClick={() => setFilterOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-noir-950 rounded-t-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-noir-100 dark:border-noir-800 sticky top-0 bg-white dark:bg-noir-950">
              <span className="font-montserrat text-sm tracking-[0.2em] uppercase">Filters</span>
              <button onClick={() => setFilterOpen(false)}>
                <X size={20} className="text-noir-500" />
              </button>
            </div>
            <div className="px-6 py-6">
              <FilterPanel />
            </div>
            <div className="px-6 py-4 border-t border-noir-100 dark:border-noir-800">
              <button onClick={() => setFilterOpen(false)} className="btn-primary w-full">
                Apply Filters ({filteredAndSorted.length} results)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
