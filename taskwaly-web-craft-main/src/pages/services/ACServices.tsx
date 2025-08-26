import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Snowflake, Wrench, ThermometerSun } from "lucide-react";

const ACServices = () => {
  const services = [
    "Split AC installation",
    "Window AC installation", 
    "Central AC system setup",
    "AC repair and maintenance",
    "Gas charging and leak repair",
    "AC cleaning and servicing",
    "Thermostat installation",
    "Duct cleaning and repair"
  ];

  const packages = [
    {
      name: "AC Installation",
      price: "PKR 2,500",
      features: ["Professional mounting", "Pipe installation", "Gas charging", "Testing & warranty"]
    },
    {
      name: "AC Service & Repair", 
      price: "PKR 1,800",
      features: ["Complete cleaning", "Gas pressure check", "Filter replacement", "Performance optimization"]
    },
    {
      name: "Central AC Setup",
      price: "PKR 25,000+",
      features: ["Ductwork installation", "Central unit setup", "Zoning system", "Professional commissioning"]
    }
  ];

  const brands = [
    "Haier", "Gree", "Orient", "Dawlance", "Mitsubishi", "LG", "Samsung", "Panasonic"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-taskwaly-navy to-taskwaly-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">❄️</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AC Installation & Repair Services
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Expert air conditioning installation, repair, and maintenance services across Pakistan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="px-8">
                Book AC Service
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-taskwaly-navy px-8">
                Emergency Repair
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our AC Services?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Snowflake className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">All Brands</h3>
              <p className="text-muted-foreground">We service all major AC brands with genuine parts</p>
            </div>
            <div className="text-center">
              <Wrench className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Expert Technicians</h3>
              <p className="text-muted-foreground">Certified professionals with years of AC experience</p>
            </div>
            <div className="text-center">
              <ThermometerSun className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Same Day Service</h3>
              <p className="text-muted-foreground">Quick response for AC repairs and installations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our AC Services</h2>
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

      {/* Supported Brands */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Supported AC Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 max-w-4xl mx-auto">
            {brands.map((brand, index) => (
              <div key={index} className="bg-background p-4 rounded-lg text-center">
                <span className="font-medium text-sm">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-taskwaly-orange to-taskwaly-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need AC Installation or Repair?</h2>
          <p className="text-xl mb-8 opacity-90">Get connected with certified AC technicians in your area</p>
          <Button variant="secondary" size="lg" className="px-8">
            Book AC Service Now
          </Button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ACServices;