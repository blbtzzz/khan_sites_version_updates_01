import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ThemeSettings, defaultTheme } from '@/types/builder';
import { ShoppingCart, Search, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface StoreProduct {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
  description: string | null;
  category: string | null;
  stock: number;
}

interface Props {
  theme?: ThemeSettings;
  title?: string;
  gridSize?: 'small' | 'large';
}

const StoreProductsSection = ({ theme = defaultTheme, title = 'Our Products', gridSize = 'large' }: Props) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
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

  // Get unique categories from products
  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean) as string[])];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (product.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = async (e: React.MouseEvent, product: StoreProduct) => {
    e.stopPropagation();
    
    if (!user) {
      toast({
        title: "Login required",
        description: "Please login to add items to cart",
        variant: "destructive"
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
        // Update quantity
        await supabase
          .from('cart_items')
          .update({ quantity: existingItem.quantity + 1 })
          .eq('id', existingItem.id);
      } else {
        // Add new item
        await supabase
          .from('cart_items')
          .insert({
            user_id: user.id,
            product_id: product.id,
            quantity: 1
          });
      }

      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart`
      });
    } catch (err) {
      console.error('Error adding to cart:', err);
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive"
      });
    }
  };

  const getGridStyle = () => {
    if (gridSize === 'small') {
      return { gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' };
    }
    return { gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' };
  };

  if (loading) {
    return (
      <section 
        className="w-full py-6 sm:py-8 md:py-16 px-3 sm:px-4 md:px-6"
        style={{ backgroundColor: theme.backgroundColor }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-center min-h-[200px]">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: theme.primaryColor }} />
        </div>
      </section>
    );
  }

  return (
    <section 
      className="w-full py-6 sm:py-8 md:py-16 px-3 sm:px-4 md:px-6"
      style={{ backgroundColor: theme.backgroundColor }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 
          className="text-lg sm:text-xl md:text-3xl font-bold text-center mb-4 sm:mb-6 md:mb-8"
          style={{ color: theme.textColor }}
        >
          {title}
        </h2>

        {/* Search and Filter Bar */}
        <div className="flex flex-col gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
          <div className="relative max-w-md mx-auto w-full">
            <Search 
              className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4"
              style={{ color: theme.textColor, opacity: 0.5 }}
            />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 sm:pl-10 text-xs sm:text-sm md:text-base h-8 sm:h-9 md:h-10"
              style={{ 
                backgroundColor: `${theme.textColor}05`,
                borderColor: `${theme.textColor}20`,
                color: theme.textColor,
                borderRadius: theme.borderRadius
              }}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className="text-[10px] sm:text-xs md:text-sm px-2 sm:px-3 md:px-4 py-0.5 sm:py-1 md:py-2 h-6 sm:h-7 md:h-9"
                style={{
                  backgroundColor: selectedCategory === category ? theme.primaryColor : 'transparent',
                  borderColor: theme.primaryColor,
                  color: selectedCategory === category ? '#fff' : theme.primaryColor,
                  borderRadius: theme.borderRadius
                }}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Products Grid */}
        <div 
          className="grid gap-4 sm:gap-5 md:gap-6"
          style={getGridStyle()}
        >
          {filteredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="overflow-hidden group border h-full cursor-pointer transition-transform hover:scale-[1.02]"
              style={{ 
                backgroundColor: theme.backgroundColor,
                borderColor: `${theme.textColor}20`,
                borderRadius: theme.borderRadius
              }}
              onClick={() => navigate(`/store/product/${product.id}`)}
            >
              <div 
                className={gridSize === 'small' ? 'aspect-square' : 'aspect-[4/3]'}
                style={{ backgroundColor: `${theme.textColor}10` }}
              >
                {product.image_url ? (
                  <img 
                    src={product.image_url} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ShoppingCart 
                      className={gridSize === 'small' ? 'w-8 h-8' : 'w-10 h-10 md:w-12 md:h-12'}
                      style={{ color: theme.textColor, opacity: 0.4 }}
                    />
                  </div>
                )}
              </div>
              <CardContent className={gridSize === 'small' ? 'p-2 sm:p-3' : 'p-3 sm:p-4'}>
                <h3 
                  className={gridSize === 'small' 
                    ? 'font-semibold text-xs sm:text-sm mb-1 truncate' 
                    : 'font-semibold text-sm sm:text-base md:text-lg mb-1 sm:mb-2 truncate'
                  }
                  style={{ color: theme.textColor }}
                >
                  {product.name}
                </h3>
                <p 
                  className={gridSize === 'small' 
                    ? 'text-[10px] sm:text-xs mb-2 line-clamp-1' 
                    : 'text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2'
                  }
                  style={{ color: theme.textColor, opacity: 0.7 }}
                >
                  {product.description || 'No description'}
                </p>
                <div className="flex flex-col gap-2">
                  <span 
                    className={gridSize === 'small' 
                      ? 'font-bold text-sm' 
                      : 'font-bold text-base sm:text-lg md:text-xl'
                    }
                    style={{ color: theme.primaryColor }}
                  >
                    {product.price} EGP
                  </span>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className={gridSize === 'small' 
                      ? 'text-xs w-full h-7' 
                      : 'text-xs sm:text-sm w-full h-8 sm:h-9'
                    }
                    style={{ 
                      borderColor: theme.primaryColor,
                      color: theme.primaryColor,
                      borderRadius: theme.borderRadius
                    }}
                    onClick={(e) => addToCart(e, product)}
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className={gridSize === 'small' ? 'w-3 h-3 mr-1' : 'w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5'} />
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-8 sm:py-12">
            <ShoppingCart 
              className="w-8 sm:w-12 h-8 sm:h-12 mx-auto mb-3 sm:mb-4"
              style={{ color: theme.textColor, opacity: 0.3 }}
            />
            <p className="text-xs sm:text-sm" style={{ color: theme.textColor, opacity: 0.6 }}>
              No products found
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default StoreProductsSection;
