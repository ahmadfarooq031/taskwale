import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Palette, Home, Brush } from "lucide-react";

const PaintingServices = () => {
  const services = [
    "Interior wall painting",
    "Exterior house painting",
    "Ceiling and roof painting",
    "Wood and furniture painting",
    "Texture and decorative painting",
    "Color consultation",
    "Wall preparation and priming",
    "Touch-up and maintenance"
  ];

  const packages = [
    {
      name: "Room Painting",
      price: "PKR 200/sq ft",
      features: ["Interior painting", "Premium paints", "Wall preparation", "Clean finish"]
    },
    {
      name: "House Interior",
      price: "PKR 45,000",
      features: ["Complete interior", "Multiple rooms", "Color consultation", "Quality guarantee"]
    },
    {
      name: "Full House Package",
      price: "PKR 85,000",
      features: ["Interior + Exterior", "Premium materials", "Design consultation", "1 year warranty"]
    }
  ];

  const paintTypes = [
    "Emulsion Paint", "Oil-based Paint", "Latex Paint", "Primer", "Texture Paint", "Wood Stain"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-taskwaly-navy to-taskwaly-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">🎨</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional Painting Services
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Interior and exterior painting with premium quality materials and expert craftsmanship
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="px-8">
                Book Painters
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-taskwaly-navy px-8">
                Get Color Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Painting Services?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Palette className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Premium Quality</h3>
              <p className="text-muted-foreground">Only the finest paints and materials for lasting results</p>
            </div>
            <div className="text-center">
              <Home className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Interior & Exterior</h3>
              <p className="text-muted-foreground">Complete painting solutions for homes and offices</p>
            </div>
            <div className="text-center">
              <Brush className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Expert Craftsmen</h3>
              <p className="text-muted-foreground">Skilled painters with years of professional experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Painting Services</h2>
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
          <h2 className="text-3xl font-bold text-center mb-12">Painting Packages</h2>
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

      {/* Paint Types */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Paint Types We Use</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {paintTypes.map((paint, index) => (
              <div key={index} className="bg-background p-4 rounded-lg text-center">
                <span className="font-medium text-sm">{paint}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-taskwaly-orange to-taskwaly-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Transform Your Space with Color</h2>
          <p className="text-xl mb-8 opacity-90">Get professional painting services that bring your vision to life</p>
          <Button variant="secondary" size="lg" className="px-8">
            Book Your Painters Now
          </Button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PaintingServices;