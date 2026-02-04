import { SectionData, ThemeSettings, defaultTheme } from '@/types/builder';
import {
  HeaderSection,
  HeroSection,
  FeaturesSection,
  ProductsSection,
  TestimonialsSection,
  CTASection,
  ContactSection,
  GallerySection,
  TextSection,
  FooterSection
} from './sections';

interface Props {
  section: SectionData;
  isPreview?: boolean;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const SectionRenderer = ({ section, isPreview = false, theme = defaultTheme, deviceWidth }: Props) => {
  const renderSection = () => {
    switch (section.type) {
      case 'header':
        return <HeaderSection props={section.props as any} isPreview={isPreview} theme={theme} deviceWidth={deviceWidth} />;
      case 'hero':
        return <HeroSection props={section.props as any} isPreview={isPreview} theme={theme} deviceWidth={deviceWidth} />;
      case 'features':
        return <FeaturesSection props={section.props as any} theme={theme} deviceWidth={deviceWidth} />;
      case 'products':
      case 'products-small':
        return <ProductsSection props={section.props as any} theme={theme} deviceWidth={deviceWidth} />;
      case 'testimonials':
        return <TestimonialsSection props={section.props as any} theme={theme} deviceWidth={deviceWidth} />;
      case 'cta':
        return <CTASection props={section.props as any} isPreview={isPreview} theme={theme} deviceWidth={deviceWidth} />;
      case 'contact':
        return <ContactSection props={section.props as any} theme={theme} deviceWidth={deviceWidth} />;
      case 'gallery':
        return <GallerySection props={section.props as any} theme={theme} deviceWidth={deviceWidth} />;
      case 'text':
        return <TextSection props={section.props as any} theme={theme} deviceWidth={deviceWidth} />;
      case 'footer':
        return <FooterSection props={section.props as any} theme={theme} deviceWidth={deviceWidth} />;
      default:
        return null;
    }
  };

  return renderSection();
};

export default SectionRenderer;

export const regenerateWebsite = (sections: SectionData[], theme?: ThemeSettings): React.ReactNode[] => {
  return sections
    .sort((a, b) => a.order - b.order)
    .map((section) => (
      <SectionRenderer key={section.id} section={section} theme={theme} />
    ));
};
