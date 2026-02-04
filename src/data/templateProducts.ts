// Sample products for each template category
// These will be used as default products when a template is selected

export interface SampleProduct {
  name: string;
  nameAr: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export const templateProducts: Record<string, SampleProduct[]> = {
  // Gift Shop / Retail products
  'gift-shop': [
    { name: 'Handcrafted Brass Lamp', nameAr: 'فانوس نحاسي', description: 'Traditional Egyptian brass lamp with intricate designs', price: 450, category: 'Home Decor', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400' },
    { name: 'Ceramic Vase Set', nameAr: 'طقم فازات', description: 'Hand-painted ceramic vases', price: 280, category: 'Home Decor', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400' },
    { name: 'Silver Jewelry Box', nameAr: 'صندوق مجوهرات', description: 'Elegant silver-plated jewelry box', price: 350, category: 'Jewelry', image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400' },
    { name: 'Papyrus Art Frame', nameAr: 'لوحة بردي', description: 'Authentic papyrus art in wooden frame', price: 180, category: 'Art', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400' },
    { name: 'Leather Wallet', nameAr: 'محفظة جلد', description: 'Handmade leather wallet with Egyptian motifs', price: 220, category: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400' },
    { name: 'Scented Candle Set', nameAr: 'شموع معطرة', description: 'Set of 3 aromatic candles', price: 150, category: 'Gifts', image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=400' },
  ],

  // Café products
  'cafe': [
    { name: 'Turkish Coffee', nameAr: 'قهوة تركي', description: 'Traditional Turkish coffee with cardamom', price: 25, category: 'Hot Drinks', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
    { name: 'Cappuccino', nameAr: 'كابتشينو', description: 'Rich espresso with steamed milk foam', price: 35, category: 'Hot Drinks', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400' },
    { name: 'Iced Latte', nameAr: 'لاتيه مثلج', description: 'Cold espresso with fresh milk', price: 40, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
    { name: 'Fresh Orange Juice', nameAr: 'عصير برتقال', description: 'Freshly squeezed orange juice', price: 30, category: 'Cold Drinks', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400' },
    { name: 'Chocolate Croissant', nameAr: 'كرواسون شوكولاتة', description: 'Buttery croissant with chocolate filling', price: 28, category: 'Pastries', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
    { name: 'Cheese Fatayer', nameAr: 'فطائر جبنة', description: 'Fresh baked cheese pastry', price: 20, category: 'Pastries', image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400' },
    { name: 'Kunafa Slice', nameAr: 'كنافة', description: 'Traditional Egyptian dessert', price: 45, category: 'Desserts', image: 'https://images.unsplash.com/photo-1579888944880-d98341245702?w=400' },
    { name: 'Cheesecake', nameAr: 'تشيز كيك', description: 'Creamy New York style cheesecake', price: 50, category: 'Desserts', image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400' },
  ],

  // Fashion Boutique products
  'fashion-boutique': [
    { name: 'Elegant Evening Dress', nameAr: 'فستان سهرة', description: 'Stunning evening dress with modern design', price: 1200, category: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400' },
    { name: 'Casual Maxi Dress', nameAr: 'فستان كاجوال', description: 'Comfortable and stylish maxi dress', price: 650, category: 'Dresses', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400' },
    { name: 'Silk Blouse', nameAr: 'بلوزة حرير', description: 'Premium silk blouse in neutral colors', price: 450, category: 'Tops', image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400' },
    { name: 'Designer Handbag', nameAr: 'شنطة يد', description: 'Leather handbag with gold accents', price: 890, category: 'Accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400' },
    { name: 'Pearl Necklace', nameAr: 'عقد لؤلؤ', description: 'Elegant freshwater pearl necklace', price: 380, category: 'Accessories', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400' },
    { name: 'Heeled Sandals', nameAr: 'صندل كعب', description: 'Strappy heeled sandals', price: 520, category: 'Shoes', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400' },
  ],

  // Electronics Store products
  'electronics-store': [
    { name: 'iPhone 15 Pro', nameAr: 'آيفون 15 برو', description: 'Latest Apple iPhone with A17 chip', price: 52000, category: 'Phones', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400' },
    { name: 'Samsung Galaxy S24', nameAr: 'سامسونج جالاكسي', description: 'Flagship Android smartphone', price: 45000, category: 'Phones', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400' },
    { name: 'MacBook Air M3', nameAr: 'ماك بوك اير', description: '15-inch MacBook with M3 chip', price: 68000, category: 'Laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400' },
    { name: 'iPad Pro', nameAr: 'آيباد برو', description: '12.9-inch iPad Pro with M2 chip', price: 42000, category: 'Tablets', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400' },
    { name: 'AirPods Pro', nameAr: 'ايربودز برو', description: 'Active noise cancellation earbuds', price: 9500, category: 'Accessories', image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400' },
    { name: 'PS5 Console', nameAr: 'بلايستيشن 5', description: 'Sony PlayStation 5 gaming console', price: 28000, category: 'Gaming', image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400' },
  ],

  // Services products
  'services': [
    { name: 'Plumbing Repair', nameAr: 'إصلاح سباكة', description: 'Professional plumbing repair service', price: 200, category: 'Plumbing', image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400' },
    { name: 'AC Maintenance', nameAr: 'صيانة تكييف', description: 'AC cleaning and maintenance service', price: 350, category: 'AC Services', image: 'https://images.unsplash.com/photo-1631545806609-cd135be02e85?w=400' },
    { name: 'Electrical Wiring', nameAr: 'توصيلات كهربائية', description: 'Professional electrical wiring service', price: 400, category: 'Electrical', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400' },
    { name: 'Home Cleaning', nameAr: 'تنظيف منازل', description: 'Deep cleaning service for homes', price: 300, category: 'Cleaning', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400' },
    { name: 'Painting Service', nameAr: 'خدمة دهان', description: 'Interior and exterior painting', price: 500, category: 'Painting', image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400' },
    { name: 'Carpentry Work', nameAr: 'أعمال نجارة', description: 'Custom carpentry and repairs', price: 450, category: 'Carpentry', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400' },
  ],

  // Supermarket products
  'supermarket': [
    { name: 'Fresh Milk 1L', nameAr: 'حليب طازج', description: 'Full cream fresh milk', price: 28, category: 'Dairy', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400' },
    { name: 'Egyptian Bread', nameAr: 'عيش بلدي', description: 'Fresh traditional bread - 5 pieces', price: 5, category: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400' },
    { name: 'Basmati Rice 5kg', nameAr: 'أرز بسمتي', description: 'Premium quality basmati rice', price: 180, category: 'Groceries', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400' },
    { name: 'Coca Cola 2L', nameAr: 'كوكاكولا', description: 'Refreshing cola drink', price: 22, category: 'Drinks', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400' },
    { name: 'Chips Variety Pack', nameAr: 'شيبسي متنوع', description: 'Assorted chips flavors pack', price: 45, category: 'Snacks', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400' },
    { name: 'Eggs Tray (30)', nameAr: 'طبق بيض', description: 'Fresh farm eggs - 30 pieces', price: 95, category: 'Dairy', image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400' },
  ],

  // Restaurant products
  'restaurant': [
    { name: 'Koshary', nameAr: 'كشري', description: 'Traditional Egyptian koshary with crispy onions', price: 45, category: 'Main Dishes', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400' },
    { name: 'Mixed Grill Platter', nameAr: 'مشويات مشكلة', description: 'Assorted grilled meats with rice', price: 180, category: 'Grills', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400' },
    { name: 'Molokhia with Chicken', nameAr: 'ملوخية بالفراخ', description: 'Traditional molokhia with grilled chicken', price: 85, category: 'Main Dishes', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400' },
    { name: 'Fattah', nameAr: 'فتة', description: 'Rice and bread with meat and tomato sauce', price: 95, category: 'Main Dishes', image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400' },
    { name: 'Hummus & Tahini', nameAr: 'حمص وطحينة', description: 'Fresh hummus and tahini with pita', price: 35, category: 'Appetizers', image: 'https://images.unsplash.com/photo-1637949385162-e416fb080e33?w=400' },
    { name: 'Om Ali', nameAr: 'أم علي', description: 'Traditional Egyptian bread pudding', price: 55, category: 'Desserts', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400' },
    { name: 'Fresh Lemonade', nameAr: 'ليمون طازج', description: 'Freshly squeezed lemonade with mint', price: 25, category: 'Drinks', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400' },
  ],

  // Clothing Store products
  'clothing-store': [
    { name: 'Cotton T-Shirt', nameAr: 'تيشيرت قطن', description: '100% Egyptian cotton t-shirt', price: 180, category: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400' },
    { name: 'Denim Jeans', nameAr: 'جينز', description: 'Classic fit denim jeans', price: 450, category: 'Pants', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400' },
    { name: 'Casual Polo', nameAr: 'بولو كاجوال', description: 'Comfortable polo shirt', price: 220, category: 'T-Shirts', image: 'https://images.unsplash.com/photo-1625910513413-5fc45d11e0bb?w=400' },
    { name: 'Summer Dress', nameAr: 'فستان صيفي', description: 'Light and breezy summer dress', price: 380, category: 'Women', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400' },
    { name: 'Kids Outfit Set', nameAr: 'طقم أطفال', description: 'Matching top and bottom for kids', price: 280, category: 'Kids', image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400' },
    { name: 'Cotton Socks Pack', nameAr: 'شرابات قطن', description: 'Pack of 6 cotton socks', price: 90, category: 'Accessories', image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400' },
  ],
};

export const getProductsForTemplate = (templateId: string): SampleProduct[] => {
  return templateProducts[templateId] || [];
};

export const getCategoriesForTemplate = (templateId: string): string[] => {
  const products = templateProducts[templateId] || [];
  const categories = [...new Set(products.map(p => p.category))];
  return ['All', ...categories];
};
