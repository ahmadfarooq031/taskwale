import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CheckCircle, Sun, Zap, TrendingDown } from "lucide-react";

const SolarServices = () => {
  const benefits = [
    "Reduce electricity bills by 70-90%",
    "Government subsidies available",
    "20+ year system lifespan",
    "Eco-friendly energy solution",
    "Increase property value",
    "Net metering available"
  ];

  const packages = [
    {
      name: "Residential 3KW",
      price: "PKR 350,000",
      panels: "10-12 panels",
      coverage: "2-3 bedroom home",
      features: ["Tier-1 solar panels", "Hybrid inverter", "Installation included", "2 year warranty"]
    },
    {
      name: "Commercial 10KW",
      price: "PKR 950,000",
      panels: "30-35 panels",
      coverage: "Small business/office",
      features: ["High efficiency panels", "Commercial inverter", "Net metering setup", "5 year warranty"]
    },
    {
      name: "Industrial 50KW+",
      price: "PKR 4,500,000+",
      panels: "150+ panels",
      coverage: "Large factory/facility",
      features: ["Premium equipment", "Custom design", "Grid-tie system", "10 year warranty"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-taskwaly-navy to-taskwaly-orange text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">🌞</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Solar Panel Installation Services
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Complete solar energy solutions with premium equipment and expert installation across Pakistan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="px-8">
                Get Solar Quote
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-taskwaly-navy px-8">
                Calculate Savings
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Go Solar?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <TrendingDown className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Save Money</h3>
              <p className="text-muted-foreground">Reduce your electricity bills by up to 90% with solar power</p>
            </div>
            <div className="text-center">
              <Sun className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Clean Energy</h3>
              <p className="text-muted-foreground">Harness Pakistan's abundant sunshine for sustainable power</p>
            </div>
            <div className="text-center">
              <Zap className="h-16 w-16 text-taskwaly-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Reliable Power</h3>
              <p className="text-muted-foreground">Backup power during outages with battery storage options</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits List */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Solar Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 bg-background p-4 rounded-lg">
                <CheckCircle className="h-5 w-5 text-taskwaly-orange flex-shrink-0" />
                <span className="text-sm">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solar Packages */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Solar System Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <Card key={index} className={`relative ${index === 1 ? 'ring-2 ring-taskwaly-orange' : ''}`}>
                {index === 1 && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-taskwaly-orange">
                    Most Popular
                  </Badge>
                )}
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                  <div className="text-2xl font-bold text-taskwaly-orange mb-2">{pkg.price}</div>
                  <div className="text-sm text-muted-foreground mb-4">
                    {pkg.panels} • {pkg.coverage}
                  </div>
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-taskwaly-orange" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant={index === 1 ? "default" : "outline"} className="w-full">
                    Get Quote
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
          <h2 className="text-3xl font-bold text-center mb-12">Installation Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-semibold mb-2">Site Survey</h3>
              <p className="text-muted-foreground text-sm">Free assessment of your property and energy needs</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-semibold mb-2">Custom Design</h3>
              <p className="text-muted-foreground text-sm">Tailored solar system design for maximum efficiency</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-semibold mb-2">Installation</h3>
              <p className="text-muted-foreground text-sm">Professional installation by certified technicians</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-taskwaly-orange text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-semibold mb-2">Activation</h3>
              <p className="text-muted-foreground text-sm">System testing, grid connection, and monitoring setup</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-taskwaly-orange to-taskwaly-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Go Solar?</h2>
          <p className="text-xl mb-8 opacity-90">Get a free consultation and quote for your solar installation</p>
          <Button variant="secondary" size="lg" className="px-8">
            Get Free Solar Quote
          </Button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default SolarServices;