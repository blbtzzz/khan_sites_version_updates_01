import { useState, useRef, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, MessageCircle, Book, Video, Mail, Phone, ArrowLeft, Play, ExternalLink, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

interface ChatMessage {
  text: string;
  isUser: boolean;
}

const DashboardHelp = () => {
  const { toast } = useToast();
  const { t, isRTL } = useLanguage();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { text: t('help.welcomeMessage'), isUser: false }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleResourceClick = (resourceKey: string) => {
    setActiveSection(resourceKey);
  };

  const handleBack = () => {
    setActiveSection(null);
  };

  const handleLiveChat = () => {
    setChatOpen(true);
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isLoading) return;
    
    const userMessage = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { text: userMessage, isUser: true }]);
    setIsLoading(true);

    // Build message history for context
    const messageHistory = chatMessages
      .filter(msg => msg.text)
      .map(msg => ({
        role: msg.isUser ? 'user' as const : 'assistant' as const,
        content: msg.text
      }));
    
    messageHistory.push({ role: 'user', content: userMessage });

    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/support-chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: messageHistory }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to get response');
      }

      // Handle streaming response
      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response stream');

      const decoder = new TextDecoder();
      let assistantMessage = '';
      let textBuffer = '';

      // Add empty assistant message that we'll update
      setChatMessages(prev => [...prev, { text: '', isUser: false }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf('\n')) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith('\r')) line = line.slice(0, -1);
          if (line.startsWith(':') || line.trim() === '') continue;
          if (!line.startsWith('data: ')) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === '[DONE]') break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantMessage += content;
              setChatMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { text: assistantMessage, isUser: false };
                return updated;
              });
            }
          } catch {
            // Incomplete JSON, continue
          }
        }
      }

      // Final flush
      if (textBuffer.trim()) {
        for (let raw of textBuffer.split('\n')) {
          if (!raw) continue;
          if (raw.endsWith('\r')) raw = raw.slice(0, -1);
          if (raw.startsWith(':') || raw.trim() === '') continue;
          if (!raw.startsWith('data: ')) continue;
          const jsonStr = raw.slice(6).trim();
          if (jsonStr === '[DONE]') continue;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantMessage += content;
              setChatMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = { text: assistantMessage, isUser: false };
                return updated;
              });
            }
          } catch { /* ignore */ }
        }
      }

    } catch (error) {
      console.error('Chat error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message",
        variant: "destructive"
      });
      // Remove the empty assistant message if error occurred
      setChatMessages(prev => {
        if (prev[prev.length - 1]?.text === '') {
          return prev.slice(0, -1);
        }
        return prev;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const faqs = [
    { question: t('help.faq1Q'), answer: t('help.faq1A') },
    { question: t('help.faq2Q'), answer: t('help.faq2A') },
    { question: t('help.faq3Q'), answer: t('help.faq3A') },
    { question: t('help.faq4Q'), answer: t('help.faq4A') },
    { question: t('help.faq5Q'), answer: t('help.faq5A') },
  ];

  const gettingStartedGuide = [
    { title: t('help.step1Title'), description: t('help.step1Desc') },
    { title: t('help.step2Title'), description: t('help.step2Desc') },
    { title: t('help.step3Title'), description: t('help.step3Desc') },
    { title: t('help.step4Title'), description: t('help.step4Desc') },
    { title: t('help.step5Title'), description: t('help.step5Desc') },
  ];

  const videoTutorials = [
    { title: t('help.video1'), duration: '5:32', thumbnail: '/api/placeholder/320/180' },
    { title: t('help.video2'), duration: '8:15', thumbnail: '/api/placeholder/320/180' },
    { title: t('help.video3'), duration: '12:45', thumbnail: '/api/placeholder/320/180' },
    { title: t('help.video4'), duration: '6:20', thumbnail: '/api/placeholder/320/180' },
    { title: t('help.video5'), duration: '4:50', thumbnail: '/api/placeholder/320/180' },
  ];

  const resources = [
    { key: 'guide', title: t('help.gettingStarted'), icon: Book, description: t('help.gettingStartedDesc') },
    { key: 'videos', title: t('help.videoTutorials'), icon: Video, description: t('help.videoTutorialsDesc') },
    { key: 'chat', title: t('help.liveChat'), icon: MessageCircle, description: t('help.liveChatDesc') },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'guide':
        return (
          <Card>
            <CardHeader>
              <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Button variant="ghost" size="sm" onClick={handleBack}>
                  <ArrowLeft className={`w-4 h-4 ${isRTL ? 'ms-2 rotate-180' : 'me-2'}`} />
                  {t('help.back')}
                </Button>
                <CardTitle>{t('help.gettingStarted')}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {gettingStartedGuide.map((step, index) => (
                  <div key={index} className={`flex gap-4 ${isRTL ? 'flex-row-reverse text-end' : ''}`}>
                    <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-muted/50 rounded-lg">
                <h4 className={`font-semibold text-foreground mb-2 ${isRTL ? 'text-end' : ''}`}>{t('help.needMoreHelp')}</h4>
                <p className={`text-muted-foreground text-sm mb-4 ${isRTL ? 'text-end' : ''}`}>
                  {t('help.needMoreHelpDesc')}
                </p>
                <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Button variant="outline" size="sm" onClick={() => setActiveSection('videos')}>
                    <Video className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                    {t('help.watchVideos')}
                  </Button>
                  <Button size="sm" onClick={handleLiveChat} className="bg-gradient-secondary hover:opacity-90">
                    <MessageCircle className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                    {t('help.contactSupportBtn')}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      
      case 'videos':
        return (
          <Card>
            <CardHeader>
              <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Button variant="ghost" size="sm" onClick={handleBack}>
                  <ArrowLeft className={`w-4 h-4 ${isRTL ? 'ms-2 rotate-180' : 'me-2'}`} />
                  {t('help.back')}
                </Button>
                <CardTitle>{t('help.videoTutorials')}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {videoTutorials.map((video, index) => (
                  <div 
                    key={index} 
                    className="group cursor-pointer"
                    onClick={() => toast({
                      title: "Opening Video",
                      description: `Playing: ${video.title}`,
                    })}
                  >
                    <div className="aspect-video bg-muted rounded-lg mb-2 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <div className="w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className={`w-5 h-5 text-primary-foreground ${isRTL ? 'me-1' : 'ms-1'}`} />
                        </div>
                      </div>
                      <div className={`absolute bottom-2 ${isRTL ? 'left-2' : 'right-2'} bg-background/80 px-2 py-1 rounded text-xs font-medium`}>
                        {video.duration}
                      </div>
                    </div>
                    <h4 className={`font-medium text-foreground group-hover:text-primary transition-colors ${isRTL ? 'text-end' : ''}`}>
                      {video.title}
                    </h4>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Button 
                  variant="outline"
                  onClick={() => toast({
                    title: "YouTube Channel",
                    description: "Opening Khan Sites YouTube channel...",
                  })}
                >
                  <ExternalLink className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                  {t('help.viewAllYoutube')}
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      
      default:
        return (
          <>
            <div className="grid lg:grid-cols-3 gap-6 mb-8">
              {resources.map((resource, index) => (
                <Card 
                  key={index} 
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => resource.key === 'chat' ? handleLiveChat() : handleResourceClick(resource.key)}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 bg-gradient-primary rounded-xl mx-auto mb-4 flex items-center justify-center">
                      <resource.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* FAQs */}
              <Card>
                <CardHeader>
                  <CardTitle className={isRTL ? 'text-end' : ''}>{t('help.faq')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className={isRTL ? 'text-end' : 'text-start'}>
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className={`text-muted-foreground ${isRTL ? 'text-end' : ''}`}>
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>

              {/* Contact */}
              <Card>
                <CardHeader>
                  <CardTitle className={isRTL ? 'text-end' : ''}>{t('help.contactSupport')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div 
                    className={`flex items-center gap-4 p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                    onClick={() => window.open('mailto:support@khansites.eg', '_blank')}
                  >
                    <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <div className={isRTL ? 'text-end' : ''}>
                      <p className="font-medium text-foreground">{t('help.emailSupport')}</p>
                      <p className="text-sm text-muted-foreground" dir="ltr">support@khansites.eg</p>
                    </div>
                  </div>
                  <div 
                    className={`flex items-center gap-4 p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                    onClick={() => window.open('tel:+2021234567', '_blank')}
                  >
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div className={isRTL ? 'text-end' : ''}>
                      <p className="font-medium text-foreground">{t('help.phoneSupport')}</p>
                      <p className="text-sm text-muted-foreground" dir="ltr">+20 2 1234 5678</p>
                    </div>
                  </div>
                  <div 
                    className={`flex items-center gap-4 p-4 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                    onClick={handleLiveChat}
                  >
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className={isRTL ? 'text-end' : ''}>
                      <p className="font-medium text-foreground">{t('help.liveChat')}</p>
                      <p className="text-sm text-muted-foreground">{t('help.availableTime')}</p>
                    </div>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handleLiveChat}>
                    <MessageCircle className={`w-4 h-4 ${isRTL ? 'ms-2' : 'me-2'}`} />
                    {t('help.startLiveChat')}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </>
        );
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <main className="p-6">
            <div className={`mb-8 ${isRTL ? 'text-end' : ''}`}>
              <h1 className="text-2xl font-bold text-foreground mb-2">{t('help.title')}</h1>
              <p className="text-muted-foreground">{t('help.subtitle')}</p>
            </div>

            {/* Search */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <h2 className="text-xl font-semibold text-foreground mb-2">{t('help.howCanWeHelp')}</h2>
                  <p className="text-muted-foreground">{t('help.searchKnowledge')}</p>
                </div>
                <div className="relative max-w-xl mx-auto">
                  <Search className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 transform -translate-y-1/2 text-muted-foreground`} size={20} />
                  <Input 
                    placeholder={t('help.searchPlaceholder')} 
                    className={`${isRTL ? 'pr-12' : 'pl-12'} h-12 text-lg`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        toast({
                          title: "Search Results",
                          description: `Searching for: ${(e.target as HTMLInputElement).value}`,
                        });
                      }
                    }}
                  />
                </div>
              </CardContent>
            </Card>

            {renderContent()}
          </main>
        </div>
      </div>

      {/* Live Chat Dialog */}
      <Dialog open={chatOpen} onOpenChange={setChatOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <MessageCircle className="w-5 h-5 text-primary" />
              {t('help.aiAssistant')}
              <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{t('help.poweredByAI')}</span>
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col h-96">
            <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
              <div className="space-y-4">
                {chatMessages.map((msg, index) => (
                  <div 
                    key={index} 
                    className={`flex ${msg.isUser ? (isRTL ? 'justify-start' : 'justify-end') : (isRTL ? 'justify-end' : 'justify-start')}`}
                  >
                    <div 
                      className={`max-w-[80%] p-3 rounded-lg whitespace-pre-wrap ${
                        msg.isUser 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      {msg.text || (isLoading && !msg.isUser ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {t('help.thinking')}
                        </span>
                      ) : msg.text)}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <div className={`flex gap-2 mt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Input 
                placeholder={t('help.askAnything')} 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                disabled={isLoading}
                className="flex-1"
              />
              <Button 
                onClick={handleSendMessage} 
                className="bg-gradient-secondary hover:opacity-90"
                disabled={isLoading || !chatInput.trim()}
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : t('help.send')}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
};

export default DashboardHelp;