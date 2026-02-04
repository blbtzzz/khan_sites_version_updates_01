import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Plus, Minus, ArrowLeft, ShoppingCart, Package, Loader2 } from 'lucide-react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import StoreLayout from '@/components/store/StoreLayout';
import { useStoreTheme } from '@/hooks/useStoreTheme';

interface StoreProduct {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
  description: string | null;
  category: string | null;
  stock: number;
  is_active: boolean;
}

const StoreProductDetails = () => {
  const { productId } = useParams<{ productId: string }>();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<StoreProduct | null>(null);
  const [suggestedProducts, setSuggestedProducts] = useState<StoreProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme } = useStoreTheme();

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
    const fetchProduct = async () => {
      if (!productId) {
        setLoading(false);
        return;
      }

      try {
        // Fetch the main product
        const { data: productData, error: productError } = await supabase
          .from('store_products')
          .select('*')
          .eq('id', productId)
          .eq('is_active', true)
          .maybeSingle();

        if (productError) throw productError;
        setProduct(productData);

        // Fetch suggested products from the same category
        if (productData?.category) {
          const { data: suggested } = await supabase
            .from('store_products')
            .select('*')
            .eq('is_active', true)
            .eq('category', productData.category)
            .neq('id', productId)
            .limit(4);

          setSuggestedProducts(suggested || []);
        }
      } catch (err) {
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const addToCart = async (productToAdd: StoreProduct, qty: number = 1) => {
    if (!user) {
      toast({
        title: 'Please login',
        description: 'You need to login to add items to cart',
        variant: 'destructive',
      });
      navigate('/store/auth');
      return;
    }

    setAddingToCart(true);
    try {
      // Check if item already in cart
      const { data: existingItem } = await supabase
        .from('cart_items')
        .select('*')
        .eq('user_id', user.id)
        .eq('product_id', productToAdd.id)
        .maybeSingle();

      if (existingItem) {
        await supabase
          .from('cart_items')
          .update({ quantity: existingItem.quantity + qty })
          .eq('id', existingItem.id);
      } else {
        await supabase
          .from('cart_items')
          .insert({
            user_id: user.id,
            product_id: productToAdd.id,
            quantity: qty
          });
      }

      toast({ 
        title: 'Added to cart', 
        description: `${qty} × ${productToAdd.name} added to your cart` 
      });
    } catch (err) {
      console.error('Error adding to cart:', err);
      toast({
        title: 'Error',
        description: 'Failed to add item to cart',
        variant: 'destructive',
      });
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <StoreLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: theme.primaryColor }} />
        </div>
      </StoreLayout>
    );
  }

  if (!product) {
    return (
      <StoreLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <Package className="w-16 h-16 mx-auto mb-4" style={{ color: `${theme.textColor}50` }} />
          <h2 className="text-2xl font-bold mb-2" style={{ color: theme.textColor }}>Product not found</h2>
          <p className="text-muted-foreground mb-4">The product you're looking for doesn't exist or has been removed.</p>
          <Button asChild style={{ background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})` }}>
            <Link to="/store/products">Browse Products</Link>
          </Button>
        </div>
      </StoreLayout>
    );
  }

  const isOutOfStock = product.stock === 0;
  const maxQuantity = Math.min(product.stock, 10);

  return (
    <StoreLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => navigate(-1)}
          style={{ color: theme.textColor }}
        >
          <ArrowLeft size={16} className="mr-2" />
          Back
        </Button>

        {/* Product Details */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Product Image */}
          <div 
            className="aspect-square overflow-hidden"
            style={{ 
              borderRadius: theme.borderRadius,
              backgroundColor: `${theme.textColor}10`
            }}
          >
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ShoppingCart 
                  className="w-24 h-24"
                  style={{ color: theme.textColor, opacity: 0.3 }}
                />
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {product.category && (
                <Badge 
                  className="mb-2"
                  style={{ 
                    backgroundColor: `${theme.primaryColor}15`,
                    color: theme.primaryColor,
                  }}
                >
                  {product.category}
                </Badge>
              )}
              <h1 className="text-3xl font-bold mb-2" style={{ color: theme.textColor }}>{product.name}</h1>
              <p className="text-3xl font-bold" style={{ color: theme.primaryColor }}>{product.price} EGP</p>
            </div>

            <Badge 
              className="text-sm"
              style={{ 
                backgroundColor: isOutOfStock ? '#ef444420' : `${theme.accentColor}20`,
                color: isOutOfStock ? '#ef4444' : theme.accentColor,
              }}
            >
              {isOutOfStock ? 'Out of Stock' : product.stock <= 5 ? `Only ${product.stock} left` : 'In Stock'}
            </Badge>

            <p className="text-lg" style={{ color: `${theme.textColor}99` }}>
              {product.description || 'No description available.'}
            </p>

            {/* Quantity Selector */}
            {!isOutOfStock && (
              <div className="flex items-center gap-4">
                <span style={{ color: theme.textColor }}>Quantity:</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    style={{ borderRadius: theme.borderRadius }}
                  >
                    <Minus size={16} />
                  </Button>
                  <span className="w-12 text-center font-medium" style={{ color: theme.textColor }}>{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                    disabled={quantity >= maxQuantity}
                    style={{ borderRadius: theme.borderRadius }}
                  >
                    <Plus size={16} />
                  </Button>
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <Button
              size="lg"
              className="w-full text-white hover:opacity-90"
              onClick={() => addToCart(product, quantity)}
              disabled={isOutOfStock || addingToCart}
              style={{ 
                background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                borderRadius: theme.borderRadius,
              }}
            >
              {addingToCart ? (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              ) : (
                <ShoppingCart className="mr-2" size={20} />
              )}
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </Button>
          </div>
        </div>

        {/* Suggested Products */}
        {suggestedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ color: theme.textColor }}>You might also like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {suggestedProducts.map((suggestedProduct) => (
                <Card 
                  key={suggestedProduct.id} 
                  className="group overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  style={{ borderRadius: theme.borderRadius }}
                  onClick={() => {
                    setQuantity(1);
                    navigate(`/store/product/${suggestedProduct.id}`);
                  }}
                >
                  <div className="aspect-square relative overflow-hidden">
                    {suggestedProduct.image_url ? (
                      <img
                        src={suggestedProduct.image_url}
                        alt={suggestedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div 
                        className="w-full h-full flex items-center justify-center"
                        style={{ backgroundColor: `${theme.textColor}10` }}
                      >
                        <ShoppingCart 
                          className="w-8 h-8"
                          style={{ color: theme.textColor, opacity: 0.4 }}
                        />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <p className="font-medium mb-1 truncate" style={{ color: theme.textColor }}>{suggestedProduct.name}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold" style={{ color: theme.primaryColor }}>{suggestedProduct.price} EGP</span>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(suggestedProduct, 1);
                        }}
                        className="text-white hover:opacity-90"
                        disabled={suggestedProduct.stock === 0}
                        style={{ 
                          background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                          borderRadius: theme.borderRadius,
                        }}
                      >
                        <Plus size={14} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </StoreLayout>
  );
};

export default StoreProductDetails;
