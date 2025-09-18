import { useState, useMemo, useEffect } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { ProductFilters, ProductFilters as IProductFilters } from '@/components/ProductFilters';
import { useProducts } from '@/hooks/useProducts';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';

// Remove the interface as this is now a standalone page

export default function ProductCatalog() {
  const { products, loading, error } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<IProductFilters>({
    brands: [],
    priceRange: [0, 2000],
    sortBy: 'newest',
  });
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
const [filteredProducts, setFilteredProducts] = useState([]);
  useEffect(() => {
    console.log('Products updated, applying filters and sorting');
    
  let filtered = products.filter(product => {
    // Search filter
    if (
      searchQuery &&
      !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !product.brand.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Brand filter
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false;
    }

    // Price range filter
    if (
      product.price < filters.priceRange[0] ||
      product.price > filters.priceRange[1]
    ) {
      return false;
    }

    return true;
  });

  // Sort products
  switch (filters.sortBy) {
    case "price-low":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "newest":
    default:
      filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
  }

  setFilteredProducts(filtered);
}, [products, searchQuery, filters]);

  const clearFilters = () => {
    console.log('Clearing filters');
    
    setFilters({
      brands: [],
      priceRange: [0, 2000],
      sortBy: 'newest',
    });
    
    
  };

  return (
    <div className="min-h-screen bg-background">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="pt-20">
        <section id="catalog" className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Phone Collection
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse through our extensive collection of smartphones from top brands
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <ProductFilters
              filters={filters}
              onFiltersChange={setFilters}
              onClearFilters={clearFilters}
              isOpen={isFiltersOpen}
              onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
            />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                {searchQuery && (
                  <span> for "{searchQuery}"</span>
                )}
              </p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <span className="ml-2 text-muted-foreground">Loading products...</span>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold mb-2">Error loading products</h3>
                <p className="text-muted-foreground">{error}</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📱</div>
                <h3 className="text-xl font-semibold mb-2">No phones found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search terms
                </p>
                <button
                  onClick={clearFilters}
                  className="text-primary hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
              )}
          </div>
          </div>
        </div>
      </section>
      </main>
      <CartDrawer />
    </div>
  );
}