import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Clock, Shield, Star } from "lucide-react";

const ElectricianServices = () => {
  const services = [
    "Electrical wiring and rewiring",
    "Switch and socket installation",
    "Circuit breaker repairs",
    "Ceiling fan installation",
    "Electrical troubleshooting",
    "Safety inspections",
    "Emergency electrical repairs",
    "LED lighting installation"
  ];

  const packages = [
    {
      name: "Basic Electrical",
      price: "PKR 1,500",
      features: ["Single outlet repair", "Switch replacement", "Basic wiring check", "1 hour service"]
    },
    {
      name: "Standard Package",
      price: "PKR 3,500",
      features: ["Multiple repairs", "Fan installation", "Safety inspection", "2-3 hours service", "Free consultation"]
    },
    {
      name: "Complete Rewiring",
      price: "PKR 15,000+",
      features: ["Full house rewiring", "New circuit installation", "Safety upgrades", "Quality materials", "1 year warranty"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-taskwaly-navy to-taskwaly-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">⚡</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional Electrician Services
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Certified electricians providing safe, reliable electrical solutions for homes and businesses across Pakistan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="px-8">
                Book Electrician Now
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-taskwaly-navy px-8">
                Get Free Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Electricians?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <Shield className="h-12 w-12 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Licensed & Insured</h3>
              <p className="text-muted-foreground text-sm">All our electricians are certified and fully insured</p>
            </div>
            <div className="text-center">
              <Clock className="h-12 w-12 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="font-semibold mb-2">24/7 Emergency</h3>
              <p className="text-muted-foreground text-sm">Available for emergency electrical repairs anytime</p>
            </div>
            <div className="text-center">
              <CheckCircle className="h-12 w-12 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-muted-foreground text-sm">100% satisfaction guarantee on all electrical work</p>
            </div>
            <div className="text-center">
              <Star className="h-12 w-12 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="font-semibold mb-2">5-Star Rated</h3>
              <p className="text-muted-foreground text-sm">Highest rated electrical service in Pakistan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Electrical Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="flex items-center gap-3 bg-background p-4 rounded-lg">
                <CheckCircle className="h-5 w-5 text-taskwaly-orange flex-shrink-0" />
                <span className="text-sm">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Service Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, index) => (
              <Card key={index} className={`relative ${index === 1 ? 'ring-2 ring-taskwaly-orange' : ''}`}>
                {index === 1 && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-taskwaly-orange">
                    Most Popular
                  </Badge>
                )}
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                  <div className="text-2xl font-bold text-taskwaly-orange mb-4">{pkg.price}</div>
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-taskwaly-orange" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant={index === 1 ? "default" : "outline"} className="w-full">
                    Choose Package
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-taskwaly-orange to-taskwaly-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Electrical Work Done?</h2>
          <p className="text-xl mb-8 opacity-90">Get connected with certified electricians in your area today</p>
          <Button variant="secondary" size="lg" className="px-8">
            Book Your Electrician Now
          </Button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ElectricianServices;