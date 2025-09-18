import { Smartphone, Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Smartphone className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">MobiDeals</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Your trusted destination for the latest smartphones and mobile accessories. Quality products, competitive prices, and exceptional service.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover-scale">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-scale">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-scale">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-scale">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/catalog" className="text-muted-foreground hover:text-primary transition-colors story-link">Shop All Products</a></li>
              <li><a href="/catalog?brand=iPhone" className="text-muted-foreground hover:text-primary transition-colors story-link">iPhone</a></li>
              <li><a href="/catalog?brand=Samsung" className="text-muted-foreground hover:text-primary transition-colors story-link">Samsung</a></li>
              <li><a href="/catalog?brand=Rhythm Mobile" className="text-muted-foreground hover:text-primary transition-colors story-link">Rhythm Mobile</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Accessories</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Trade-In Program</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Contact Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Shipping Info</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Returns & Exchanges</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Warranty</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Tech Support</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Stay Updated</h3>
            <p className="text-muted-foreground text-sm">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <div className="space-y-2">
              <div className="flex space-x-2">
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1"
                />
                <Button type="submit" size="icon">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                By subscribing, you agree to our Privacy Policy and consent to receive updates.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">
            © 2024 MobiDeals. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Terms of Service</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors story-link">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}