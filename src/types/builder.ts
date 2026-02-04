// Website Builder Types

export interface SectionData {
  id: string;
  type: SectionType;
  order: number;
  props: Record<string, any>;
}

export type SectionType = 
  | 'header'
  | 'hero'
  | 'features'
  | 'products'
  | 'products-small'
  | 'testimonials'
  | 'cta'
  | 'contact'
  | 'gallery'
  | 'text'
  | 'footer';

export type LanguageSetting = 'en' | 'ar' | 'both';

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  font: string;
  borderRadius: string;
  language: LanguageSetting;
}

export interface WebsiteData {
  id: string;
  name: string;
  sections: SectionData[];
  theme: ThemeSettings;
  createdAt: string;
  updatedAt: string;
}

export const defaultTheme: ThemeSettings = {
  primaryColor: '#8B5CF6',
  secondaryColor: '#A78BFA',
  accentColor: '#F59E0B',
  backgroundColor: '#FFFFFF',
  textColor: '#1F2937',
  font: 'Poppins',
  borderRadius: '0.5rem',
  language: 'en'
};

// Section Props Interfaces
export interface HeaderSectionProps {
  logo: string;
  logoText: string;
  menuItems: Array<{ label: string; url: string }>;
}

export interface HeroSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonUrl: string;
  buttonDestination: 'products' | 'about' | 'contact' | 'custom';
  backgroundImage: string;
}

export interface FeaturesSectionProps {
  title: string;
  features: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

export interface ProductsSectionProps {
  title: string;
  categories: string[];
  gridSize: 'small' | 'large';
  products: Array<{
    name: string;
    price: string;
    image: string;
    description: string;
    category: string;
  }>;
}

export interface TestimonialsSectionProps {
  title: string;
  testimonials: Array<{
    name: string;
    role: string;
    content: string;
    avatar: string;
  }>;
}

export interface CTASectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonUrl: string;
}

export interface ContactSectionProps {
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  address: string;
}

export interface GallerySectionProps {
  title: string;
  images: Array<{
    url: string;
    alt: string;
  }>;
}

export interface TextSectionProps {
  title: string;
  content: string;
}

export interface FooterSectionProps {
  companyName: string;
  copyright: string;
  links: Array<{ label: string; url: string }>;
  socialLinks: Array<{ platform: string; url: string }>;
}

// Default props for each section
export const defaultSectionProps: Record<SectionType, Record<string, any>> = {
  header: {
    logo: '',
    logoText: 'Your Brand',
    menuItems: [
      { label: 'Home', url: '#' },
      { label: 'Products', url: '#products' },
      { label: 'About', url: '#about' },
      { label: 'Contact', url: '#contact' }
    ]
  } as HeaderSectionProps,
  
  hero: {
    title: 'Welcome to Our Store',
    subtitle: 'Discover amazing products at great prices',
    buttonText: 'Shop Now',
    buttonUrl: '/store/products',
    buttonDestination: 'products',
    backgroundImage: ''
  } as HeroSectionProps,
  
  features: {
    title: 'Why Choose Us',
    features: [
      { icon: 'star', title: 'Quality Products', description: 'Only the best for our customers' },
      { icon: 'truck', title: 'Fast Delivery', description: 'Get your order within 24 hours' },
      { icon: 'shield', title: 'Secure Payment', description: 'Your data is always protected' }
    ]
  } as FeaturesSectionProps,
  
  products: {
    title: 'Our Products',
    categories: ['All', 'Electronics', 'Clothing', 'Home', 'Accessories'],
    gridSize: 'large',
    products: [
      { name: 'Wireless Earbuds', price: '299 EGP', image: '', description: 'High-quality sound', category: 'Electronics' },
      { name: 'Smart Watch', price: '599 EGP', image: '', description: 'Track your fitness', category: 'Electronics' },
      { name: 'Phone Case', price: '99 EGP', image: '', description: 'Premium protection', category: 'Accessories' },
      { name: 'Cotton T-Shirt', price: '199 EGP', image: '', description: 'Comfortable fit', category: 'Clothing' },
      { name: 'Denim Jeans', price: '349 EGP', image: '', description: 'Classic style', category: 'Clothing' },
      { name: 'Table Lamp', price: '249 EGP', image: '', description: 'Modern design', category: 'Home' },
      { name: 'Throw Pillow', price: '149 EGP', image: '', description: 'Cozy comfort', category: 'Home' },
      { name: 'Leather Wallet', price: '199 EGP', image: '', description: 'Genuine leather', category: 'Accessories' },
    ]
  } as ProductsSectionProps,

  'products-small': {
    title: 'Featured Products',
    categories: ['All', 'Electronics', 'Clothing', 'Home', 'Accessories'],
    gridSize: 'small',
    products: [
      { name: 'Wireless Earbuds', price: '299 EGP', image: '', description: 'High-quality sound', category: 'Electronics' },
      { name: 'Smart Watch', price: '599 EGP', image: '', description: 'Track your fitness', category: 'Electronics' },
      { name: 'Phone Case', price: '99 EGP', image: '', description: 'Premium protection', category: 'Accessories' },
      { name: 'Cotton T-Shirt', price: '199 EGP', image: '', description: 'Comfortable fit', category: 'Clothing' },
    ]
  } as ProductsSectionProps,

  testimonials: {
    title: 'What Our Customers Say',
    testimonials: [
      { name: 'Ahmed Hassan', role: 'Customer', content: 'Great service and products!', avatar: '' },
      { name: 'Fatima Ali', role: 'Customer', content: 'Fast delivery and excellent quality.', avatar: '' }
    ]
  } as TestimonialsSectionProps,
  
  cta: {
    title: 'Ready to Get Started?',
    subtitle: 'Join thousands of happy customers today',
    buttonText: 'Get Started',
    buttonUrl: '#contact'
  } as CTASectionProps,
  
  contact: {
    title: 'Contact Us',
    subtitle: 'We\'d love to hear from you',
    email: 'info@yourstore.com',
    phone: '+20 123 456 7890',
    address: 'Cairo, Egypt'
  } as ContactSectionProps,
  
  gallery: {
    title: 'Gallery',
    images: [
      { url: '', alt: 'Image 1' },
      { url: '', alt: 'Image 2' },
      { url: '', alt: 'Image 3' }
    ]
  } as GallerySectionProps,
  
  text: {
    title: 'About Us',
    content: 'We are a passionate team dedicated to providing the best products and services to our customers.'
  } as TextSectionProps,
  
  footer: {
    companyName: 'Your Brand',
    copyright: '© 2026 All rights reserved',
    links: [
      { label: 'Privacy Policy', url: '/privacy' },
      { label: 'Terms of Service', url: '/terms' }
    ],
    socialLinks: [
      { platform: 'facebook', url: 'https://www.facebook.com/khansites1' },
      { platform: 'instagram', url: 'https://www.instagram.com/khansites1/' },
      { platform: 'linkedin', url: 'https://www.linkedin.com/company/khansites1' }
    ]
  } as FooterSectionProps
};

// Section metadata for the sidebar
export const sectionMetadata: Record<SectionType, { name: string; icon: string; category: string }> = {
  header: { name: 'Header', icon: 'layout', category: 'Layout' },
  hero: { name: 'Hero Banner', icon: 'image', category: 'Layout' },
  features: { name: 'Features', icon: 'star', category: 'Content' },
  products: { name: 'Products Grid', icon: 'shopping-cart', category: 'E-commerce' },
  'products-small': { name: 'Products Grid (Small)', icon: 'shopping-cart', category: 'E-commerce' },
  testimonials: { name: 'Testimonials', icon: 'message-square', category: 'Content' },
  cta: { name: 'Call to Action', icon: 'mouse-pointer', category: 'Content' },
  contact: { name: 'Contact Form', icon: 'mail', category: 'Forms' },
  gallery: { name: 'Image Gallery', icon: 'images', category: 'Media' },
  text: { name: 'Text Block', icon: 'type', category: 'Content' },
  footer: { name: 'Footer', icon: 'layout', category: 'Layout' }
};

// Page-specific available sections
export type PageView = 'home' | 'products' | 'about' | 'contact';

export const pageSections: Record<PageView, SectionType[]> = {
  home: ['header', 'hero', 'features', 'products', 'products-small', 'testimonials', 'cta', 'gallery', 'footer'],
  products: ['products', 'gallery', 'cta'],
  about: ['hero', 'text', 'features', 'testimonials', 'gallery'],
  contact: ['contact', 'text', 'gallery']
};

// Default sections for fixed-layout pages (non-home pages)
export const getDefaultPageSections = (page: PageView): SectionData[] => {
  const generateId = () => Math.random().toString(36).substr(2, 9);
  
  switch (page) {
    case 'products':
      return [
        { id: generateId(), type: 'products', order: 0, props: { ...defaultSectionProps.products } },
        { id: generateId(), type: 'cta', order: 1, props: { ...defaultSectionProps.cta } },
      ];
    case 'about':
      return [
        { id: generateId(), type: 'hero', order: 0, props: { ...defaultSectionProps.hero, title: 'About Us', subtitle: 'Learn more about our story and mission' } },
        { id: generateId(), type: 'text', order: 1, props: { ...defaultSectionProps.text } },
        { id: generateId(), type: 'features', order: 2, props: { ...defaultSectionProps.features, title: 'Our Values' } },
      ];
    case 'contact':
      return [
        { id: generateId(), type: 'contact', order: 0, props: { ...defaultSectionProps.contact } },
      ];
    default:
      return [];
  }
};

// Check if a page has a fixed layout (no drag/drop)
export const isFixedLayoutPage = (page: PageView): boolean => {
  return page !== 'home';
};
