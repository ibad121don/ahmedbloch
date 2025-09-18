import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function ContactSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have questions about our products? Need technical support? Our team is here to help you find the perfect mobile device.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <Card className="text-center hover-scale">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-muted-foreground text-sm mb-2">+1 (555) 123-4567</p>
              <p className="text-muted-foreground text-sm">Mon-Fri 9AM-6PM</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-scale">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Email Us</h3>
              <p className="text-muted-foreground text-sm mb-2">support@mobideals.com</p>
              <p className="text-muted-foreground text-sm">24/7 Response</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-scale">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Visit Store</h3>
              <p className="text-muted-foreground text-sm mb-2">123 Mobile Street</p>
              <p className="text-muted-foreground text-sm">Tech City, TC 12345</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-scale">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Store Hours</h3>
              <p className="text-muted-foreground text-sm mb-2">Mon-Sat: 9AM-8PM</p>
              <p className="text-muted-foreground text-sm">Sunday: 11AM-6PM</p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Need Technical Support?</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Our expert technicians are ready to help you with setup, troubleshooting, and repairs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="animate-scale-in">
              Schedule Repair
            </Button>
            <Button variant="outline" size="lg" className="animate-scale-in">
              Live Chat Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}