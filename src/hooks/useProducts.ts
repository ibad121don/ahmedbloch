import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Product } from '@/stores/cartStore';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      console.log('🔍 Fetching prodsdsadasucts from Supabase...');
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      
      console.log('📦 Products fetched:', data);

      if (error) {
        console.error('❌ Error fetching products:', error);
        throw error;
      }

      const formattedProducts: Product[] = data.map(product => ({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image_url || '/placeholder.svg',
        description: product.description || '',
        specs: (product.specs as any) || {
          screen: '',
          camera: '',
          battery: '',
          storage: '',
          ram: ''
        },
        stock: product.stock,
        isNew: product.is_new || false
      }));

      setProducts(formattedProducts);
      console.log('✅ Products successfully formatted and set:', formattedProducts);
    } catch (err) {
      console.error('💥 Error in fetchProducts:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading, error, refetch: fetchProducts };
}