import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart, Loader2, CreditCard, MapPin, Phone, Wallet, Smartphone, Building2, Banknote, CheckCircle2 } from 'lucide-react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import StoreLayout from '@/components/store/StoreLayout';
import { useStoreTheme } from '@/hooks/useStoreTheme';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

type CartItem = {
  id: string;
  product_id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    image_url: string;
  };
};

type PaymentMethod = 'cod' | 'card' | 'vodafone_cash' | 'instapay' | 'fawry';
type CheckoutStep = 'shipping' | 'payment' | 'confirm';

const paymentMethods = [
  { 
    id: 'cod' as PaymentMethod, 
    name: 'Cash on Delivery',
    icon: Banknote,
    description: 'Pay when you receive your order'
  },
  { 
    id: 'card' as PaymentMethod, 
    name: 'Credit/Debit Card',
    icon: CreditCard,
    description: 'Visa, Mastercard, Meeza'
  },
  { 
    id: 'vodafone_cash' as PaymentMethod, 
    name: 'Vodafone Cash',
    icon: Smartphone,
    description: 'Pay via Vodafone Cash wallet'
  },
  { 
    id: 'instapay' as PaymentMethod, 
    name: 'InstaPay',
    icon: Wallet,
    description: 'Instant bank transfer'
  },
  { 
    id: 'fawry' as PaymentMethod, 
    name: 'Fawry',
    icon: Building2,
    description: 'Pay at any Fawry outlet'
  },
];

// Card form state
type CardDetails = {
  cardNumber: string;
  cardName: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
};

const StoreCheckout = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [walletPhone, setWalletPhone] = useState('');
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('shipping');
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [transactionRef, setTransactionRef] = useState('');
  const [cardDetails, setCardDetails] = useState<CardDetails>({
    cardNumber: '',
    cardName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: ''
  });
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
        fetchCart();
        fetchProfile(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const fetchCart = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        id,
        product_id,
        quantity,
        product:store_products(id, name, price, image_url)
      `);

    if (error) {
      console.error('Error fetching cart:', error);
    } else {
      setCartItems(data?.map(item => ({
        ...item,
        product: item.product as unknown as CartItem['product']
      })) || []);
    }
    setIsLoading(false);
  };

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from('customer_profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (data) {
      setShippingAddress(data.address || '');
      setShippingCity(data.city || '');
      setPhone(data.phone || '');
      setWalletPhone(data.phone || '');
    }
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);

  const getPaymentInstructions = () => {
    switch (paymentMethod) {
      case 'vodafone_cash':
        return {
          title: 'Vodafone Cash Payment Instructions',
          steps: [
            'Send the amount to wallet number: 01xxxxxxxxx',
            'Keep the transaction reference number',
            'Enter the reference number below to confirm',
            'Your order will be confirmed after payment verification'
          ]
        };
      case 'instapay':
        return {
          title: 'InstaPay Payment Instructions',
          steps: [
            'Transfer the amount to: store@instapay.eg',
            'Or use IPA address: STORE123',
            'Enter the transaction reference below',
            'Your order will be confirmed after payment verification'
          ]
        };
      case 'fawry':
        return {
          title: 'Fawry Payment Instructions',
          steps: [
            'You will receive a Fawry code on your phone',
            'Go to any Fawry outlet and pay using the code',
            'The code is valid for 48 hours',
            'Your order will be confirmed after payment'
          ]
        };
      case 'card':
        return {
          title: 'Card Payment',
          steps: [
            'You will be redirected to a secure payment page',
            'Enter your card details to complete the payment',
            'Your order will be confirmed after successful payment'
          ]
        };
      default:
        return null;
    }
  };

  const handleProceedToPayment = () => {
    if (!shippingAddress.trim() || !shippingCity.trim() || !phone.trim()) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all shipping details',
        variant: 'destructive',
      });
      return;
    }
    setCurrentStep('payment');
  };

  const handleConfirmPayment = () => {
    if (paymentMethod === 'vodafone_cash' && !walletPhone.trim()) {
      toast({
        title: 'Wallet Number Required',
        description: 'Please enter your Vodafone Cash wallet number',
        variant: 'destructive',
      });
      return;
    }

    if (['vodafone_cash', 'instapay'].includes(paymentMethod) && !transactionRef.trim()) {
      toast({
        title: 'Transaction Reference Required',
        description: 'Please enter the transaction reference number',
        variant: 'destructive',
      });
      return;
    }

    if (paymentMethod === 'card') {
      // Validate card details
      if (!cardDetails.cardNumber.trim() || cardDetails.cardNumber.replace(/\s/g, '').length < 16) {
        toast({ title: 'Invalid Card Number', description: 'Please enter a valid 16-digit card number', variant: 'destructive' });
        return;
      }
      if (!cardDetails.cardName.trim()) {
        toast({ title: 'Name Required', description: 'Please enter the name on the card', variant: 'destructive' });
        return;
      }
      if (!cardDetails.expiryMonth || !cardDetails.expiryYear) {
        toast({ title: 'Expiry Date Required', description: 'Please enter the card expiry date', variant: 'destructive' });
        return;
      }
      if (!cardDetails.cvv.trim() || cardDetails.cvv.length < 3) {
        toast({ title: 'CVV Required', description: 'Please enter a valid CVV code', variant: 'destructive' });
        return;
      }
    }

    setPaymentConfirmed(true);
    setCurrentStep('confirm');
  };

  const handleSubmitOrder = async () => {
    if (!user || cartItems.length === 0) return;

    // For non-COD methods, ensure payment is confirmed
    if (paymentMethod !== 'cod' && !paymentConfirmed) {
      toast({
        title: 'Payment Required',
        description: 'Please complete the payment before placing your order',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Create order
      const { data: order, error: orderError } = await supabase
        .from('customer_orders')
        .insert({
          user_id: user.id,
          total: cartTotal,
          shipping_address: shippingAddress,
          shipping_city: shippingCity,
          phone: phone,
          status: paymentMethod === 'cod' ? 'Pending' : 'Payment Received',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = cartItems.map(item => ({
        order_id: order.id,
        product_id: item.product_id,
        product_name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Clear cart
      const { error: clearError } = await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', user.id);

      if (clearError) throw clearError;

      // Update profile with shipping info
      await supabase
        .from('customer_profiles')
        .update({
          address: shippingAddress,
          city: shippingCity,
          phone: phone,
        })
        .eq('user_id', user.id);

      toast({
        title: 'Order Placed Successfully!',
        description: `Order #${order.id.slice(0, 8)} has been confirmed`,
      });

      navigate('/store/orders');
    } catch (error) {
      console.error('Error placing order:', error);
      toast({
        title: 'Error',
        description: 'Failed to place order. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const paymentInstructions = getPaymentInstructions();

  const steps = [
    { id: 'shipping', label: 'Shipping', number: 1 },
    { id: 'payment', label: 'Payment', number: 2 },
    { id: 'confirm', label: 'Confirm', number: 3 },
  ];

  if (isLoading) {
    return (
      <StoreLayout>
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: theme.primaryColor }} />
        </div>
      </StoreLayout>
    );
  }

  if (cartItems.length === 0) {
    return (
      <StoreLayout>
        <div className="container mx-auto px-4 py-12 text-center">
          <ShoppingCart className="w-16 h-16 mx-auto mb-4" style={{ color: `${theme.textColor}50` }} />
          <h1 className="text-2xl font-bold mb-2" style={{ color: theme.textColor }}>Your Cart is Empty</h1>
          <p className="mb-6" style={{ color: `${theme.textColor}99` }}>Add some products to your cart to checkout</p>
          <Button 
            asChild
            style={{ 
              background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
              borderRadius: theme.borderRadius,
            }}
          >
            <Link to="/store">Shop Now</Link>
          </Button>
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4" style={{ color: theme.textColor }}>Checkout</h1>
        
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep === step.id || steps.findIndex(s => s.id === currentStep) > index
                    ? 'text-white' 
                    : 'bg-muted text-muted-foreground'
                }`}
                style={{ 
                  backgroundColor: currentStep === step.id || steps.findIndex(s => s.id === currentStep) > index 
                    ? theme.primaryColor 
                    : undefined 
                }}
              >
                {steps.findIndex(s => s.id === currentStep) > index ? (
                  <CheckCircle2 size={20} />
                ) : (
                  step.number
                )}
              </div>
              <span 
                className="ml-2 text-sm font-medium hidden sm:inline"
                style={{ color: currentStep === step.id ? theme.primaryColor : `${theme.textColor}70` }}
              >
                {step.label}
              </span>
              {index < steps.length - 1 && (
                <div 
                  className="w-12 sm:w-24 h-1 mx-2"
                  style={{ 
                    backgroundColor: steps.findIndex(s => s.id === currentStep) > index 
                      ? theme.primaryColor 
                      : `${theme.textColor}20` 
                  }}
                />
              )}
            </div>
          ))}
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Forms */}
          <div className="space-y-6">
            {/* Step 1: Shipping Details */}
            {currentStep === 'shipping' && (
              <Card style={{ borderRadius: theme.borderRadius }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2" style={{ color: theme.textColor }}>
                    <MapPin className="w-5 h-5" />
                    Shipping Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" style={{ color: theme.textColor }}>Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2" size={16} style={{ color: `${theme.textColor}50` }} />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="01xxxxxxxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pl-10"
                        style={{ borderRadius: theme.borderRadius }}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city" style={{ color: theme.textColor }}>City</Label>
                    <Input
                      id="city"
                      placeholder="Cairo"
                      value={shippingCity}
                      onChange={(e) => setShippingCity(e.target.value)}
                      style={{ borderRadius: theme.borderRadius }}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address" style={{ color: theme.textColor }}>Address</Label>
                    <Textarea
                      id="address"
                      placeholder="Street, Building, Apartment..."
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      rows={3}
                      style={{ borderRadius: theme.borderRadius }}
                      required
                    />
                  </div>
                  <Button 
                    onClick={handleProceedToPayment}
                    className="w-full mt-4 text-white hover:opacity-90"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                      borderRadius: theme.borderRadius,
                    }}
                  >
                    Continue to Payment
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Payment Method */}
            {currentStep === 'payment' && (
              <Card style={{ borderRadius: theme.borderRadius }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2" style={{ color: theme.textColor }}>
                    <Wallet className="w-5 h-5" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup 
                    value={paymentMethod} 
                    onValueChange={(value) => {
                      setPaymentMethod(value as PaymentMethod);
                      setPaymentConfirmed(false);
                      setTransactionRef('');
                      setCardDetails({ cardNumber: '', cardName: '', expiryMonth: '', expiryYear: '', cvv: '' });
                    }}
                    className="space-y-3"
                  >
                    {paymentMethods.map((method) => {
                      const Icon = method.icon;
                      const isSelected = paymentMethod === method.id;
                      return (
                        <Label
                          key={method.id}
                          htmlFor={method.id}
                          className="flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all"
                          style={{ 
                            borderColor: isSelected ? theme.primaryColor : `${theme.textColor}20`,
                            backgroundColor: isSelected ? `${theme.primaryColor}10` : 'transparent',
                            borderRadius: theme.borderRadius,
                          }}
                        >
                          <RadioGroupItem value={method.id} id={method.id} />
                          <Icon className="w-6 h-6" style={{ color: isSelected ? theme.primaryColor : theme.textColor }} />
                          <div className="flex-1">
                            <p className="font-medium" style={{ color: theme.textColor }}>{method.name}</p>
                            <p className="text-xs" style={{ color: `${theme.textColor}70` }}>{method.description}</p>
                          </div>
                        </Label>
                      );
                    })}
                  </RadioGroup>

                  {/* Payment Instructions */}
                  {paymentInstructions && paymentMethod !== 'cod' && (
                    <div 
                      className="mt-4 p-4 rounded-lg"
                      style={{ 
                        backgroundColor: `${theme.primaryColor}08`,
                        borderRadius: theme.borderRadius,
                      }}
                    >
                      <p className="font-medium mb-2" style={{ color: theme.primaryColor }}>
                        {paymentInstructions.title}
                      </p>
                      <ol className="list-decimal list-inside space-y-1">
                        {paymentInstructions.steps.map((step, index) => (
                          <li key={index} className="text-sm" style={{ color: `${theme.textColor}90` }}>
                            {step}
                          </li>
                        ))}
                      </ol>

                      {/* Vodafone Cash wallet input */}
                      {paymentMethod === 'vodafone_cash' && (
                        <div className="mt-4 space-y-2">
                          <Label htmlFor="wallet_phone" style={{ color: theme.textColor }}>Your Vodafone Cash Number</Label>
                          <Input
                            id="wallet_phone"
                            type="tel"
                            placeholder="01xxxxxxxxx"
                            value={walletPhone}
                            onChange={(e) => setWalletPhone(e.target.value)}
                            style={{ borderRadius: theme.borderRadius }}
                          />
                        </div>
                      )}

                      {/* Transaction Reference for digital payments */}
                      {['vodafone_cash', 'instapay'].includes(paymentMethod) && (
                        <div className="mt-4 space-y-2">
                          <Label htmlFor="transaction_ref" style={{ color: theme.textColor }}>Transaction Reference</Label>
                          <Input
                            id="transaction_ref"
                            type="text"
                            placeholder="Enter reference number"
                            value={transactionRef}
                            onChange={(e) => setTransactionRef(e.target.value)}
                            style={{ borderRadius: theme.borderRadius }}
                          />
                          <p className="text-xs" style={{ color: `${theme.textColor}60` }}>
                            Enter the reference number you received after making the payment
                          </p>
                        </div>
                      )}

                      {/* Credit Card Form */}
                      {paymentMethod === 'card' && (
                        <div className="mt-4 space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="card_number" style={{ color: theme.textColor }}>Card Number</Label>
                            <Input
                              id="card_number"
                              type="text"
                              placeholder="1234 5678 9012 3456"
                              value={cardDetails.cardNumber}
                              onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, '').slice(0, 16);
                                const formatted = value.replace(/(.{4})/g, '$1 ').trim();
                                setCardDetails({ ...cardDetails, cardNumber: formatted });
                              }}
                              maxLength={19}
                              style={{ borderRadius: theme.borderRadius }}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="card_name" style={{ color: theme.textColor }}>Name on Card</Label>
                            <Input
                              id="card_name"
                              type="text"
                              placeholder="JOHN DOE"
                              value={cardDetails.cardName}
                              onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value.toUpperCase() })}
                              style={{ borderRadius: theme.borderRadius }}
                            />
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            <div className="space-y-2">
                              <Label htmlFor="expiry_month" style={{ color: theme.textColor }}>Month</Label>
                              <Input
                                id="expiry_month"
                                type="text"
                                placeholder="MM"
                                value={cardDetails.expiryMonth}
                                onChange={(e) => {
                                  const value = e.target.value.replace(/\D/g, '').slice(0, 2);
                                  setCardDetails({ ...cardDetails, expiryMonth: value });
                                }}
                                maxLength={2}
                                style={{ borderRadius: theme.borderRadius }}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="expiry_year" style={{ color: theme.textColor }}>Year</Label>
                              <Input
                                id="expiry_year"
                                type="text"
                                placeholder="YY"
                                value={cardDetails.expiryYear}
                                onChange={(e) => {
                                  const value = e.target.value.replace(/\D/g, '').slice(0, 2);
                                  setCardDetails({ ...cardDetails, expiryYear: value });
                                }}
                                maxLength={2}
                                style={{ borderRadius: theme.borderRadius }}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="cvv" style={{ color: theme.textColor }}>CVV</Label>
                              <Input
                                id="cvv"
                                type="text"
                                placeholder="123"
                                value={cardDetails.cvv}
                                onChange={(e) => {
                                  const value = e.target.value.replace(/\D/g, '').slice(0, 4);
                                  setCardDetails({ ...cardDetails, cvv: value });
                                }}
                                maxLength={4}
                                style={{ borderRadius: theme.borderRadius }}
                              />
                            </div>
                          </div>
                          <p className="text-xs flex items-center gap-1" style={{ color: `${theme.textColor}60` }}>
                            <CreditCard size={14} /> Your card details are secure and encrypted
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex gap-3 mt-6">
                    <Button 
                      variant="outline"
                      onClick={() => setCurrentStep('shipping')}
                      className="flex-1"
                      style={{ borderRadius: theme.borderRadius }}
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={paymentMethod === 'cod' ? () => setCurrentStep('confirm') : handleConfirmPayment}
                      className="flex-1 text-white hover:opacity-90"
                      style={{ 
                        background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        borderRadius: theme.borderRadius,
                      }}
                    >
                      {paymentMethod === 'cod' ? 'Continue' : 'Confirm Payment'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Confirm Order */}
            {currentStep === 'confirm' && (
              <Card style={{ borderRadius: theme.borderRadius }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2" style={{ color: theme.textColor }}>
                    <CheckCircle2 className="w-5 h-5" />
                    Confirm Your Order
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg" style={{ backgroundColor: `${theme.textColor}05`, borderRadius: theme.borderRadius }}>
                    <h4 className="font-medium mb-2" style={{ color: theme.textColor }}>Shipping Address</h4>
                    <p className="text-sm" style={{ color: `${theme.textColor}80` }}>{phone}</p>
                    <p className="text-sm" style={{ color: `${theme.textColor}80` }}>{shippingAddress}</p>
                    <p className="text-sm" style={{ color: `${theme.textColor}80` }}>{shippingCity}</p>
                  </div>

                  <div className="p-4 rounded-lg" style={{ backgroundColor: `${theme.textColor}05`, borderRadius: theme.borderRadius }}>
                    <h4 className="font-medium mb-2" style={{ color: theme.textColor }}>Payment Method</h4>
                    <p className="text-sm" style={{ color: `${theme.textColor}80` }}>
                      {paymentMethods.find(p => p.id === paymentMethod)?.name}
                    </p>
                    {paymentConfirmed && paymentMethod !== 'cod' && (
                      <p className="text-sm text-green-600 flex items-center gap-1 mt-1">
                        <CheckCircle2 size={14} /> Payment confirmed
                      </p>
                    )}
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Button 
                      variant="outline"
                      onClick={() => setCurrentStep('payment')}
                      className="flex-1"
                      style={{ borderRadius: theme.borderRadius }}
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={handleSubmitOrder}
                      disabled={isSubmitting}
                      className="flex-1 text-white hover:opacity-90"
                      style={{ 
                        background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        borderRadius: theme.borderRadius,
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          Placing Order...
                        </>
                      ) : (
                        <>Place Order - EGP {cartTotal.toFixed(2)}</>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div>
            <Card style={{ borderRadius: theme.borderRadius }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: theme.textColor }}>
                  <ShoppingCart className="w-5 h-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.product?.image_url || '/placeholder.svg'}
                        alt={item.product?.name}
                        className="w-16 h-16 object-cover rounded"
                        style={{ borderRadius: theme.borderRadius }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate" style={{ color: theme.textColor }}>
                          {item.product?.name}
                        </p>
                        <p className="text-xs" style={{ color: `${theme.textColor}70` }}>
                          Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-medium" style={{ color: theme.primaryColor }}>
                          EGP {(item.product?.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="border-t pt-4 mt-4 space-y-2" style={{ borderColor: `${theme.textColor}20` }}>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: `${theme.textColor}70` }}>Subtotal</span>
                      <span style={{ color: theme.textColor }}>EGP {cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: `${theme.textColor}70` }}>Shipping</span>
                      <span style={{ color: theme.textColor }}>Calculated at checkout</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2">
                      <span style={{ color: theme.textColor }}>Total</span>
                      <span style={{ color: theme.primaryColor }}>EGP {cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
};

export default StoreCheckout;
