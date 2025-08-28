import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Droplets, Wrench, Clock } from "lucide-react";

const PlumbingServices = () => {
  const services = [
    "Pipe repair and replacement",
    "Drain cleaning and unclogging",
    "Water heater installation",
    "Bathroom fitting installation",
    "Kitchen plumbing setup",
    "Water tank installation",
    "Leak detection and repair",
    "Sewerage line maintenance"
  ];

  const packages = [
    {
      name: "Basic Plumbing",
      price: "PKR 1,200",
      features: ["Pipe repair", "Tap installation", "Minor leak fixes", "1 hour service call"]
    },
    {
      name: "Bathroom Package",
      price: "PKR 8,500",
      features: ["Complete bathroom setup", "Sanitaryware installation", "Pipe fitting", "Quality fittings"]
    },
    {
      name: "Kitchen Plumbing",
      price: "PKR 6,000",
      features: ["Sink installation", "Water supply lines", "Drainage setup", "Gas line connection"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-taskwaly-navy to-taskwaly-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">🚿</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional Plumbing Services
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Expert plumbers for all your residential and commercial plumbing needs across Pakistan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="px-8">
                Book Plumber Now
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-taskwaly-navy px-8">
                Emergency Service
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Plumbing Services?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Droplets className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Water Experts</h3>
              <p className="text-muted-foreground">Specialized in all types of water supply and drainage systems</p>
            </div>
            <div className="text-center">
              <Wrench className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Professional Tools</h3>
              <p className="text-muted-foreground">Modern equipment for efficient and clean plumbing work</p>
            </div>
            <div className="text-center">
              <Clock className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Quick Response</h3>
              <p className="text-muted-foreground">Emergency plumbing services available 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Plumbing Services</h2>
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
                    Book Service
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
          <h2 className="text-3xl font-bold text-center mb-12">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-semibold mb-2">Call Assessment</h3>
              <p className="text-muted-foreground text-sm">Understand your plumbing issue over the phone</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-semibold mb-2">On-Site Inspection</h3>
              <p className="text-muted-foreground text-sm">Professional evaluation and quote preparation</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-semibold mb-2">Expert Repair</h3>
              <p className="text-muted-foreground text-sm">Quality work using proper tools and materials</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-semibold mb-2">Quality Check</h3>
              <p className="text-muted-foreground text-sm">Testing and cleanup with service warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-taskwaly-orange to-taskwaly-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need a Reliable Plumber?</h2>
          <p className="text-xl mb-8 opacity-90">Get expert plumbing solutions from trusted professionals</p>
          <Button variant="secondary" size="lg" className="px-8">
            Book Your Plumber Now
          </Button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PlumbingServices;