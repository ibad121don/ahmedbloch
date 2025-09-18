import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useProducts } from '@/hooks/useProducts';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Plus } from 'lucide-react';

export default function Admin() {
  // const { user, loading: authLoading, isAdmin } = useAuth();
  const { products, loading: productsLoading, refetch } = useProducts();
  const { toast } = useToast();
  const [addingProduct, setAddingProduct] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: '',
    brand: '',
    price: '',
    description: '',
    image_url: '',
    stock: '',
    specs: {
      screen: '',
      camera: '',
      battery: '',
      storage: '',
      ram: ''
    },
    is_new: false
  });

  // if (authLoading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <Loader2 className="h-8 w-8 animate-spin" />
  //     </div>
  //   );
  // }

  // if (!user) {
  //   return <Navigate to="/auth" replace />;
  // }

  // if (!isAdmin) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <Card>
  //         <CardContent className="pt-6">
  //           <p className="text-center text-muted-foreground">
  //             Access denied. Admin privileges required.
  //           </p>
  //         </CardContent>
  //       </Card>
  //     </div>
  //   );
  // }

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingProduct(true);

    try {
      console.log('🚀 Adding new product:', newProduct);
      const { error } = await supabase.from('products').insert([
        {
          name: newProduct.name,
          brand: newProduct.brand,
          price: parseInt(newProduct.price),
          description: newProduct.description,
          image_url: newProduct.image_url,
          stock: parseInt(newProduct.stock),
          specs: newProduct.specs,
          is_new: newProduct.is_new
        }
      ]);
      
      console.log('📝 Product insert result:', { error });

      if (error) {
        console.error('❌ Error adding product:', error);
        throw error;
      }

      console.log('✅ Product added successfully');
      toast({
        title: "Product added",
        description: "The product has been successfully added.",
      });

      // Reset form
      setNewProduct({
        name: '',
        brand: '',
        price: '',
        description: '',
        image_url: '',
        stock: '',
        specs: {
          screen: '',
          camera: '',
          battery: '',
          storage: '',
          ram: ''
        },
        is_new: false
      });
      setShowAddForm(false);
      console.log('🔄 Refreshing product list...');
      refetch();
    } catch (error) {
      console.error('💥 Failed to add product:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to add product",
      });
    } finally {
      setAddingProduct(false);
    }
  };

  // Add this function inside your Admin component
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const formdata = new FormData();
    formdata.append("image", file, file.name);

    try {
      const response = await fetch("https://azearn.com/picapi.php", {
        method: "POST",
        body: formdata,
        redirect: "follow"
      });
      const result = await response.text();
      // If your API returns just the URL as plain text:
      setNewProduct({ ...newProduct, image_url: result });
      // If your API returns JSON, use: const { url } = await response.json();
      // setNewProduct({ ...newProduct, image_url: url });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Image upload failed",
        description: error instanceof Error ? error.message : "Failed to upload image",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      {showAddForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Add New Product</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  placeholder="Product Name"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  required
                />
                <Input
                  placeholder="Brand"
                  value={newProduct.brand}
                  onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                  required
                />
                <Input
                  type="number"
                  placeholder="Price"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  required
                />
                <Input
                  type="number"
                  placeholder="Stock"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                  required
                />
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  required
                />
              </div>
              
              <Textarea
                placeholder="Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Input
                  placeholder="Screen"
                  value={newProduct.specs.screen}
                  onChange={(e) => setNewProduct({ 
                    ...newProduct, 
                    specs: { ...newProduct.specs, screen: e.target.value } 
                  })}
                />
                <Input
                  placeholder="Camera"
                  value={newProduct.specs.camera}
                  onChange={(e) => setNewProduct({ 
                    ...newProduct, 
                    specs: { ...newProduct.specs, camera: e.target.value } 
                  })}
                />
                <Input
                  placeholder="Battery"
                  value={newProduct.specs.battery}
                  onChange={(e) => setNewProduct({ 
                    ...newProduct, 
                    specs: { ...newProduct.specs, battery: e.target.value } 
                  })}
                />
             
                
                <Input
                  placeholder="RAM"
                  value={newProduct.specs.ram}
                  onChange={(e) => setNewProduct({ 
                    ...newProduct, 
                    specs: { ...newProduct.specs, ram: e.target.value } 
                  })}
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="is_new"
                  checked={newProduct.is_new}
                  onChange={(e) => setNewProduct({ ...newProduct, is_new: e.target.checked })}
                />
                <label htmlFor="is_new">Mark as new product</label>
              </div>

              <div className="flex gap-2">
                <Button type="submit" disabled={addingProduct}>
                  {addingProduct ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Add Product'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Products ({products.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {productsLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <div className="space-y-4">
              {products.map((product) =>
              {
               const cleanImage = product.image.replace(/['"]+/g, '');
                
              
              return(
                <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={`https://azearn.com/uploadspic/${cleanImage}`} 
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                      <p className="text-sm">${product.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={product.stock > 0 ? "default" : "destructive"}>
                      Stock: {product.stock}
                    </Badge>
                    {product.isNew && <Badge variant="secondary">New</Badge>}
                  </div>
                </div>
              )})}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}