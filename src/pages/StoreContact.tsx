import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import StoreLayout from '@/components/store/StoreLayout';
import { useStoreTheme } from '@/hooks/useStoreTheme';
import { useToast } from '@/hooks/use-toast';
import { renderStoreSections } from '@/components/store/StoreSectionRenderer';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const StoreContact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { theme, pageSections, sections } = useStoreTheme('contact');

  // Find contact section for custom content
  const contactSection = sections.find(s => s.type === 'contact');

  const contactInfo = {
    email: contactSection?.props?.email || 'khansites1@gmail.com',
    phone: contactSection?.props?.phone || '+20 1061514228',
    address: contactSection?.props?.address || 'Cairo, Egypt',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: 'Message sent!',
      description: 'We\'ll get back to you as soon as possible.',
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const hasCustomSections = pageSections.length > 0;

  return (
    <StoreLayout>
      {/* Render custom sections if available */}
      {hasCustomSections && renderStoreSections(pageSections, theme)}

      {/* Default contact layout */}
      {!hasCustomSections && (
        <div className="container mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4" style={{ color: theme.textColor }}>Contact Us</h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: `${theme.textColor}99` }}>
              {contactSection?.props?.subtitle || `Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.`}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              <Card style={{ borderRadius: theme.borderRadius }}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                    }}
                  >
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: theme.textColor }}>Email</p>
                    <p className="text-sm" style={{ color: `${theme.textColor}99` }}>{contactInfo.email}</p>
                  </div>
                </CardContent>
              </Card>

              <Card style={{ borderRadius: theme.borderRadius }}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                    }}
                  >
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: theme.textColor }}>Phone</p>
                    <p className="text-sm" style={{ color: `${theme.textColor}99` }}>{contactInfo.phone}</p>
                  </div>
                </CardContent>
              </Card>

              <Card style={{ borderRadius: theme.borderRadius }}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                    }}
                  >
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: theme.textColor }}>Address</p>
                    <p className="text-sm" style={{ color: `${theme.textColor}99` }}>{contactInfo.address}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="lg:col-span-2" style={{ borderRadius: theme.borderRadius }}>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-6" style={{ color: theme.textColor }}>Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" style={{ color: theme.textColor }}>Name</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        style={{ borderRadius: theme.borderRadius }}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" style={{ color: theme.textColor }}>Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        style={{ borderRadius: theme.borderRadius }}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="subject" style={{ color: theme.textColor }}>Subject</Label>
                    <Input
                      id="subject"
                      placeholder="How can we help?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      style={{ borderRadius: theme.borderRadius }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" style={{ color: theme.textColor }}>Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Your message..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      style={{ borderRadius: theme.borderRadius }}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full text-white hover:opacity-90"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                      borderRadius: theme.borderRadius,
                    }}
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        <Send className="mr-2" size={16} />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </StoreLayout>
  );
};

export default StoreContact;
