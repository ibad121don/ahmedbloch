import { Button } from '@/components/ui/button';
import { ArrowRight, Smartphone, Star, Zap } from 'lucide-react';
import heroImage from '@/assets/hero-phones.jpg';

export function HeroSection() {
  const scrollToCatalog = () => {
    const catalogElement = document.getElementById('catalog');
    catalogElement?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[600px] flex items-center bg-gradient-hero">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Star className="h-4 w-4 text-primary fill-primary" />
                <span className="text-muted-foreground">Trusted by 50,000+ customers</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Find Your{' '}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Perfect Phone
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Discover the latest smartphones from top brands. Compare features, 
                read reviews, and find the perfect device for your lifestyle.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToCatalog} 
                size="lg" 
                variant="gradient"
                className="group"
              >
                Shop Now
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Compare Phones
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Smartphone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Latest Models</h3>
                  <p className="text-sm text-muted-foreground">Always updated</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Fast Shipping</h3>
                  <p className="text-sm text-muted-foreground">Free delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Star className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Best Prices</h3>
                  <p className="text-sm text-muted-foreground">Guaranteed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative lg:block">
            <div className="relative">
              <img
                src={heroImage}
                alt="Latest smartphones"
                className="w-full h-[500px] object-cover rounded-2xl shadow-strong animate-float"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-2xl"></div>
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -left-4 bg-white p-3 rounded-xl shadow-medium animate-glow">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 bg-success rounded-full"></div>
                <span className="text-sm font-medium">In Stock</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-white p-3 rounded-xl shadow-medium">
              <div className="text-center">
                <div className="text-lg font-bold text-primary">24/7</div>
                <div className="text-xs text-muted-foreground">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}