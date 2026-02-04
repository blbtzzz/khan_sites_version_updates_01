import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  category: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  sales_count: number;
  views_count: number;
}

export interface ProductFormData {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: string;
  image_url?: string;
  is_active?: boolean;
}

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('store_products')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setProducts(data || []);
    } catch (err: any) {
      console.error('Error fetching products:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addProduct = async (productData: ProductFormData): Promise<Product | null> => {
    try {
      const { data, error: insertError } = await supabase
        .from('store_products')
        .insert([{
          name: productData.name,
          description: productData.description || null,
          price: productData.price,
          stock: productData.stock,
          category: productData.category || null,
          image_url: productData.image_url || null,
          is_active: productData.is_active ?? true,
        }])
        .select()
        .single();

      if (insertError) throw insertError;

      setProducts(prev => [data, ...prev]);
      toast({
        title: "Product added",
        description: `${productData.name} has been added successfully`,
      });
      return data;
    } catch (err: any) {
      console.error('Error adding product:', err);
      toast({
        title: "Error adding product",
        description: err.message,
        variant: "destructive",
      });
      return null;
    }
  };

  const updateProduct = async (id: string, productData: Partial<ProductFormData>): Promise<Product | null> => {
    try {
      const { data, error: updateError } = await supabase
        .from('store_products')
        .update(productData)
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;

      setProducts(prev => prev.map(p => p.id === id ? data : p));
      toast({
        title: "Product updated",
        description: `Product has been updated successfully`,
      });
      return data;
    } catch (err: any) {
      console.error('Error updating product:', err);
      toast({
        title: "Error updating product",
        description: err.message,
        variant: "destructive",
      });
      return null;
    }
  };

  const deleteProduct = async (id: string): Promise<boolean> => {
    try {
      const { error: deleteError } = await supabase
        .from('store_products')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      setProducts(prev => prev.filter(p => p.id !== id));
      toast({
        title: "Product deleted",
        description: "Product has been removed",
      });
      return true;
    } catch (err: any) {
      console.error('Error deleting product:', err);
      toast({
        title: "Error deleting product",
        description: err.message,
        variant: "destructive",
      });
      return false;
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Helper to get products formatted for builder
  const getBuilderProducts = useCallback(() => {
    return products
      .filter(p => p.is_active)
      .map(p => ({
        name: p.name,
        price: `${p.price} EGP`,
        image: p.image_url || '',
        description: p.description || '',
        category: p.category || 'Uncategorized',
      }));
  }, [products]);

  // Helper to get categories
  const getCategories = useCallback(() => {
    const cats = new Set(products.map(p => p.category).filter(Boolean));
    return ['All', ...Array.from(cats)] as string[];
  }, [products]);

  // Get product status based on stock
  const getProductStatus = (stock: number): string => {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 5) return 'Low Stock';
    return 'In Stock';
  };

  // Get low stock products
  const getLowStockProducts = useCallback(() => {
    return products.filter(p => p.stock <= 5 && p.is_active);
  }, [products]);

  return {
    products,
    loading,
    error,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    getBuilderProducts,
    getCategories,
    getProductStatus,
    getLowStockProducts,
  };
};
