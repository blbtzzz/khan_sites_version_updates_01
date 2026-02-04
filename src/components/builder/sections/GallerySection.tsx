import { GallerySectionProps, ThemeSettings, defaultTheme } from '@/types/builder';
import { Image as ImageIcon } from 'lucide-react';

interface Props {
  props: GallerySectionProps;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const GallerySection = ({ props, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';

  return (
    <section 
      className={isMobilePreview ? 'w-full py-8 px-3' : 'w-full py-16 px-6'}
      style={{ backgroundColor: theme.backgroundColor }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 
          className={isMobilePreview ? 'text-lg font-bold text-center mb-6' : 'text-3xl font-bold text-center mb-12'}
          style={{ color: theme.textColor }}
        >
          {props.title}
        </h2>
        
        <div className={isMobilePreview ? 'grid grid-cols-2 gap-2' : 'grid md:grid-cols-3 gap-4'}>
          {props.images.map((image, index) => (
            <div 
              key={index}
              className="aspect-square overflow-hidden flex items-center justify-center"
              style={{ 
                backgroundColor: `${theme.textColor}10`,
                borderRadius: theme.borderRadius
              }}
            >
              {image.url ? (
                <img 
                  src={image.url} 
                  alt={image.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              ) : (
                <ImageIcon 
                  className={isMobilePreview ? 'w-8 h-8' : 'w-12 h-12'}
                  style={{ color: theme.textColor, opacity: 0.4 }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
