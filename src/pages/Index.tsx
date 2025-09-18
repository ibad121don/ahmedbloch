import { useState } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProductCatalog } from '@/components/ProductCatalog';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { Product } from '@/stores/cartStore';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    // For now, we'll just show an alert. Later this will navigate to product details
    alert(`Product details for ${product.name} will be available soon!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />
      <main>
        <HeroSection />
        <ProductCatalog 
          searchQuery={searchQuery} 
          onProductSelect={handleProductSelect}
        />
        <ContactSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
};

export default Index;
