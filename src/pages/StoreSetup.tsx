import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Check, Upload, Store, Globe, Phone, MapPin, X, Image } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useToast } from '@/hooks/use-toast';
import { useUserSettings } from '@/hooks/useUserSettings';
import { useUserStorage, STORAGE_KEYS } from '@/hooks/useUserStorage';

const StoreSetup = () => {
  const { settings, updateSettings } = useUserSettings();
  const { getItem, setItem, isReady: storageReady } = useUserStorage();
  const [storeData, setStoreData] = useState({
    storeName: '',
    storeNameAr: '',
    description: '',
    descriptionAr: '',
    category: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    subdomain: '',
  });
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Load existing website data and sync with user settings
  useEffect(() => {
    if (!storageReady) return;
    
    const savedData = getItem<any>(STORAGE_KEYS.WEBSITE_DRAFT);
    if (savedData) {
      if (savedData.name) {
        setStoreData(prev => ({
          ...prev,
          storeName: savedData.name,
          subdomain: savedData.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
        }));
      }
      if (savedData.logo) {
        setLogoPreview(savedData.logo);
      }
    } else if (settings.storeName && settings.storeName !== 'My Store') {
      // Use settings store name if no draft exists
      setStoreData(prev => ({
        ...prev,
        storeName: settings.storeName,
        subdomain: settings.storeName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
      }));
    }
  }, [storageReady, settings.storeName, getItem]);

  const categories = [
    'Retail Shop',
    'Supermarket',
    'Fashion & Clothing',
    'Electronics',
    'Food & Restaurant',
    'Café & Coffee',
    'Health & Beauty',
    'Home & Furniture',
    'Services',
    'Other'
  ];

  const cities = [
    'Cairo',
    'Alexandria',
    'Giza',
    'Shubra El Kheima',
    'Port Said',
    'Suez',
    'Luxor',
    'Aswan',
    'Mansoura',
    'Tanta',
    'Other'
  ];

  const handleInputChange = (field: string, value: string) => {
    setStoreData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (PNG, JPG, etc.)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 2MB",
        variant: "destructive",
      });
      return;
    }

    // Create preview URL
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setLogoPreview(dataUrl);
      toast({
        title: "Logo uploaded",
        description: "Your logo has been added successfully",
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Load existing website data and update with store info
    let websiteData: any = getItem(STORAGE_KEYS.WEBSITE_DRAFT) || {};

    // Update website data with store info
    const updatedWebsiteData = {
      ...websiteData,
      id: websiteData.id || Math.random().toString(36).substr(2, 9),
      name: storeData.storeName || websiteData.name || 'My Website',
      nameAr: storeData.storeNameAr,
      description: storeData.description,
      descriptionAr: storeData.descriptionAr,
      category: storeData.category,
      phone: storeData.phone,
      email: storeData.email,
      address: storeData.address,
      city: storeData.city,
      subdomain: storeData.subdomain,
      logo: logoPreview,
      status: 'Draft',
      createdAt: websiteData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setItem(STORAGE_KEYS.WEBSITE_DRAFT, updatedWebsiteData);

    // Add to websites list for My Websites page
    let websitesList: any[] = getItem(STORAGE_KEYS.USER_WEBSITES) || [];

    // Check if website already exists
    const existingIndex = websitesList.findIndex(w => w.id === updatedWebsiteData.id);
    if (existingIndex >= 0) {
      websitesList[existingIndex] = updatedWebsiteData;
    } else {
      websitesList.push(updatedWebsiteData);
    }

    setItem(STORAGE_KEYS.USER_WEBSITES, websitesList);
    
    // Sync store name to user settings
    if (storeData.storeName) {
      await updateSettings({ 
        storeName: storeData.storeName,
        storeUrl: storeData.subdomain ? `${storeData.subdomain}.khan.eg` : undefined
      });
    }
    
    toast({
      title: "Store created successfully!",
      description: "Welcome to your website builder. Let's start building!",
    });
    
    navigate('/dashboard/builder');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-medium">
              <Check size={16} />
            </div>
            <span className="text-sm text-muted-foreground">Account</span>
          </div>
          <div className="w-12 h-0.5 bg-secondary mx-2" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-medium">
              <Check size={16} />
            </div>
            <span className="text-sm text-muted-foreground">Payment</span>
          </div>
          <div className="w-12 h-0.5 bg-secondary mx-2" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-medium">
              <Check size={16} />
            </div>
            <span className="text-sm text-muted-foreground">Template</span>
          </div>
          <div className="w-12 h-0.5 bg-secondary mx-2" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">4</div>
            <span className="text-sm font-medium text-foreground">Store Info</span>
          </div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link to="/onboarding/templates" className="inline-flex items-center gap-2 mb-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} />
              Back to Templates
            </Link>
            <h1 className="text-3xl font-bold text-foreground">Set Up Your Store</h1>
            <p className="text-muted-foreground">Tell us about your business to personalize your website</p>
          </div>
          <LanguageToggle />
        </div>

        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Basic Info */}
              <Card className="shadow-medium border-0 backdrop-blur-sm bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Store className="w-5 h-5 text-primary" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="storeName">Store Name (English)</Label>
                      <Input
                        id="storeName"
                        placeholder="My Amazing Store"
                        value={storeData.storeName}
                        onChange={(e) => handleInputChange('storeName', e.target.value)}
                        required
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="storeNameAr">Store Name (Arabic)</Label>
                      <Input
                        id="storeNameAr"
                        placeholder="متجري الرائع"
                        value={storeData.storeNameAr}
                        onChange={(e) => handleInputChange('storeNameAr', e.target.value)}
                        className="h-11 text-right"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Business Category</Label>
                    <Select 
                      value={storeData.category} 
                      onValueChange={(value) => handleInputChange('category', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat.toLowerCase().replace(/\s+/g, '-')}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="description">Description (English)</Label>
                      <Textarea
                        id="description"
                        placeholder="Tell customers about your business..."
                        value={storeData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="descriptionAr">Description (Arabic)</Label>
                      <Textarea
                        id="descriptionAr"
                        placeholder="أخبر العملاء عن نشاطك التجاري..."
                        value={storeData.descriptionAr}
                        onChange={(e) => handleInputChange('descriptionAr', e.target.value)}
                        rows={3}
                        className="text-right"
                        dir="rtl"
                      />
                    </div>
                  </div>

                  {/* Logo Upload */}
                  <div className="space-y-2">
                    <Label>Store Logo</Label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                      id="logo-upload"
                    />
                    {logoPreview ? (
                      <div className="relative inline-block">
                        <img 
                          src={logoPreview} 
                          alt="Logo preview" 
                          className="w-32 h-32 object-contain border rounded-lg bg-muted"
                        />
                        <button
                          type="button"
                          onClick={handleRemoveLogo}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center hover:opacity-80"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <label 
                        htmlFor="logo-upload"
                        className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer block"
                      >
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PNG, JPG up to 2MB
                        </p>
                      </label>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="shadow-medium border-0 backdrop-blur-sm bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5 text-primary" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        placeholder="+20 1XX XXX XXXX"
                        value={storeData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Business Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="contact@mystore.com"
                        value={storeData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="h-11"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Location */}
              <Card className="shadow-medium border-0 backdrop-blur-sm bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Select 
                        value={storeData.city} 
                        onValueChange={(value) => handleInputChange('city', value)}
                      >
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select a city" />
                        </SelectTrigger>
                        <SelectContent>
                          {cities.map((city) => (
                            <SelectItem key={city} value={city.toLowerCase()}>
                              {city}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        placeholder="Street address"
                        value={storeData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="h-11"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Domain */}
              <Card className="shadow-medium border-0 backdrop-blur-sm bg-card/95">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    Website Address
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="subdomain">Your Free Subdomain</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="subdomain"
                        placeholder="mystore"
                        value={storeData.subdomain}
                        onChange={(e) => handleInputChange('subdomain', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                        className="h-11"
                      />
                      <span className="text-muted-foreground whitespace-nowrap">.khan.eg</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      You can connect a custom domain later from settings
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <Button 
                  type="submit"
                  className="h-12 px-12 bg-gradient-primary hover:opacity-90 text-lg"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating Your Store...' : 'Launch Website Builder'}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StoreSetup;
