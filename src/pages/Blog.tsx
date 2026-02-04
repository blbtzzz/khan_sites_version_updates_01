import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BackButton } from '@/components/BackButton';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    {
      title: '10 Tips for Building a Successful E-commerce Website in Egypt',
      excerpt: 'Learn the essential strategies for launching your online store in the Egyptian market, from payment integration to customer trust.',
      category: 'E-commerce',
      author: 'Ahmed Hassan',
      date: 'Dec 15, 2024',
      image: ''
    },
    {
      title: 'Why Every Egyptian Business Needs a Website in 2024',
      excerpt: 'Discover how a professional online presence can transform your local business and reach customers across Egypt.',
      category: 'Business',
      author: 'Sara Mohamed',
      date: 'Dec 10, 2024',
      image: ''
    },
    {
      title: 'How to Create a Bilingual Website: English and Arabic Best Practices',
      excerpt: 'Master the art of creating websites that seamlessly serve both English and Arabic speaking customers.',
      category: 'Design',
      author: 'Omar Youssef',
      date: 'Dec 5, 2024',
      image: ''
    },
    {
      title: 'Top Website Templates for Cafés and Restaurants',
      excerpt: 'Explore our curated selection of templates designed specifically for the food and beverage industry.',
      category: 'Templates',
      author: 'Nour Ibrahim',
      date: 'Nov 28, 2024',
      image: ''
    },
    {
      title: 'Understanding Payment Gateways: Fawry, Credit Cards, and COD',
      excerpt: 'A comprehensive guide to accepting payments online in Egypt and choosing the right options for your business.',
      category: 'Payments',
      author: 'Ahmed Hassan',
      date: 'Nov 20, 2024',
      image: ''
    },
    {
      title: 'SEO Tips for Egyptian Businesses: Getting Found Online',
      excerpt: 'Learn how to optimize your website for search engines and attract more local customers.',
      category: 'Marketing',
      author: 'Sara Mohamed',
      date: 'Nov 15, 2024',
      image: ''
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
              Our <span className="text-accent">Blog</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Tips, insights, and guides to help you build and grow your online business in Egypt.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-medium transition-shadow group cursor-pointer">
                <div className="h-48 bg-gradient-accent"></div>
                <CardContent className="p-6">
                  <Badge variant="secondary" className="mb-3">
                    {post.category}
                  </Badge>
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-secondary font-medium text-sm group-hover:gap-2 transition-all">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
