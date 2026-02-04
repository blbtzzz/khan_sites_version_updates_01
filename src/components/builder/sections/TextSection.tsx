import { TextSectionProps, ThemeSettings, defaultTheme } from '@/types/builder';

interface Props {
  props: TextSectionProps;
  theme?: ThemeSettings;
  deviceWidth?: 'desktop' | 'mobile';
}

const TextSection = ({ props, theme = defaultTheme, deviceWidth }: Props) => {
  const isMobilePreview = deviceWidth === 'mobile';

  return (
    <section 
      className={isMobilePreview ? 'w-full py-8 px-3' : 'w-full py-10 md:py-16 px-4 md:px-6'}
      style={{ backgroundColor: theme.backgroundColor }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 
          className={isMobilePreview ? 'text-lg font-bold text-center mb-4' : 'text-xl md:text-3xl font-bold text-center mb-4 md:mb-8'}
          style={{ color: theme.textColor }}
        >
          {props.title}
        </h2>
        <div 
          className={isMobilePreview ? 'prose prose-sm max-w-none text-center' : 'prose prose-sm md:prose-lg max-w-none text-center'}
          style={{ color: theme.textColor, opacity: 0.8 }}
        >
          <p className={isMobilePreview ? 'text-sm' : 'text-sm md:text-base'}>{props.content}</p>
        </div>
      </div>
    </section>
  );
};

export default TextSection;
