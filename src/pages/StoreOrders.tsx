import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Package, Clock, CheckCircle, Truck, XCircle, Loader2 } from 'lucide-react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import StoreLayout from '@/components/store/StoreLayout';
import { useStoreTheme } from '@/hooks/useStoreTheme';

type OrderItem = {
  id: string;
  product_name: string;
  quantity: number;
  price: number;
};

type Order = {
  id: string;
  total: number;
  status: string;
  shipping_address: string;
  shipping_city: string;
  phone: string;
  created_at: string;
  order_items: OrderItem[];
};

const StoreOrders = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { theme } = useStoreTheme();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        navigate('/store/auth');
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session?.user) {
        navigate('/store/auth');
      } else {
        setUser(session.user);
        fetchOrders();
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const fetchOrders = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('customer_orders')
      .select(`
        *,
        order_items(*)
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching orders:', error);
      toast({
        title: 'Error',
        description: 'Failed to load orders',
        variant: 'destructive',
      });
    } else {
      setOrders(data || []);
    }
    setIsLoading(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Clock className="w-4 h-4" />;
      case 'Processing':
        return <Package className="w-4 h-4" />;
      case 'Shipped':
        return <Truck className="w-4 h-4" />;
      case 'Completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'Cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return { backgroundColor: `${theme.accentColor}20`, color: theme.accentColor };
      case 'Processing':
        return { backgroundColor: `${theme.primaryColor}20`, color: theme.primaryColor };
      case 'Shipped':
        return { backgroundColor: `${theme.secondaryColor}20`, color: theme.secondaryColor };
      case 'Completed':
        return { backgroundColor: '#10B98120', color: '#10B981' };
      case 'Cancelled':
        return { backgroundColor: '#EF444420', color: '#EF4444' };
      default:
        return { backgroundColor: `${theme.textColor}10`, color: theme.textColor };
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <StoreLayout>
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: theme.primaryColor }} />
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8" style={{ color: theme.textColor }}>My Orders</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 mx-auto mb-4" style={{ color: `${theme.textColor}50` }} />
            <h2 className="text-2xl font-bold mb-2" style={{ color: theme.textColor }}>No orders yet</h2>
            <p className="mb-6" style={{ color: `${theme.textColor}99` }}>Start shopping to see your orders here</p>
            <Button 
              asChild
              style={{ 
                background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                borderRadius: theme.borderRadius,
              }}
            >
              <Link to="/store">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} style={{ borderRadius: theme.borderRadius }}>
                <CardHeader className="pb-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-base" style={{ color: theme.textColor }}>Order #{order.id.slice(0, 8)}</CardTitle>
                      <p className="text-sm" style={{ color: `${theme.textColor}99` }}>{formatDate(order.created_at)}</p>
                    </div>
                    <Badge 
                      className="flex items-center gap-1 w-fit"
                      style={getStatusColor(order.status)}
                    >
                      {getStatusIcon(order.status)}
                      {order.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible>
                    <AccordionItem value="details" className="border-0">
                      <AccordionTrigger className="py-2 hover:no-underline">
                        <span className="text-sm" style={{ color: `${theme.textColor}99` }}>
                          {order.order_items?.length || 0} items · EGP {Number(order.total).toFixed(2)}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-2">
                          <div className="space-y-2">
                            {order.order_items?.map((item) => (
                              <div 
                                key={item.id} 
                                className="flex justify-between text-sm p-2 rounded"
                                style={{ backgroundColor: `${theme.primaryColor}08` }}
                              >
                                <span style={{ color: theme.textColor }}>{item.product_name} × {item.quantity}</span>
                                <span style={{ color: theme.textColor }}>EGP {(Number(item.price) * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                          <div className="border-t pt-4 space-y-1 text-sm" style={{ borderColor: `${theme.textColor}20` }}>
                            <p><span style={{ color: `${theme.textColor}99` }}>Shipping to:</span> <span style={{ color: theme.textColor }}>{order.shipping_address}, {order.shipping_city}</span></p>
                            <p><span style={{ color: `${theme.textColor}99` }}>Phone:</span> <span style={{ color: theme.textColor }}>{order.phone}</span></p>
                          </div>
                          <div className="flex justify-between font-semibold pt-2 border-t" style={{ borderColor: `${theme.textColor}20`, color: theme.textColor }}>
                            <span>Total</span>
                            <span>EGP {Number(order.total).toFixed(2)}</span>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </StoreLayout>
  );
};

export default StoreOrders;
