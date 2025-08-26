import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Phone, Headphones, Building } from "lucide-react";

const CallCenterSetup = () => {
  const services = [
    "Complete call center infrastructure setup",
    "VoIP system installation",
    "CRM software integration",
    "Headset and equipment provision",
    "Internet and networking setup",
    "Quality monitoring systems",
    "Staff training and support",
    "24/7 technical maintenance"
  ];

  const packages = [
    {
      name: "Startup Package",
      price: "PKR 25,000",
      features: ["5-seat setup", "Basic VoIP system", "Essential equipment", "Initial training"]
    },
    {
      name: "Business Package",
      price: "PKR 75,000",
      features: ["20-seat setup", "Advanced VoIP", "CRM integration", "Professional training", "1-month support"]
    },
    {
      name: "Enterprise Solution",
      price: "PKR 200,000+",
      features: ["50+ seats", "Custom solutions", "Full integration", "Ongoing support", "Performance analytics"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-taskwaly-navy to-taskwaly-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">📞</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Call Center Setup Services
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Complete call center infrastructure and telecommunication solutions for businesses in Pakistan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="px-8">
                Setup Call Center
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-taskwaly-navy px-8">
                Get Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Call Center Solutions?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Phone className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Latest Technology</h3>
              <p className="text-muted-foreground">Modern VoIP systems and cloud-based solutions</p>
            </div>
            <div className="text-center">
              <Headphones className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Complete Training</h3>
              <p className="text-muted-foreground">Comprehensive staff training and ongoing support</p>
            </div>
            <div className="text-center">
              <Building className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Scalable Solutions</h3>
              <p className="text-muted-foreground">Easy to expand as your business grows</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Call Center Services</h2>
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

      {/* Service Packages */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Call Center Packages</h2>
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
                    Get Setup
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Setup Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-semibold mb-2">Consultation</h3>
              <p className="text-muted-foreground text-sm">Understanding your business requirements and goals</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-semibold mb-2">Planning</h3>
              <p className="text-muted-foreground text-sm">Custom solution design and equipment specification</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-semibold mb-2">Installation</h3>
              <p className="text-muted-foreground text-sm">Complete setup with testing and configuration</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-semibold mb-2">Training</h3>
              <p className="text-muted-foreground text-sm">Staff training and ongoing technical support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-taskwaly-orange to-taskwaly-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Setup Your Call Center?</h2>
          <p className="text-xl mb-8 opacity-90">Get a professional call center solution tailored to your business needs</p>
          <Button variant="secondary" size="lg" className="px-8">
            Start Your Setup
          </Button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default CallCenterSetup;