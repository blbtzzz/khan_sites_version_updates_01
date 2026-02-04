import { useState } from 'react';
import { SectionData, SectionType } from '@/types/builder';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Upload, X, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Props {
  section: SectionData;
  onUpdate: (props: Record<string, any>) => void;
}

const PropertyEditor = ({ section, onUpdate }: Props) => {
  const { t, isRTL } = useLanguage();
  const [uploadingKeys, setUploadingKeys] = useState<Set<string>>(new Set());
  
  const updateProp = (key: string, value: any) => {
    onUpdate({ ...section.props, [key]: value });
  };

  const updateArrayItem = (arrayKey: string, index: number, itemKey: string, value: any) => {
    const newArray = [...section.props[arrayKey]];
    newArray[index] = { ...newArray[index], [itemKey]: value };
    updateProp(arrayKey, newArray);
  };

  const removeArrayItem = (arrayKey: string, index: number) => {
    const newArray = section.props[arrayKey].filter((_: any, i: number) => i !== index);
    updateProp(arrayKey, newArray);
  };

  const uploadImage = async (file: File, uploadKey: string): Promise<string | null> => {
    setUploadingKeys(prev => new Set(prev).add(uploadKey));
    
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${section.id}/${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('website-assets')
        .upload(filePath, file);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        toast.error(isRTL ? 'فشل رفع الصورة' : 'Failed to upload image');
        return null;
      }

      const { data: urlData } = supabase.storage
        .from('website-assets')
        .getPublicUrl(filePath);

      return urlData.publicUrl;
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(isRTL ? 'فشل رفع الصورة' : 'Failed to upload image');
      return null;
    } finally {
      setUploadingKeys(prev => {
        const newSet = new Set(prev);
        newSet.delete(uploadKey);
        return newSet;
      });
    }
  };

  const handleImageUpload = (propKey: string, onSuccess?: (url: string) => void) => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = await uploadImage(file, propKey);
    if (url) {
      if (onSuccess) {
        onSuccess(url);
      } else {
        updateProp(propKey, url);
      }
      toast.success(isRTL ? 'تم رفع الصورة بنجاح' : 'Image uploaded successfully');
    }
  };

  const handleArrayImageUpload = (arrayKey: string, index: number, itemKey: string) => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const uploadKey = `${arrayKey}-${index}-${itemKey}`;
    const url = await uploadImage(file, uploadKey);
    if (url) {
      updateArrayItem(arrayKey, index, itemKey, url);
      toast.success(isRTL ? 'تم رفع الصورة بنجاح' : 'Image uploaded successfully');
    }
  };

  const renderImageUploader = (label: string, propKey: string, placeholder?: string) => {
    const isUploading = uploadingKeys.has(propKey);
    const currentValue = section.props[propKey];
    
    return (
      <div>
        <Label>{label}</Label>
        {currentValue ? (
          <div className="mt-2 relative">
            <img 
              src={currentValue} 
              alt="Preview" 
              className="w-full h-32 object-cover rounded-lg border border-border"
            />
            <Button
              variant="destructive"
              size="icon"
              className={`absolute top-2 ${isRTL ? 'left-2' : 'right-2'} h-6 w-6`}
              onClick={() => updateProp(propKey, '')}
            >
              <X size={12} />
            </Button>
          </div>
        ) : (
          <div className="mt-2">
            <label className={`border-2 border-dashed border-border rounded-lg p-4 text-center cursor-pointer hover:border-primary/50 transition-colors block ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload(propKey)}
                className="hidden"
                disabled={isUploading}
              />
              {isUploading ? (
                <Loader2 className="w-6 h-6 text-muted-foreground mx-auto mb-2 animate-spin" />
              ) : (
                <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
              )}
              <p className="text-xs text-muted-foreground">
                {isUploading ? (isRTL ? 'جاري الرفع...' : 'Uploading...') : t('prop.clickToUpload')}
              </p>
            </label>
            <div className="mt-2">
              <Input
                value={currentValue || ''}
                onChange={(e) => updateProp(propKey, e.target.value)}
                placeholder={placeholder || t('prop.orEnterImageUrl')}
                className="text-xs"
                dir="ltr"
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderArrayImageUploader = (arrayKey: string, index: number, itemKey: string, currentValue: string, placeholder?: string) => {
    const uploadKey = `${arrayKey}-${index}-${itemKey}`;
    const isUploading = uploadingKeys.has(uploadKey);
    
    return (
      <div className="space-y-2">
        {currentValue ? (
          <div className="relative">
            <img 
              src={currentValue} 
              alt="Preview" 
              className="w-full h-20 object-cover rounded-lg border border-border"
            />
            <Button
              variant="destructive"
              size="icon"
              className={`absolute top-1 ${isRTL ? 'left-1' : 'right-1'} h-5 w-5`}
              onClick={() => updateArrayItem(arrayKey, index, itemKey, '')}
            >
              <X size={10} />
            </Button>
          </div>
        ) : (
          <label className={`border-2 border-dashed border-border rounded-lg p-3 text-center cursor-pointer hover:border-primary/50 transition-colors block ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}>
            <input
              type="file"
              accept="image/*"
              onChange={handleArrayImageUpload(arrayKey, index, itemKey)}
              className="hidden"
              disabled={isUploading}
            />
            {isUploading ? (
              <Loader2 className="w-4 h-4 text-muted-foreground mx-auto animate-spin" />
            ) : (
              <Upload className="w-4 h-4 text-muted-foreground mx-auto" />
            )}
            <p className="text-xs text-muted-foreground mt-1">
              {isUploading ? (isRTL ? 'جاري الرفع...' : 'Uploading...') : t('prop.clickToUpload')}
            </p>
          </label>
        )}
        <Input
          value={currentValue || ''}
          onChange={(e) => updateArrayItem(arrayKey, index, itemKey, e.target.value)}
          placeholder={placeholder || t('prop.orEnterImageUrl')}
          className="text-xs"
          dir="ltr"
        />
      </div>
    );
  };

  const renderHeaderEditor = () => (
    <div className="space-y-4">
      {renderImageUploader(t('prop.logoImageUrl'), 'logo', 'https://example.com/logo.png')}
      <div>
        <Label>{t('prop.brandName')}</Label>
        <Input
          value={section.props.logoText || ''}
          onChange={(e) => updateProp('logoText', e.target.value)}
        />
      </div>
      <Separator />
      <div>
        <Label className="mb-2 block">{t('prop.menuItems')}</Label>
        {section.props.menuItems?.map((item: any, index: number) => (
          <div key={index} className={`flex gap-2 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Input
              value={item.label}
              onChange={(e) => updateArrayItem('menuItems', index, 'label', e.target.value)}
              placeholder={t('prop.label')}
              className="flex-1"
            />
            <Input
              value={item.url}
              onChange={(e) => updateArrayItem('menuItems', index, 'url', e.target.value)}
              placeholder={t('prop.url')}
              className="flex-1"
              dir="ltr"
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderHeroEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.title')}</Label>
        <Input
          value={section.props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.subtitle')}</Label>
        <Textarea
          value={section.props.subtitle || ''}
          onChange={(e) => updateProp('subtitle', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.buttonText')}</Label>
        <Input
          value={section.props.buttonText || ''}
          onChange={(e) => updateProp('buttonText', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.buttonDestination')}</Label>
        <Select 
          value={section.props.buttonDestination || 'products'} 
          onValueChange={(value) => updateProp('buttonDestination', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t('prop.selectDestination')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="products">{t('prop.productsPage')}</SelectItem>
            <SelectItem value="about">{t('prop.aboutPage')}</SelectItem>
            <SelectItem value="contact">{t('prop.contactPage')}</SelectItem>
            <SelectItem value="custom">{t('prop.customUrl')}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {section.props.buttonDestination === 'custom' && (
        <div>
          <Label>{t('prop.customUrl')}</Label>
          <Input
            value={section.props.buttonUrl || ''}
            onChange={(e) => updateProp('buttonUrl', e.target.value)}
            placeholder="https://example.com or /page"
            dir="ltr"
          />
        </div>
      )}
      {renderImageUploader(t('prop.backgroundImage'), 'backgroundImage', 'https://example.com/image.jpg')}
    </div>
  );

  const renderFeaturesEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.sectionTitle')}</Label>
        <Input
          value={section.props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
        />
      </div>
      <Separator />
      <div>
        <Label className="mb-2 block">{t('prop.features')}</Label>
        {section.props.features?.map((feature: any, index: number) => (
          <div key={index} className="p-3 bg-muted/50 rounded-lg mb-3 space-y-2">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <span className="text-sm font-medium">{t('prop.feature')} {index + 1}</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => removeArrayItem('features', index)}
              >
                <Trash2 size={14} />
              </Button>
            </div>
            <Select 
              value={feature.icon} 
              onValueChange={(value) => updateArrayItem('features', index, 'icon', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={t('prop.selectIcon')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="star">{t('icon.star')}</SelectItem>
                <SelectItem value="truck">{t('icon.truck')}</SelectItem>
                <SelectItem value="shield">{t('icon.shield')}</SelectItem>
                <SelectItem value="zap">{t('icon.zap')}</SelectItem>
                <SelectItem value="heart">{t('icon.heart')}</SelectItem>
                <SelectItem value="award">{t('icon.award')}</SelectItem>
              </SelectContent>
            </Select>
            <Input
              value={feature.title}
              onChange={(e) => updateArrayItem('features', index, 'title', e.target.value)}
              placeholder={t('prop.featureTitle')}
            />
            <Textarea
              value={feature.description}
              onChange={(e) => updateArrayItem('features', index, 'description', e.target.value)}
              placeholder={t('prop.featureDescription')}
              rows={2}
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderProductsEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.sectionTitle')}</Label>
        <Input
          value={section.props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.gridSize')}</Label>
        <Select 
          value={section.props.gridSize || 'large'} 
          onValueChange={(value) => updateProp('gridSize', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder={t('prop.selectGridSize')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="small">{t('prop.smallCards')}</SelectItem>
            <SelectItem value="large">{t('prop.largeCards')}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Separator />
      <div>
        <Label className="mb-2 block">{t('prop.products')}</Label>
        {section.props.products?.map((product: any, index: number) => (
          <div key={index} className="p-3 bg-muted/50 rounded-lg mb-3 space-y-2">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <span className="text-sm font-medium">{t('prop.product')} {index + 1}</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => removeArrayItem('products', index)}
              >
                <Trash2 size={14} />
              </Button>
            </div>
            <Input
              value={product.name}
              onChange={(e) => updateArrayItem('products', index, 'name', e.target.value)}
              placeholder={t('prop.productName')}
            />
            <Input
              value={product.price}
              onChange={(e) => updateArrayItem('products', index, 'price', e.target.value)}
              placeholder={t('prop.priceExample')}
            />
            {renderArrayImageUploader('products', index, 'image', product.image, t('prop.imageUrl'))}
            <Textarea
              value={product.description}
              onChange={(e) => updateArrayItem('products', index, 'description', e.target.value)}
              placeholder={t('prop.description')}
              rows={2}
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderTestimonialsEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.sectionTitle')}</Label>
        <Input
          value={section.props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
        />
      </div>
      <Separator />
      <div>
        <Label className="mb-2 block">{t('prop.testimonials')}</Label>
        {section.props.testimonials?.map((testimonial: any, index: number) => (
          <div key={index} className="p-3 bg-muted/50 rounded-lg mb-3 space-y-2">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <span className="text-sm font-medium">{t('prop.testimonial')} {index + 1}</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => removeArrayItem('testimonials', index)}
              >
                <Trash2 size={14} />
              </Button>
            </div>
            <Input
              value={testimonial.name}
              onChange={(e) => updateArrayItem('testimonials', index, 'name', e.target.value)}
              placeholder={t('prop.name')}
            />
            <Input
              value={testimonial.role}
              onChange={(e) => updateArrayItem('testimonials', index, 'role', e.target.value)}
              placeholder={t('prop.role')}
            />
            <Textarea
              value={testimonial.content}
              onChange={(e) => updateArrayItem('testimonials', index, 'content', e.target.value)}
              placeholder={t('prop.testimonialContent')}
              rows={2}
            />
            {renderArrayImageUploader('testimonials', index, 'avatar', testimonial.avatar, t('prop.avatarUrl'))}
          </div>
        ))}
      </div>
    </div>
  );

  const renderCTAEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.title')}</Label>
        <Input
          value={section.props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.subtitle')}</Label>
        <Textarea
          value={section.props.subtitle || ''}
          onChange={(e) => updateProp('subtitle', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.buttonText')}</Label>
        <Input
          value={section.props.buttonText || ''}
          onChange={(e) => updateProp('buttonText', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.buttonUrl')}</Label>
        <Input
          value={section.props.buttonUrl || ''}
          onChange={(e) => updateProp('buttonUrl', e.target.value)}
          dir="ltr"
        />
      </div>
    </div>
  );

  const renderContactEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.title')}</Label>
        <Input
          value={section.props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.subtitle')}</Label>
        <Textarea
          value={section.props.subtitle || ''}
          onChange={(e) => updateProp('subtitle', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.email')}</Label>
        <Input
          value={section.props.email || ''}
          onChange={(e) => updateProp('email', e.target.value)}
          dir="ltr"
        />
      </div>
      <div>
        <Label>{t('prop.phone')}</Label>
        <Input
          value={section.props.phone || ''}
          onChange={(e) => updateProp('phone', e.target.value)}
          dir="ltr"
        />
      </div>
      <div>
        <Label>{t('prop.address')}</Label>
        <Textarea
          value={section.props.address || ''}
          onChange={(e) => updateProp('address', e.target.value)}
        />
      </div>
    </div>
  );

  const renderGalleryEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.sectionTitle')}</Label>
        <Input
          value={section.props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
        />
      </div>
      <Separator />
      <div>
        <Label className="mb-2 block">{t('prop.images')}</Label>
        {section.props.images?.map((image: any, index: number) => (
          <div key={index} className="p-3 bg-muted/50 rounded-lg mb-3 space-y-2">
            <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
              <span className="text-sm font-medium">{t('prop.image')} {index + 1}</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => removeArrayItem('images', index)}
              >
                <Trash2 size={14} />
              </Button>
            </div>
            {renderArrayImageUploader('images', index, 'url', image.url, t('prop.imageUrl'))}
            <Input
              value={image.alt}
              onChange={(e) => updateArrayItem('images', index, 'alt', e.target.value)}
              placeholder={t('prop.altText')}
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderTextEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.title')}</Label>
        <Input
          value={section.props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.content')}</Label>
        <Textarea
          value={section.props.content || ''}
          onChange={(e) => updateProp('content', e.target.value)}
          rows={6}
        />
      </div>
    </div>
  );

  const renderFooterEditor = () => (
    <div className="space-y-4">
      <div>
        <Label>{t('prop.companyName')}</Label>
        <Input
          value={section.props.companyName || ''}
          onChange={(e) => updateProp('companyName', e.target.value)}
        />
      </div>
      <div>
        <Label>{t('prop.copyrightText')}</Label>
        <Input
          value={section.props.copyright || ''}
          onChange={(e) => updateProp('copyright', e.target.value)}
        />
      </div>
      <Separator />
      <div>
        <Label className="mb-2 block">{t('prop.footerLinks')}</Label>
        {section.props.links?.map((link: any, index: number) => (
          <div key={index} className={`flex gap-2 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Input
              value={link.label}
              onChange={(e) => updateArrayItem('links', index, 'label', e.target.value)}
              placeholder={t('prop.label')}
              className="flex-1"
            />
            <Input
              value={link.url}
              onChange={(e) => updateArrayItem('links', index, 'url', e.target.value)}
              placeholder={t('prop.url')}
              className="flex-1"
              dir="ltr"
            />
          </div>
        ))}
      </div>
      <Separator />
      <div>
        <Label className="mb-2 block">{t('prop.socialLinks')}</Label>
        {section.props.socialLinks?.map((social: any, index: number) => (
          <div key={index} className={`flex gap-2 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Select 
              value={social.platform} 
              onValueChange={(value) => updateArrayItem('socialLinks', index, 'platform', value)}
            >
              <SelectTrigger className="flex-1">
                <SelectValue placeholder={t('prop.platform')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
              </SelectContent>
            </Select>
            <Input
              value={social.url}
              onChange={(e) => updateArrayItem('socialLinks', index, 'url', e.target.value)}
              placeholder={t('prop.url')}
              className="flex-1"
              dir="ltr"
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderEditor = () => {
    switch (section.type) {
      case 'header':
        return renderHeaderEditor();
      case 'hero':
        return renderHeroEditor();
      case 'features':
        return renderFeaturesEditor();
      case 'products':
      case 'products-small':
        return renderProductsEditor();
      case 'testimonials':
        return renderTestimonialsEditor();
      case 'cta':
        return renderCTAEditor();
      case 'contact':
        return renderContactEditor();
      case 'gallery':
        return renderGalleryEditor();
      case 'text':
        return renderTextEditor();
      case 'footer':
        return renderFooterEditor();
      default:
        return <p className="text-muted-foreground">{t('builder.noEditorAvailable')}</p>;
    }
  };

  return (
    <ScrollArea className="h-[calc(100vh-200px)]">
      <div className={isRTL ? 'pl-4' : 'pr-4'}>
        {renderEditor()}
      </div>
    </ScrollArea>
  );
};

export default PropertyEditor;