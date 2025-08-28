import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator, MapPin } from "lucide-react";

const PricingCalculator = () => {
  const [selectedService, setSelectedService] = useState("");
  const [area, setArea] = useState("");
  const [urgency, setUrgency] = useState("");
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);

  const services = [
    { id: "electrician", name: "Electrician Services", basePrice: 1500, unit: "per visit" },
    { id: "solar", name: "Solar Panel Installation", basePrice: 50000, unit: "per system" },
    { id: "ac", name: "AC Installation & Repair", basePrice: 2500, unit: "per unit" },
    { id: "plumbing", name: "Plumbing Services", basePrice: 1200, unit: "per visit" },
    { id: "painting", name: "Painting Services", basePrice: 200, unit: "per sq ft" },
    { id: "carpentry", name: "Carpentry Work", basePrice: 1800, unit: "per project" },
    { id: "it-support", name: "IT Support", basePrice: 2000, unit: "per visit" },
    { id: "call-center", name: "Call Center Setup", basePrice: 25000, unit: "per setup" }
  ];

  const cities = [
    { id: "karachi", name: "Karachi", multiplier: 1.0 },
    { id: "lahore", name: "Lahore", multiplier: 0.9 },
    { id: "islamabad", name: "Islamabad", multiplier: 1.1 },
    { id: "rawalpindi", name: "Rawalpindi", multiplier: 1.0 },
    { id: "faisalabad", name: "Faisalabad", multiplier: 0.8 },
    { id: "multan", name: "Multan", multiplier: 0.8 },
    { id: "peshawar", name: "Peshawar", multiplier: 0.85 },
    { id: "quetta", name: "Quetta", multiplier: 0.9 }
  ];

  const urgencyLevels = [
    { id: "standard", name: "Standard (3-5 days)", multiplier: 1.0 },
    { id: "urgent", name: "Urgent (1-2 days)", multiplier: 1.3 },
    { id: "emergency", name: "Emergency (Same day)", multiplier: 1.6 }
  ];

  const calculatePrice = () => {
    if (!selectedService || !area || !urgency) return;

    const service = services.find(s => s.id === selectedService);
    const city = cities.find(c => c.id === area);
    const urgencyLevel = urgencyLevels.find(u => u.id === urgency);

    if (!service || !city || !urgencyLevel) return;

    const basePrice = service.basePrice;
    const cityMultiplier = city.multiplier;
    const urgencyMultiplier = urgencyLevel.multiplier;

    const finalPrice = Math.round(basePrice * cityMultiplier * urgencyMultiplier);
    setEstimatedCost(finalPrice);
  };

  const selectedServiceData = services.find(s => s.id === selectedService);

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Calculator className="h-16 w-16 text-taskwaly-orange" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Pricing Calculator
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get an instant estimate for your service needs. Transparent pricing, no hidden costs.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Calculate Your Service Cost</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Service Selection */}
                <div className="space-y-2">
                  <Label htmlFor="service">Select Service</Label>
                  <Select onValueChange={setSelectedService}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.id} value={service.id}>
                          {service.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Area Selection */}
                <div className="space-y-2">
                  <Label htmlFor="area" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    City/Area
                  </Label>
                  <Select onValueChange={setArea}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city.id} value={city.id}>
                          {city.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Urgency Selection */}
                <div className="space-y-2">
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select onValueChange={setUrgency}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      {urgencyLevels.map((level) => (
                        <SelectItem key={level.id} value={level.id}>
                          {level.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Special Input for Painting */}
              {selectedService === "painting" && (
                <div className="space-y-2">
                  <Label htmlFor="squareFeet">Area to Paint (Square Feet)</Label>
                  <Input
                    type="number"
                    placeholder="Enter square feet"
                    onChange={(e) => {
                      const sqft = parseInt(e.target.value) || 1;
                      const service = services.find(s => s.id === "painting");
                      if (service) {
                        service.basePrice = 200 * sqft;
                      }
                    }}
                  />
                </div>
              )}

              {/* Calculate Button */}
              <div className="text-center">
                <Button 
                  onClick={calculatePrice}
                  variant="cta"
                  size="lg"
                  className="px-8"
                  disabled={!selectedService || !area || !urgency}
                >
                  Calculate Estimate
                </Button>
              </div>

              {/* Results */}
              {estimatedCost && selectedServiceData && (
                <Card className="bg-gradient-to-r from-taskwaly-light-blue to-muted/50 border-taskwaly-orange/20">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      Estimated Cost
                    </h3>
                    <div className="text-4xl font-bold text-taskwaly-orange mb-2">
                      PKR {estimatedCost.toLocaleString()}
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {selectedServiceData.unit} • Final price may vary based on specific requirements
                    </p>
                    <div className="mt-6 space-y-2">
                      <Button variant="cta" size="lg" className="w-full md:w-auto mr-0 md:mr-4 mb-2 md:mb-0">
                        Book This Service
                      </Button>
                      <Button variant="outline" size="lg" className="w-full md:w-auto">
                        Get Detailed Quote
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Disclaimer */}
              <div className="text-center text-sm text-muted-foreground">
                <p>
                  * Prices are estimates and may vary based on specific requirements, 
                  material costs, and project complexity. Contact us for a detailed quote.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PricingCalculator;