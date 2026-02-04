import { useState, useEffect, useRef } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Globe, Eye, Edit, Settings, ExternalLink, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUserSettings } from '@/hooks/useUserSettings';
import { useUserStorage, STORAGE_KEYS } from '@/hooks/useUserStorage';

interface WebsiteData {
  id: string;
  name: string;
  subdomain?: string;
  templateId?: string;
  status?: string;
  sections?: any[];
  productsSections?: any[];
  aboutSections?: any[];
  contactSections?: any[];
  theme?: {
    primaryColor: string;
    secondaryColor: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

const DashboardWebsites = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { isRTL } = useLanguage();
  const { settings } = useUserSettings();
  const { getItem, setItem, removeItem, isReady: storageReady, userId } = useUserStorage();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedWebsite, setSelectedWebsite] = useState<WebsiteData | null>(null);
  const [websites, setWebsites] = useState<WebsiteData[]>([]);
  const [editedName, setEditedName] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Sync website name with user settings when settings change
  useEffect(() => {
    if (storageReady) {
      loadWebsites();
    }
  }, [settings.storeName, storageReady, userId]);

  const loadWebsites = () => {
    // Load websites list (user-scoped)
    let loadedWebsites: WebsiteData[] = getItem<WebsiteData[]>(STORAGE_KEYS.USER_WEBSITES) || [];

    // Also check for website_draft if no websites exist
    if (loadedWebsites.length === 0) {
      const draftData = getItem<any>(STORAGE_KEYS.WEBSITE_DRAFT);
      if (draftData && draftData.id) {
        loadedWebsites = [draftData];
        // Save to user_websites
        setItem(STORAGE_KEYS.USER_WEBSITES, [draftData]);
      }
    }

    // Sync first website name with user settings store name
    if (loadedWebsites.length > 0 && settings.storeName && settings.storeName !== 'My Store') {
      const updatedWebsites = loadedWebsites.map((website, index) => {
        if (index === 0 && website.name !== settings.storeName) {
          const updated = { ...website, name: settings.storeName };
          // Also update the draft if it matches
          const draftData = getItem<any>(STORAGE_KEYS.WEBSITE_DRAFT);
          if (draftData && draftData.id === website.id) {
            setItem(STORAGE_KEYS.WEBSITE_DRAFT, { ...draftData, name: settings.storeName });
          }
          return updated;
        }
        return website;
      });
      setItem(STORAGE_KEYS.USER_WEBSITES, updatedWebsites);
      setWebsites(updatedWebsites);
    } else {
      setWebsites(loadedWebsites);
    }
  };

  const handlePreview = (website: WebsiteData) => {
    // Set current website as active draft for preview (user-scoped)
    setItem(STORAGE_KEYS.WEBSITE_DRAFT, website);
    window.open('/store', '_blank');
  };

  const handleEdit = (website: WebsiteData) => {
    // Set website as current draft for editing (user-scoped)
    setItem(STORAGE_KEYS.WEBSITE_DRAFT, website);
    navigate('/dashboard/builder');
  };

  const handleSettings = (website: WebsiteData) => {
    setSelectedWebsite(website);
    setEditedName(website.name);
    setSettingsOpen(true);
  };

  const handleSaveSettings = () => {
    const nextName = (nameInputRef.current?.value ?? editedName).trim();
    if (!nextName) {
      toast({ title: 'Name required', description: 'Please enter a website name', variant: 'destructive' });
      return;
    }

    if (!selectedWebsite) return;

    const updatedWebsite = {
      ...selectedWebsite,
      name: nextName,
      updatedAt: new Date().toISOString(),
    };

    // Update in websites list
    const updatedList = websites.map(w => 
      w.id === selectedWebsite.id ? updatedWebsite : w
    );
    
    setWebsites(updatedList);
    setItem(STORAGE_KEYS.USER_WEBSITES, updatedList);

    // Also update website_draft if it's the same website
    const draftData = getItem<any>(STORAGE_KEYS.WEBSITE_DRAFT);
    if (draftData && draftData.id === selectedWebsite.id) {
      setItem(STORAGE_KEYS.WEBSITE_DRAFT, updatedWebsite);
    }

    setEditedName(nextName);
    toast({ title: 'Settings saved', description: 'Website name updated successfully' });
    setSettingsOpen(false);
  };

  const handleDeleteWebsite = (website: WebsiteData) => {
    const updatedList = websites.filter(w => w.id !== website.id);
    setWebsites(updatedList);
    setItem(STORAGE_KEYS.USER_WEBSITES, updatedList);
    
    // Clear draft if it's the same website
    const draftData = getItem<any>(STORAGE_KEYS.WEBSITE_DRAFT);
    if (draftData && draftData.id === website.id) {
      removeItem(STORAGE_KEYS.WEBSITE_DRAFT);
    }

    toast({ title: 'Website deleted', description: 'The website has been removed' });
  };

  const getSubdomain = (website: WebsiteData) => {
    if (website.subdomain) return `${website.subdomain}.khan.eg`;
    return `${website.name.toLowerCase().replace(/\s+/g, '-')}.khan.eg`;
  };

  const getTimeAgo = (dateString?: string) => {
    if (!dateString) return isRTL ? 'مؤخراً' : 'Recently';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffHours < 1) return isRTL ? 'الآن' : 'Just now';
    if (diffHours < 24) return isRTL ? `منذ ${diffHours} ساعة` : `${diffHours} hours ago`;
    if (diffDays === 1) return isRTL ? 'أمس' : 'Yesterday';
    return isRTL ? `منذ ${diffDays} يوم` : `${diffDays} days ago`;
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            <div className={`flex justify-between items-center mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className={isRTL ? 'text-end' : 'text-start'}>
                <h1 className="text-2xl font-bold text-foreground mb-2">{isRTL ? 'موقعي' : 'My Website'}</h1>
                <p className="text-muted-foreground">{isRTL ? 'إدارة موقع متجرك' : 'Manage your store website'}</p>
              </div>
              {websites.length === 0 && (
                <Button asChild className="bg-accent hover:bg-accent/90 text-primary font-medium">
                  <Link to="/onboarding/templates">
                    <Plus className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                    {isRTL ? 'إنشاء موقع' : 'Create Website'}
                  </Link>
                </Button>
              )}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {websites.map((website) => (
                <Card key={website.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-muted/30 relative flex items-center justify-center border-b border-border">
                    <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center border border-accent/30">
                      <Globe className="w-8 h-8 text-accent" />
                    </div>
                    <Badge 
                      className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} ${
                        website.status === 'Published' 
                          ? 'bg-success/10 text-success' 
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {website.status === 'Published' ? (isRTL ? 'منشور' : 'Published') : (isRTL ? 'مسودة' : 'Draft')}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-1">{website.name}</h3>
                    <p className={`text-sm text-muted-foreground mb-3 flex items-center gap-1 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                      <ExternalLink className="w-3 h-3" />
                      <span dir="ltr">{getSubdomain(website)}</span>
                    </p>
                    <div className={`flex items-center justify-between text-sm text-muted-foreground mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span>{website.templateId || (isRTL ? 'مخصص' : 'Custom')}</span>
                      <span>{getTimeAgo(website.updatedAt)}</span>
                    </div>
                    <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handlePreview(website)}
                      >
                        <Eye className={`w-4 h-4 ${isRTL ? 'ms-1' : 'me-1'}`} />
                        {isRTL ? 'معاينة' : 'Preview'}
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 bg-accent hover:bg-accent/90 text-primary font-medium"
                        onClick={() => handleEdit(website)}
                      >
                        <Edit className={`w-4 h-4 ${isRTL ? 'ms-1' : 'me-1'}`} />
                        {isRTL ? 'تعديل' : 'Edit'}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleSettings(website)}
                      >
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Add New Website Card - only show if no websites exist */}
              {websites.length === 0 && (
                <Card className="border-dashed border-2 hover:border-primary/50 transition-colors">
                  <Link to="/onboarding/templates" className="block h-full">
                    <CardContent className="h-full flex flex-col items-center justify-center p-8 text-center min-h-[300px]">
                      <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center mb-4">
                        <Plus className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">Create Your Website</h3>
                      <p className="text-sm text-muted-foreground">
                        Start from a template to build your store
                      </p>
                    </CardContent>
                  </Link>
                </Card>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Website Settings</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Website Name</Label>
              <Input
                ref={nameInputRef}
                value={editedName}
                autoFocus
                onChange={(e) => setEditedName(e.target.value)}
                placeholder="Enter website name"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Published</Label>
                <p className="text-sm text-muted-foreground">Make your website visible to the public</p>
              </div>
              <Switch defaultChecked={selectedWebsite?.status === 'Published'} />
            </div>
            <div className="flex gap-2 pt-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setSettingsOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-accent hover:bg-accent/90 text-primary font-medium"
                onClick={handleSaveSettings}
              >
                Save Changes
              </Button>
            </div>
            <div className="pt-4 border-t">
              <Button 
                variant="destructive" 
                className="w-full"
                onClick={() => {
                  if (selectedWebsite) {
                    handleDeleteWebsite(selectedWebsite);
                    setSettingsOpen(false);
                  }
                }}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Website
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default DashboardWebsites;
