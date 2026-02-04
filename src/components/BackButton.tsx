import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

interface BackButtonProps {
  to?: string;
  label?: string;
}

export const BackButton = ({ to = '/about', label }: BackButtonProps) => {
  const { t, isRTL } = useLanguage();
  const buttonLabel = label || t('nav.backToAbout');

  return (
    <Button
      asChild
      variant="ghost"
      size="sm"
      className="gap-2 text-muted-foreground hover:text-foreground"
    >
      <Link to={to}>
        <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
        {buttonLabel}
      </Link>
    </Button>
  );
};
