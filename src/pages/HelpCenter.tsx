import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BackButton } from '@/components/BackButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Search, Book, Video, MessageCircle, Mail, FileQuestion } from 'lucide-react';
import { Link } from 'react-router-dom';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      icon: Book,
      title: 'Getting Started',
      description: 'Learn the basics of building your website',
      articles: 12
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Step-by-step video guides',
      articles: 24
    },
    {
      icon: FileQuestion,
      title: 'Templates',
      description: 'Choosing and customizing templates',
      articles: 18
    },
    {
      icon: MessageCircle,
      title: 'E-commerce',
      description: 'Setting up your online store',
      articles: 15
    }
  ];

  const faqs = [
    {
      question: 'How do I get started with Khan Sites?',
      answer: 'Simply sign up for a free trial, choose a template that fits your business, and start customizing using our drag-and-drop builder. No coding required!'
    },
    {
      question: 'Can I use my own domain name?',
      answer: 'Yes! All paid plans include the ability to connect your own custom domain. We also offer free subdomains on our platform.'
    },
    {
      question: 'Is Arabic language supported?',
      answer: 'Absolutely! Our platform fully supports Arabic with right-to-left (RTL) layouts. You can create bilingual websites in English and Arabic.'
    },
    {
      question: 'What payment methods are supported?',
      answer: 'We support multiple payment methods including credit cards, Fawry, and cash on delivery - perfect for the Egyptian market.'
    },
    {
      question: 'Can I sell products online?',
      answer: 'Yes! Our Professional and Enterprise plans include full e-commerce functionality including product management, inventory tracking, and order processing.'
    },
    {
      question: 'How do I get help if I\'m stuck?',
      answer: 'We offer multiple support channels: live chat, email support, video tutorials, and comprehensive documentation. Our team is here to help!'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. If you cancel, you\'ll continue to have access until the end of your billing period.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 14-day money-back guarantee on all paid plans. If you\'re not satisfied, contact our support team for a full refund.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-28 md:pb-20 bg-primary">
        <div className="container mx-auto px-4">
          <BackButton />
          <div className="text-center mt-6">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Help <span className="text-accent">Center</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Find answers, tutorials, and guides to help you build your perfect website.
            </p>
            
            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg bg-background"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="hover:shadow-medium transition-shadow cursor-pointer">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                    <category.icon className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{category.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                  <span className="text-xs text-secondary">{category.articles} articles</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-lg px-6 border">
                  <AccordionTrigger className="text-left font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-primary text-primary-foreground">
            <CardContent className="py-12">
              <Mail className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Still need help?</h3>
              <p className="text-primary-foreground/80 mb-6">
                Our support team is ready to assist you with any questions.
              </p>
              <Button asChild variant="secondary" size="lg">
                <Link to="/contact">Contact Support</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HelpCenter;
