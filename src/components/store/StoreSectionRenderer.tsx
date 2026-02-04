import { SectionData, ThemeSettings, defaultTheme } from '@/types/builder';
import {
  HeaderSection,
  HeroSection,
  FeaturesSection,
  TestimonialsSection,
  CTASection,
  ContactSection,
  GallerySection,
  TextSection,
  FooterSection
} from '@/components/builder/sections';
import StoreProductsSection from './StoreProductsSection';

interface Props {
  section: SectionData;
  theme?: ThemeSettings;
}

const StoreSectionRenderer = ({ section, theme = defaultTheme }: Props) => {
  const renderSection = () => {
    switch (section.type) {
      case 'header':
        return <HeaderSection props={section.props as any} isPreview={false} theme={theme} />;
      case 'hero':
        return <HeroSection props={section.props as any} isPreview={false} theme={theme} />;
      case 'features':
        return <FeaturesSection props={section.props as any} theme={theme} />;
      case 'products':
      case 'products-small':
        // Products now fetch from database - just pass title and gridSize from section props
        return (
          <StoreProductsSection 
            theme={theme} 
            title={section.props?.title || 'Our Products'}
            gridSize={section.type === 'products-small' ? 'small' : (section.props?.gridSize || 'large')}
          />
        );
      case 'testimonials':
        return <TestimonialsSection props={section.props as any} theme={theme} />;
      case 'cta':
        return <CTASection props={section.props as any} isPreview={false} theme={theme} />;
      case 'contact':
        return <ContactSection props={section.props as any} theme={theme} />;
      case 'gallery':
        return <GallerySection props={section.props as any} theme={theme} />;
      case 'text':
        return <TextSection props={section.props as any} theme={theme} />;
      case 'footer':
        return <FooterSection props={section.props as any} theme={theme} />;
      default:
        return null;
    }
  };

  return renderSection();
};

export default StoreSectionRenderer;

export const renderStoreSections = (sections: SectionData[], theme?: ThemeSettings): React.ReactNode[] => {
  return sections
    .filter(s => s.type !== 'header' && s.type !== 'footer')
    .sort((a, b) => a.order - b.order)
    .map((section) => (
      <StoreSectionRenderer key={section.id} section={section} theme={theme} />
    ));
};
