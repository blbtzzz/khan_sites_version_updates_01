import { SectionType, sectionMetadata, PageView, pageSections } from '@/types/builder';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Layout, 
  Image, 
  Star, 
  ShoppingCart, 
  MessageSquare, 
  MousePointer, 
  Mail, 
  Images, 
  Type 
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Props {
  onAddSection: (type: SectionType) => void;
  currentPage: PageView;
}

const iconMap: Record<string, any> = {
  layout: Layout,
  image: Image,
  star: Star,
  'shopping-cart': ShoppingCart,
  'message-square': MessageSquare,
  'mouse-pointer': MousePointer,
  mail: Mail,
  images: Images,
  type: Type
};

// Translation key mapping for section types
const sectionTranslationKeys: Record<SectionType, string> = {
  header: 'section.header',
  hero: 'section.hero',
  features: 'section.features',
  products: 'section.products',
  'products-small': 'section.productsSmall',
  testimonials: 'section.testimonials',
  cta: 'section.cta',
  contact: 'section.contact',
  gallery: 'section.gallery',
  text: 'section.text',
  footer: 'section.footer'
};

// Translation key mapping for categories
const categoryTranslationKeys: Record<string, string> = {
  'Layout': 'category.layout',
  'Content': 'category.content',
  'E-commerce': 'category.ecommerce',
  'Forms': 'category.forms',
  'Media': 'category.media'
};

const SectionsList = ({ onAddSection, currentPage }: Props) => {
  const { t, isRTL } = useLanguage();
  
  // Get sections available for the current page
  const availableSections = pageSections[currentPage];
  
  // Filter section types to only those available for this page
  const sectionTypes = availableSections.filter(type => sectionMetadata[type]);

  const groupedSections = sectionTypes.reduce((acc, type) => {
    const category = sectionMetadata[type].category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(type);
    return acc;
  }, {} as Record<string, SectionType[]>);

  return (
    <ScrollArea className="h-[calc(100vh-200px)]">
      <div className={`space-y-6 ${isRTL ? 'pl-4' : 'pr-4'}`}>
        {Object.entries(groupedSections).map(([category, types]) => (
          <div key={category}>
            <h4 className={`text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3 ${isRTL ? 'text-end' : 'text-start'}`}>
              {t(categoryTranslationKeys[category] || category)}
            </h4>
            <div className="space-y-2">
              {types.map((type) => {
                const meta = sectionMetadata[type];
                const IconComponent = iconMap[meta.icon] || Layout;
                
                return (
                  <div
                    key={type}
                    onClick={() => onAddSection(type)}
                    className={`flex items-center gap-3 p-3 bg-background border border-border rounded-lg cursor-pointer hover:border-primary hover:bg-muted/50 transition-all ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="w-9 h-9 bg-gradient-primary rounded-lg flex items-center justify-center shrink-0">
                      <IconComponent size={18} className="text-primary-foreground" />
                    </div>
                    <div className={`flex-1 ${isRTL ? 'text-end' : 'text-start'}`}>
                      <p className="text-sm font-medium text-foreground">{t(sectionTranslationKeys[type])}</p>
                      <p className="text-xs text-muted-foreground">{t('builder.clickToAdd')}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
};

export default SectionsList;