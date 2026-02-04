import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Plus, Package, ShoppingCart, Search, Loader2 } from 'lucide-react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import StoreLayout from '@/components/store/StoreLayout';
import { useStoreTheme } from '@/hooks/useStoreTheme';
import { Input } from '@/components/ui/input';

interface StoreProduct {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
  description: string | null;
  category: string | null;
  stock: number;
}

const StoreProducts = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme } = useStoreTheme('products');

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('store_products')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setProducts(data || []);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = async (e: React.MouseEvent, product: StoreProduct) => {
    e.stopPropagation();
    
    if (!user) {
      toast({
        title: 'Please login',
        description: 'You need to login to add items to cart',
        variant: 'destructive',
      });
      navigate('/store/auth');
      return;
    }

    try {
      // Check if item already in cart
      const { data: existingItem } = await supabase
        .from('cart_items')
        .select('*')
        .eq('user_id', user.id)
        .eq('product_id', product.id)
        .maybeSingle();

      if (existingItem) {
        await supabase
          .from('cart_items')
          .update({ quantity: existingItem.quantity + 1 })
          .eq('id', existingItem.id);
      } else {
        await supabase
          .from('cart_items')
          .insert({
            user_id: user.id,
            product_id: product.id,
            quantity: 1
          });
      }

      toast({ 
        title: 'Added to cart', 
        description: `${product.name} added to your cart` 
      });
    } catch (err) {
      console.error('Error adding to cart:', err);
      toast({
        title: 'Error',
        description: 'Failed to add item to cart',
        variant: 'destructive',
      });
    }
  };

  // Get unique categories from products
  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean) as string[])];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (product.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <StoreLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: theme.primaryColor }} />
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: theme.textColor }}>All Products</h1>
          <p style={{ color: `${theme.textColor}99` }}>Browse our complete collection</p>
        </div>

        {/* Search */}
        <div className="relative max-w-md mb-6">
          <Search 
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: theme.textColor, opacity: 0.5 }}
          />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            style={{ 
              backgroundColor: `${theme.textColor}05`,
              borderColor: `${theme.textColor}20`,
              color: theme.textColor,
              borderRadius: theme.borderRadius
            }}
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
              className="capitalize"
              style={selectedCategory === cat ? { 
                background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                borderRadius: theme.borderRadius,
              } : {
                borderRadius: theme.borderRadius,
              }}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2" style={{ color: theme.textColor }}>No products found</h3>
            <p style={{ color: `${theme.textColor}99` }}>
              {products.length === 0 
                ? 'Add products in the dashboard' 
                : 'Try adjusting your filters'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <Card 
                key={product.id} 
                className="group overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                style={{ borderRadius: theme.borderRadius }}
                onClick={() => navigate(`/store/product/${product.id}`)}
              >
                <div className="aspect-square relative overflow-hidden">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: `${theme.textColor}10` }}
                    >
                      <ShoppingCart 
                        className="w-12 h-12"
                        style={{ color: theme.textColor, opacity: 0.4 }}
                      />
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <p className="font-medium mb-1 truncate" style={{ color: theme.textColor }}>{product.name}</p>
                  <p className="text-sm mb-2 line-clamp-2" style={{ color: `${theme.textColor}99` }}>
                    {product.description || 'No description'}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold" style={{ color: theme.primaryColor }}>
                      {product.price} EGP
                    </span>
                    <Button
                      size="sm"
                      onClick={(e) => addToCart(e, product)}
                      className="text-white hover:opacity-90"
                      disabled={product.stock === 0}
                      style={{ 
                        background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        borderRadius: theme.borderRadius,
                      }}
                    >
                      <Plus size={16} className="mr-1" />
                      {product.stock === 0 ? 'Sold' : 'Add'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </StoreLayout>
  );
};

export default StoreProducts;
