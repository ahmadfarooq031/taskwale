import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Hammer, TreePine, Wrench } from "lucide-react";

const CarpentryServices = () => {
  const services = [
    "Custom furniture making",
    "Kitchen cabinet installation",
    "Wardrobe and closet design",
    "Door and window installation",
    "Furniture repair and restoration",
    "Wood flooring installation",
    "Built-in storage solutions",
    "Office furniture setup"
  ];

  const packages = [
    {
      name: "Furniture Repair",
      price: "PKR 1,800",
      features: ["Basic repairs", "Wood restoration", "Hardware replacement", "Finishing touch-ups"]
    },
    {
      name: "Custom Furniture",
      price: "PKR 15,000",
      features: ["Custom design", "Quality wood", "Professional craftsmanship", "Installation included"]
    },
    {
      name: "Complete Room Setup",
      price: "PKR 45,000+",
      features: ["Multiple furniture pieces", "Custom storage", "Complete installation", "Design consultation"]
    }
  ];

  const woodTypes = [
    "Sheesham", "Pine", "Oak", "Teak", "Plywood", "MDF"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-taskwaly-navy to-taskwaly-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">🔨</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional Carpentry Services
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Custom furniture, repairs, and woodwork by skilled carpenters across Pakistan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="px-8">
                Book Carpenter
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-taskwaly-navy px-8">
                Custom Design Quote
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Carpentry Services?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Hammer className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Master Craftsmen</h3>
              <p className="text-muted-foreground">Skilled carpenters with traditional and modern techniques</p>
            </div>
            <div className="text-center">
              <TreePine className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Quality Wood</h3>
              <p className="text-muted-foreground">Premium wood materials sourced from trusted suppliers</p>
            </div>
            <div className="text-center">
              <Wrench className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Custom Solutions</h3>
              <p className="text-muted-foreground">Tailored furniture and woodwork for your specific needs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Carpentry Services</h2>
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
          <h2 className="text-3xl font-bold text-center mb-12">Carpentry Packages</h2>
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

      {/* Wood Types */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Wood Types We Work With</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {woodTypes.map((wood, index) => (
              <div key={index} className="bg-background p-4 rounded-lg text-center">
                <span className="font-medium text-sm">{wood}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-semibold mb-2">Consultation</h3>
              <p className="text-muted-foreground text-sm">Discuss your requirements and design preferences</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-semibold mb-2">Design</h3>
              <p className="text-muted-foreground text-sm">Create custom designs and material selection</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-semibold mb-2">Crafting</h3>
              <p className="text-muted-foreground text-sm">Professional woodworking in our workshop</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-semibold mb-2">Installation</h3>
              <p className="text-muted-foreground text-sm">Delivery and professional installation at your site</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-taskwaly-orange to-taskwaly-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Custom Woodwork?</h2>
          <p className="text-xl mb-8 opacity-90">Get beautifully crafted furniture and carpentry solutions</p>
          <Button variant="secondary" size="lg" className="px-8">
            Book Your Carpenter
          </Button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default CarpentryServices;