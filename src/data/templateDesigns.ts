import { SectionData, defaultSectionProps, defaultTheme, ThemeSettings } from '@/types/builder';

// Import template images
import modernShopImg from '@/assets/templates/modern-shop.jpg';
import cafeDelightImg from '@/assets/templates/cafe-delight.jpg';
import fashionBoutiqueImg from '@/assets/templates/fashion-boutique.jpg';
import techStoreImg from '@/assets/templates/tech-store.jpg';
import serviceProImg from '@/assets/templates/service-pro.jpg';
import kioskExpressImg from '@/assets/templates/kiosk-express.jpg';
import restaurantMenuImg from '@/assets/templates/restaurant-menu.jpg';
import clothingStoreImg from '@/assets/templates/clothing-store.jpg';

const generateId = () => Math.random().toString(36).substr(2, 9);

export interface TemplateDesign {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  category: string;
  popular: boolean;
  image: string;
  sections: SectionData[];
  productsSections: SectionData[];
  aboutSections: SectionData[];
  contactSections: SectionData[];
  theme: ThemeSettings;
}

export const templateDesigns: TemplateDesign[] = [
  {
    id: 'scratch',
    name: 'Start from Scratch',
    nameAr: 'ابدأ من الصفر',
    description: 'Build your own custom design from a blank canvas',
    category: 'blank',
    popular: false,
    image: '',
    sections: [],
    productsSections: [],
    aboutSections: [],
    contactSections: [],
    theme: { ...defaultTheme }
  },
  {
    id: 'gift-shop',
    name: 'Gift Shop',
    nameAr: 'متجر الهدايا',
    description: 'Perfect for gift shops, souvenirs & handcraft stores',
    category: 'retail',
    popular: true,
    image: modernShopImg,
    sections: [
      { id: generateId(), type: 'header', order: 0, props: { ...defaultSectionProps.header, logoText: 'Gift Shop' } },
      { id: generateId(), type: 'hero', order: 1, props: { 
        ...defaultSectionProps.hero, 
        title: 'Unique Gifts & Treasures', 
        subtitle: 'Handcrafted souvenirs, gifts & treasures for every occasion',
        buttonText: 'Explore Collection'
      } },
      { id: generateId(), type: 'features', order: 2, props: { 
        ...defaultSectionProps.features,
        title: 'Why Shop With Us',
        features: [
          { icon: 'star', title: 'Handcrafted Quality', description: 'Genuine handmade products from local artisans' },
          { icon: 'truck', title: 'Fast Delivery', description: 'Quick shipping to your doorstep' },
          { icon: 'shield', title: 'Secure Payment', description: 'Multiple secure payment options available' }
        ]
      } },
      { id: generateId(), type: 'products', order: 3, props: { 
        ...defaultSectionProps.products,
        title: 'Featured Items',
        categories: ['All', 'Jewelry', 'Home Decor', 'Accessories', 'Art', 'Gifts']
      } },
      { id: generateId(), type: 'testimonials', order: 4, props: { 
        ...defaultSectionProps.testimonials,
        title: 'What Our Customers Say',
        testimonials: [
          { name: 'John Smith', role: 'Customer', content: 'Beautiful authentic pieces, exactly as described!', avatar: '' },
          { name: 'Sarah Johnson', role: 'Customer', content: 'Fast delivery and excellent quality craftsmanship.', avatar: '' }
        ]
      } },
      { id: generateId(), type: 'cta', order: 5, props: { 
        ...defaultSectionProps.cta,
        title: 'Visit Our Store',
        subtitle: 'Discover unique treasures for yourself or your loved ones'
      } },
      { id: generateId(), type: 'footer', order: 6, props: { ...defaultSectionProps.footer, companyName: 'Gift Shop' } }
    ],
    productsSections: [
      { id: generateId(), type: 'products', order: 0, props: { 
        ...defaultSectionProps.products,
        title: 'All Products',
        categories: ['All', 'Jewelry', 'Home Decor', 'Accessories', 'Art', 'Gifts']
      } }
    ],
    aboutSections: [
      { id: generateId(), type: 'hero', order: 0, props: { ...defaultSectionProps.hero, title: 'Our Story', subtitle: 'Curating unique gifts since generations' } },
      { id: generateId(), type: 'text', order: 1, props: { ...defaultSectionProps.text, title: 'About Us', content: 'We bring carefully curated gifts and treasures to your doorstep, featuring unique handcrafted items from talented artisans.' } }
    ],
    contactSections: [
      { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } }
    ],
    theme: {
      ...defaultTheme,
      primaryColor: '#7C3AED',
      secondaryColor: '#8B5CF6',
      accentColor: '#A78BFA',
      backgroundColor: '#F5F3FF'
    }
  },
  {
    id: 'cafe',
    name: 'Café',
    nameAr: 'كافيه',
    description: 'Ideal for coffee shops, bakeries & modern cafés',
    category: 'food',
    popular: true,
    image: cafeDelightImg,
    sections: [
      { id: generateId(), type: 'header', order: 0, props: { ...defaultSectionProps.header, logoText: 'Café' } },
      { id: generateId(), type: 'hero', order: 1, props: { 
        ...defaultSectionProps.hero, 
        title: 'Welcome to Our Café', 
        subtitle: 'Fresh coffee, delicious pastries & cozy atmosphere',
        buttonText: 'View Menu'
      } },
      { id: generateId(), type: 'products-small', order: 2, props: { 
        ...defaultSectionProps['products-small'], 
        title: 'Our Menu',
        categories: ['All', 'Hot Drinks', 'Cold Drinks', 'Pastries', 'Breakfast', 'Desserts']
      } },
      { id: generateId(), type: 'features', order: 3, props: { 
        ...defaultSectionProps.features,
        title: 'Why Choose Us',
        features: [
          { icon: 'coffee', title: 'Premium Coffee', description: 'Freshly roasted beans for the perfect cup' },
          { icon: 'clock', title: 'Quick Service', description: 'Ready in minutes, perfect for your busy day' },
          { icon: 'heart', title: 'Made Fresh Daily', description: 'All pastries baked fresh every morning' }
        ]
      } },
      { id: generateId(), type: 'gallery', order: 4, props: { ...defaultSectionProps.gallery, title: 'Our Atmosphere' } },
      { id: generateId(), type: 'testimonials', order: 5, props: { 
        ...defaultSectionProps.testimonials,
        testimonials: [
          { name: 'Michael Brown', role: 'Regular Customer', content: 'Best coffee in the neighborhood!', avatar: '' },
          { name: 'Emily Davis', role: 'Customer', content: 'The pastries are absolutely amazing. A must-try!', avatar: '' }
        ]
      } },
      { id: generateId(), type: 'contact', order: 6, props: { ...defaultSectionProps.contact, title: 'Visit Us' } },
      { id: generateId(), type: 'footer', order: 7, props: { ...defaultSectionProps.footer, companyName: 'Café' } }
    ],
    productsSections: [
      { id: generateId(), type: 'products', order: 0, props: { 
        ...defaultSectionProps.products, 
        title: 'Full Menu',
        categories: ['All', 'Hot Drinks', 'Cold Drinks', 'Pastries', 'Breakfast', 'Desserts']
      } }
    ],
    aboutSections: [
      { id: generateId(), type: 'hero', order: 0, props: { ...defaultSectionProps.hero, title: 'Our Story', subtitle: 'A passion for great coffee and community' } },
      { id: generateId(), type: 'text', order: 1, props: { ...defaultSectionProps.text, title: 'About Our Café', content: 'Since our founding, we\'ve been dedicated to serving the finest coffee and creating a welcoming space for our community.' } }
    ],
    contactSections: [
      { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } }
    ],
    theme: {
      ...defaultTheme,
      primaryColor: '#78350F',
      secondaryColor: '#92400E',
      accentColor: '#FCD34D',
      backgroundColor: '#FFFBEB'
    }
  },
  {
    id: 'fashion-boutique',
    name: 'Fashion Boutique',
    nameAr: 'بوتيك أزياء',
    description: 'Elegant template for fashion stores & clothing boutiques',
    category: 'fashion',
    popular: false,
    image: fashionBoutiqueImg,
    sections: [
      { id: generateId(), type: 'header', order: 0, props: { ...defaultSectionProps.header, logoText: 'Fashion Boutique' } },
      { id: generateId(), type: 'hero', order: 1, props: { 
        ...defaultSectionProps.hero, 
        title: 'Style Meets Elegance', 
        subtitle: 'Discover the latest fashion trends curated for the modern lifestyle',
        buttonText: 'Shop Collection'
      } },
      { id: generateId(), type: 'products', order: 2, props: { 
        ...defaultSectionProps.products, 
        title: 'New Arrivals',
        categories: ['All', 'Dresses', 'Tops', 'Bottoms', 'Accessories', 'Shoes']
      } },
      { id: generateId(), type: 'gallery', order: 3, props: { ...defaultSectionProps.gallery, title: 'Lookbook' } },
      { id: generateId(), type: 'features', order: 4, props: { 
        ...defaultSectionProps.features,
        title: 'Our Promise',
        features: [
          { icon: 'star', title: 'Premium Quality', description: 'Hand-selected fabrics and careful craftsmanship' },
          { icon: 'truck', title: 'Express Delivery', description: 'Fast shipping on all orders' },
          { icon: 'refresh', title: 'Easy Returns', description: '14-day hassle-free return policy' }
        ]
      } },
      { id: generateId(), type: 'testimonials', order: 5, props: { 
        ...defaultSectionProps.testimonials,
        testimonials: [
          { name: 'Jessica Miller', role: 'Fashion Blogger', content: 'Finally, a brand that understands modern style!', avatar: '' },
          { name: 'Amanda Wilson', role: 'Customer', content: 'Beautiful quality and the sizes fit perfectly.', avatar: '' }
        ]
      } },
      { id: generateId(), type: 'cta', order: 6, props: { ...defaultSectionProps.cta, title: 'Join Our VIP Club', subtitle: 'Get exclusive deals and early access to new collections' } },
      { id: generateId(), type: 'footer', order: 7, props: { ...defaultSectionProps.footer, companyName: 'Fashion Boutique' } }
    ],
    productsSections: [
      { id: generateId(), type: 'products', order: 0, props: { 
        ...defaultSectionProps.products,
        categories: ['All', 'Dresses', 'Tops', 'Bottoms', 'Accessories', 'Shoes']
      } }
    ],
    aboutSections: [
      { id: generateId(), type: 'hero', order: 0, props: { ...defaultSectionProps.hero, title: 'Our Vision', subtitle: 'Fashion with purpose, style with meaning' } },
      { id: generateId(), type: 'text', order: 1, props: { ...defaultSectionProps.text, title: 'About Us', content: 'We believe everyone deserves to feel confident and beautiful. Our collections blend international trends with timeless elegance.' } }
    ],
    contactSections: [
      { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } }
    ],
    theme: {
      ...defaultTheme,
      primaryColor: '#BE185D',
      secondaryColor: '#DB2777',
      accentColor: '#F472B6',
      backgroundColor: '#FDF2F8'
    }
  },
  {
    id: 'electronics-store',
    name: 'Electronics Store',
    nameAr: 'متجر إلكترونيات',
    description: 'Modern template for electronics & tech retailers',
    category: 'electronics',
    popular: false,
    image: techStoreImg,
    sections: [
      { id: generateId(), type: 'header', order: 0, props: { ...defaultSectionProps.header, logoText: 'Electronics Store' } },
      { id: generateId(), type: 'hero', order: 1, props: { 
        ...defaultSectionProps.hero, 
        title: 'Latest Tech, Best Prices', 
        subtitle: 'Your trusted electronics destination - Phones, Laptops & Accessories',
        buttonText: 'Shop Now'
      } },
      { id: generateId(), type: 'features', order: 2, props: { 
        ...defaultSectionProps.features, 
        title: 'Why Shop With Us',
        features: [
          { icon: 'shield', title: 'Official Warranty', description: 'All products come with official warranty' },
          { icon: 'truck', title: 'Fast Delivery', description: 'Quick delivery on all orders' },
          { icon: 'creditCard', title: 'Flexible Payment', description: 'Multiple payment options available' }
        ]
      } },
      { id: generateId(), type: 'products', order: 3, props: { 
        ...defaultSectionProps.products, 
        title: 'Featured Products',
        categories: ['All', 'Phones', 'Laptops', 'Tablets', 'Accessories', 'Gaming']
      } },
      { id: generateId(), type: 'testimonials', order: 4, props: { 
        ...defaultSectionProps.testimonials,
        testimonials: [
          { name: 'David Chen', role: 'Customer', content: 'Great prices and fast delivery. My new phone arrived in perfect condition!', avatar: '' },
          { name: 'Lisa Park', role: 'Customer', content: 'Excellent customer service and genuine products.', avatar: '' }
        ]
      } },
      { id: generateId(), type: 'cta', order: 5, props: { ...defaultSectionProps.cta, title: 'Subscribe & Save 10%', subtitle: 'Get exclusive tech deals delivered to your inbox' } },
      { id: generateId(), type: 'footer', order: 6, props: { ...defaultSectionProps.footer, companyName: 'Electronics Store' } }
    ],
    productsSections: [
      { id: generateId(), type: 'products', order: 0, props: { 
        ...defaultSectionProps.products,
        categories: ['All', 'Phones', 'Laptops', 'Tablets', 'Accessories', 'Gaming']
      } }
    ],
    aboutSections: [
      { id: generateId(), type: 'hero', order: 0, props: { ...defaultSectionProps.hero, title: 'About Us', subtitle: 'Your trusted tech partner' } },
      { id: generateId(), type: 'text', order: 1, props: { ...defaultSectionProps.text, title: 'Our Mission', content: 'We aim to make the latest technology accessible to everyone at competitive prices with excellent after-sales service.' } }
    ],
    contactSections: [
      { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } }
    ],
    theme: {
      ...defaultTheme,
      primaryColor: '#0369A1',
      secondaryColor: '#0EA5E9',
      accentColor: '#38BDF8',
      backgroundColor: '#F0F9FF'
    }
  },
  {
    id: 'services',
    name: 'Services',
    nameAr: 'خدمات',
    description: 'Service businesses - plumbers, electricians, cleaning & more',
    category: 'services',
    popular: true,
    image: serviceProImg,
    sections: [
      { id: generateId(), type: 'header', order: 0, props: { ...defaultSectionProps.header, logoText: 'Pro Services' } },
      { id: generateId(), type: 'hero', order: 1, props: { 
        ...defaultSectionProps.hero, 
        title: 'Professional Services', 
        subtitle: 'Trusted professionals for all your home and business needs',
        buttonText: 'Book Now'
      } },
      { id: generateId(), type: 'features', order: 2, props: { 
        ...defaultSectionProps.features, 
        title: 'Our Services',
        features: [
          { icon: 'wrench', title: 'Maintenance', description: 'Repairs, installations & maintenance services' },
          { icon: 'zap', title: 'Electrical Work', description: 'Wiring, repairs & safety inspections' },
          { icon: 'sparkles', title: 'Cleaning', description: 'Professional cleaning services' }
        ]
      } },
      { id: generateId(), type: 'testimonials', order: 3, props: { 
        ...defaultSectionProps.testimonials, 
        title: 'Client Reviews',
        testimonials: [
          { name: 'Robert Taylor', role: 'Homeowner', content: 'Quick response and professional work. Highly recommended!', avatar: '' },
          { name: 'Jennifer White', role: 'Customer', content: 'Very reliable and honest. I always call them for any repairs.', avatar: '' }
        ]
      } },
      { id: generateId(), type: 'gallery', order: 4, props: { ...defaultSectionProps.gallery, title: 'Our Work' } },
      { id: generateId(), type: 'contact', order: 5, props: { 
        ...defaultSectionProps.contact, 
        title: 'Request a Service',
        phone: '+1 234 567 8900'
      } },
      { id: generateId(), type: 'footer', order: 6, props: { ...defaultSectionProps.footer, companyName: 'Pro Services' } }
    ],
    productsSections: [],
    aboutSections: [
      { id: generateId(), type: 'hero', order: 0, props: { ...defaultSectionProps.hero, title: 'About Us', subtitle: 'Your trusted service partner' } },
      { id: generateId(), type: 'text', order: 1, props: { ...defaultSectionProps.text, title: 'Who We Are', content: 'We are a team of certified professionals dedicated to providing quality services. Available 24/7 for emergencies.' } }
    ],
    contactSections: [
      { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } }
    ],
    theme: {
      ...defaultTheme,
      primaryColor: '#047857',
      secondaryColor: '#059669',
      accentColor: '#34D399'
    }
  },
  {
    id: 'supermarket',
    name: 'Supermarket',
    nameAr: 'سوبرماركت',
    description: 'Perfect for grocery stores, mini-markets & convenience stores',
    category: 'retail',
    popular: false,
    image: kioskExpressImg,
    sections: [
      { id: generateId(), type: 'header', order: 0, props: { ...defaultSectionProps.header, logoText: 'Supermarket' } },
      { id: generateId(), type: 'hero', order: 1, props: { 
        ...defaultSectionProps.hero, 
        title: 'Your Neighborhood Store', 
        subtitle: 'Groceries, snacks & daily essentials delivered to your door',
        buttonText: 'Order Now'
      } },
      { id: generateId(), type: 'products-small', order: 2, props: { 
        ...defaultSectionProps['products-small'], 
        title: 'Popular Items',
        categories: ['All', 'Snacks', 'Drinks', 'Dairy', 'Groceries', 'Personal Care']
      } },
      { id: generateId(), type: 'features', order: 3, props: { 
        ...defaultSectionProps.features,
        title: 'Why Choose Us',
        features: [
          { icon: 'clock', title: 'Quick Delivery', description: 'Fast delivery to your area' },
          { icon: 'phone', title: 'Easy Ordering', description: 'Order via phone or online' },
          { icon: 'wallet', title: 'Cash on Delivery', description: 'Pay when you receive your order' }
        ]
      } },
      { id: generateId(), type: 'cta', order: 4, props: { ...defaultSectionProps.cta, title: 'Need Something?', subtitle: 'Call us or order online for fast delivery' } },
      { id: generateId(), type: 'footer', order: 5, props: { ...defaultSectionProps.footer, companyName: 'Supermarket' } }
    ],
    productsSections: [
      { id: generateId(), type: 'products', order: 0, props: { 
        ...defaultSectionProps.products,
        categories: ['All', 'Snacks', 'Drinks', 'Dairy', 'Groceries', 'Personal Care']
      } }
    ],
    aboutSections: [
      { id: generateId(), type: 'text', order: 0, props: { ...defaultSectionProps.text, title: 'About Us', content: 'We are your trusted neighborhood store, serving the community with quality products and fast delivery.' } }
    ],
    contactSections: [
      { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } }
    ],
    theme: {
      ...defaultTheme,
      primaryColor: '#EA580C',
      secondaryColor: '#F97316',
      accentColor: '#FCD34D'
    }
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    nameAr: 'مطعم',
    description: 'Full-service restaurants, diners & cuisine establishments',
    category: 'food',
    popular: false,
    image: restaurantMenuImg,
    sections: [
      { id: generateId(), type: 'header', order: 0, props: { ...defaultSectionProps.header, logoText: 'Restaurant' } },
      { id: generateId(), type: 'hero', order: 1, props: { 
        ...defaultSectionProps.hero, 
        title: 'Delicious Cuisine', 
        subtitle: 'Experience amazing flavors in a welcoming atmosphere',
        buttonText: 'View Menu'
      } },
      { id: generateId(), type: 'products', order: 2, props: { 
        ...defaultSectionProps.products, 
        title: 'Our Menu',
        categories: ['All', 'Main Dishes', 'Appetizers', 'Grills', 'Soups', 'Desserts', 'Drinks']
      } },
      { id: generateId(), type: 'gallery', order: 3, props: { ...defaultSectionProps.gallery, title: 'Our Atmosphere' } },
      { id: generateId(), type: 'testimonials', order: 4, props: { 
        ...defaultSectionProps.testimonials,
        testimonials: [
          { name: 'James Wilson', role: 'Food Lover', content: 'Incredible flavors and amazing service!', avatar: '' },
          { name: 'Maria Garcia', role: 'Regular Customer', content: 'Best dining experience in town, no debate!', avatar: '' }
        ]
      } },
      { id: generateId(), type: 'contact', order: 5, props: { ...defaultSectionProps.contact, title: 'Make a Reservation' } },
      { id: generateId(), type: 'footer', order: 6, props: { ...defaultSectionProps.footer, companyName: 'Restaurant' } }
    ],
    productsSections: [
      { id: generateId(), type: 'products', order: 0, props: { 
        ...defaultSectionProps.products, 
        title: 'Full Menu',
        categories: ['All', 'Main Dishes', 'Appetizers', 'Grills', 'Soups', 'Desserts', 'Drinks']
      } }
    ],
    aboutSections: [
      { id: generateId(), type: 'hero', order: 0, props: { ...defaultSectionProps.hero, title: 'Our Heritage', subtitle: 'A legacy of culinary excellence' } },
      { id: generateId(), type: 'text', order: 1, props: { ...defaultSectionProps.text, title: 'About Us', content: 'For years, we\'ve been perfecting the art of cuisine. Every dish tells a story of our culinary passion and dedication.' } }
    ],
    contactSections: [
      { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } }
    ],
    theme: {
      ...defaultTheme,
      primaryColor: '#7C2D12',
      secondaryColor: '#9A3412',
      accentColor: '#DC2626',
      backgroundColor: '#FEF2F2'
    }
  },
  {
    id: 'clothing-store',
    name: 'Clothing Store',
    nameAr: 'متجر ملابس',
    description: 'General clothing stores & casual wear retailers',
    category: 'fashion',
    popular: true,
    image: clothingStoreImg,
    sections: [
      { id: generateId(), type: 'header', order: 0, props: { ...defaultSectionProps.header, logoText: 'Clothing Store' } },
      { id: generateId(), type: 'hero', order: 1, props: { 
        ...defaultSectionProps.hero, 
        title: 'Quality Clothing', 
        subtitle: 'Comfortable, stylish clothing for the whole family',
        buttonText: 'Shop Collection'
      } },
      { id: generateId(), type: 'products', order: 2, props: { 
        ...defaultSectionProps.products, 
        title: 'New Arrivals',
        categories: ['All', 'Men', 'Women', 'Kids', 'T-Shirts', 'Pants', 'Accessories']
      } },
      { id: generateId(), type: 'features', order: 3, props: { 
        ...defaultSectionProps.features,
        title: 'Why Choose Us',
        features: [
          { icon: 'star', title: 'Premium Quality', description: 'The finest fabrics for lasting comfort' },
          { icon: 'heart', title: 'Local Brand', description: 'Supporting local manufacturers' },
          { icon: 'refresh', title: 'Easy Returns', description: '30-day return policy, no questions asked' }
        ]
      } },
      { id: generateId(), type: 'gallery', order: 4, props: { ...defaultSectionProps.gallery, title: 'Style Gallery' } },
      { id: generateId(), type: 'testimonials', order: 5, props: { 
        ...defaultSectionProps.testimonials,
        testimonials: [
          { name: 'Mark Johnson', role: 'Customer', content: 'Best quality t-shirts I\'ve ever owned. So soft and comfortable!', avatar: '' },
          { name: 'Rachel Green', role: 'Fashion Blogger', content: 'Love the quality and style of this brand.', avatar: '' }
        ]
      } },
      { id: generateId(), type: 'cta', order: 6, props: { ...defaultSectionProps.cta, title: 'Join Our Family', subtitle: 'Get 15% off your first order' } },
      { id: generateId(), type: 'footer', order: 7, props: { ...defaultSectionProps.footer, companyName: 'Clothing Store' } }
    ],
    productsSections: [
      { id: generateId(), type: 'products', order: 0, props: { 
        ...defaultSectionProps.products,
        categories: ['All', 'Men', 'Women', 'Kids', 'T-Shirts', 'Pants', 'Accessories']
      } }
    ],
    aboutSections: [
      { id: generateId(), type: 'hero', order: 0, props: { ...defaultSectionProps.hero, title: 'Our Story', subtitle: 'Celebrating quality and style' } },
      { id: generateId(), type: 'text', order: 1, props: { ...defaultSectionProps.text, title: 'About Us', content: 'We are proud to bring quality clothing at affordable prices. Each piece is crafted with care for your comfort and style.' } }
    ],
    contactSections: [
      { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } }
    ],
    theme: {
      ...defaultTheme,
      primaryColor: '#7C3AED',
      secondaryColor: '#8B5CF6',
      accentColor: '#A78BFA'
    }
  }
];

export const getTemplateById = (id: string): TemplateDesign | undefined => {
  return templateDesigns.find(t => t.id === id);
};
